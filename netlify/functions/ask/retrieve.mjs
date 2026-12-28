/*
 * Recherche hybride de l'assistant, partagée par la fonction Netlify et l'évaluation (tools/eval-rag.mjs).
 * 1. Fiches choisies par le routeur (projets, stages, domaines, certifications, sections du CV).
 * 2. BM25 (mots-clés) et similarité cosinus (embeddings Cohere), fusionnés par Reciprocal Rank Fusion.
 * 3. Sélection sous budget : peu de passages, ciblés, pour rester sous le quota de tokens de Groq.
 */
import { CHUNKS, DF, AVGDL, ROUTES, CATALOG, TOOLBOX, THEMES } from "./knowledge.mjs";
import { queryTerms, normalize } from "./text.mjs";
import { unpackInt8 } from "./embed.mjs";

export { CATALOG, ROUTES };
export const ALWAYS = CHUNKS.filter((c) => c.always);

const N = CHUNKS.length;
const SEARCHABLE = CHUNKS.filter((c) => !c.always);
const RRF_K = 60;
const DEPTH = 50;
const MAX_PASSAGES = 8;
const MAX_CHARS = 8000;
const COMPARE_CHARS = 9000;
const BOOST = { project: 1.25, experience: 1.25, domain: 1.15 };

/* Vecteurs int8 décodés une fois par instance, avec leur norme. */
const VECTORS = new Map();
for (const c of SEARCHABLE) {
    if (!c.vec) continue;
    const v = unpackInt8(c.vec);
    let n = 0;
    for (let i = 0; i < v.length; i++) n += v[i] * v[i];
    VECTORS.set(c.id, { v, norm: Math.sqrt(n) || 1 });
}
export const HAS_VECTORS = VECTORS.size > 0;

function bm25(terms, chunk) {
    const k1 = 1.4, b = 0.75;
    let score = 0;
    for (const t of terms) {
        const f = chunk.tf[t];
        if (!f) continue;
        const idf = Math.log(1 + (N - DF[t] + 0.5) / (DF[t] + 0.5));
        score += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * chunk.len / AVGDL));
    }
    return score * (BOOST[chunk.kind] || 1);
}

export function lexicalRanking(text) {
    const terms = queryTerms(text);
    return SEARCHABLE.map((c) => [c, bm25(terms, c)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
}

export function denseRanking(queryVector) {
    if (!queryVector) return [];
    let qn = 0;
    for (const x of queryVector) qn += x * x;
    qn = Math.sqrt(qn) || 1;
    const scored = [];
    for (const c of SEARCHABLE) {
        const entry = VECTORS.get(c.id);
        if (!entry) continue;
        let dot = 0;
        for (let i = 0; i < entry.v.length; i++) dot += entry.v[i] * queryVector[i];
        scored.push([c, dot / (entry.norm * qn)]);
    }
    return scored.sort((a, b) => b[1] - a[1]).map((x) => x[0]);
}

/* Reciprocal Rank Fusion : additionne 1 / (k + rang) sur chaque classement, sans calibrer les scores. */
export function fuse(...rankings) {
    const score = new Map();
    for (const ranking of rankings) {
        ranking.slice(0, DEPTH).forEach((c, r) => score.set(c, (score.get(c) || 0) + 1 / (RRF_K + r + 1)));
    }
    return [...score].sort((a, b) => b[1] - a[1]).map((x) => x[0]);
}

/* Nom de chaque projet, entier ou avant « · » (« SunOps · AWS Jenkins Pipeline » → « SunOps »). */
export const words = (text) => ` ${normalize(text).replace(/[^a-z0-9]+/g, " ").trim()} `;
const NAMES = CHUNKS.filter((c) => c.primary && c.kind === "project")
    .flatMap((c) => [...new Set([c.source.title, c.source.title.split(" · ")[0]])].map((name) => ({ project: c.project, name: words(name) })));
const SEVERAL = /\b(projets|projects|compar\w*|autres?|others?|similaires?|similar|ressembl\w*|differen\w*|versus|vs)\b/;

/* Projet visé par la question, seulement si elle en nomme un et un seul. */
export function namedProject(text) {
    if (SEVERAL.test(normalize(text))) return null;
    const query = words(text);
    const found = NAMES.filter((n) => query.includes(n.name));
    /* « MediSchool Desktop » contient « MediSchool » : seul le nom le plus long compte. */
    const kept = found.filter((n) => !found.some((m) => m.project !== n.project && m.name.length > n.name.length && m.name.includes(n.name)));
    const ids = new Set(kept.map((n) => n.project));
    return ids.size === 1 ? [...ids][0] : null;
}

/* ---------- Comparaison de deux ou trois projets ---------- */

/* Noms courts (« CryptoPulse », « Uber », « Walmart ») : mots propres à un ou deux titres, ni outil ni mot courant. */
const COMMON = new Set("agent audit analyseur chatgpt commerce customer desktop diffusion engineering lakehouse masterclass pipeline preprocessing real streaming support time".split(" "));
const TOOL_WORDS = new Set(TOOLBOX.flatMap((x) => x.tools.flatMap((t) => words(t).trim().split(" "))));
const SHORT = new Map();
for (const { project, name } of NAMES) for (const w of name.trim().split(" ")) {
    if (w.length > 3 && !COMMON.has(w) && !TOOL_WORDS.has(w)) SHORT.set(w, (SHORT.get(w) || new Set()).add(project));
}
const COMPARE = /\b(compar\w*|differen\w*|versus|vs|entre|between)\b/g;
const COMPARE_NOISE = /\b(projets?|projects?|deux|two|trois|three|les?|la|the|et|and|ou|or|avec|with|quel\w*|what|which|est|is)\b/g;

/* Projets nommés dans la question, et ce qu'il en reste une fois les noms retirés. Le nom le plus long est retiré d'abord. */
function projectsIn(text) {
    const ids = new Set();
    let rest = words(text);
    for (const { project, name } of [...NAMES].sort((a, b) => b.name.length - a.name.length)) {
        if (rest.includes(name)) { ids.add(project); rest = rest.replaceAll(name, "  "); }
    }
    if (rest.search(COMPARE) >= 0) for (const [w, projects] of SHORT) {
        if (projects.size < 3 && rest.includes(` ${w} `)) { projects.forEach((p) => ids.add(p)); rest = rest.replaceAll(` ${w} `, "  "); }
    }
    return { ids: [...ids], rest };
}

/** Les deux ou trois projets que la question met face à face, sinon une liste vide. */
export function comparedProjects(text) {
    const { ids } = projectsIn(text);
    return ids.length === 2 || ids.length === 3 ? ids : [];
}

/* Même place pour chaque projet : sa fiche, puis ses passages les plus utiles. Sinon le mieux classé prend tout,
   et le modèle conclut que l'autre projet « n'a pas » ce qu'il n'a simplement pas reçu. */
function comparePassages(text, vector, ids) {
    const lexical = lexicalRanking(text), dense = denseRanking(vector);
    const openQuestion = !projectsIn(text).rest.replace(COMPARE, " ").replace(COMPARE_NOISE, " ").trim();
    const budget = COMPARE_CHARS / ids.length;
    return ids.flatMap((id) => {
        const own = (c) => c.project === id;
        const card = CHUNKS.find((c) => c.primary && own(c));
        const results = CHUNKS.filter((c) => own(c) && !c.primary && c.kind === "project" && /Résultats :|Choix techniques :/.test(c.text));
        const ranked = fuse(lexical.filter(own), dense.filter(own));
        const picked = [card];
        let chars = card.text.length;
        for (const c of openQuestion ? [...results, ...ranked] : [...ranked, ...results]) {
            /* Moins de 120 caractères : un titre de README sans contenu. */
            if (picked.includes(c) || c.text.length < 120 || picked.length >= 4 || chars + c.text.length > budget) continue;
            picked.push(c);
            chars += c.text.length;
        }
        return picked;
    });
}

/* ---------- Liste exacte « outil → projets » ---------- */

/* Écritures courantes ramenées au nom utilisé dans les fiches. */
const ALIASES = [[/\bpowerbi\b/g, "power bi"], [/\bpostgres\b/g, "postgresql"], [/\bk8s\b/g, "kubernetes"], [/\bsklearn\b/g, "scikit learn"], [/\bnodejs\b/g, "node js"], [/\bnextjs\b/g, "next js"], [/\bhdfs\b/g, "hadoop hdfs"], [/\bhadoop hadoop\b/g, "hadoop"], [/\bevent hubs?\b/g, "azure event hubs"], [/\bazure azure\b/g, "azure"], [/\bsynapse\b/g, "azure synapse"], [/\bazure azure\b/g, "azure"]];
/* Mots trop courants pour désigner un outil dans une question. */
const AMBIGUOUS = new Set([" google ", " sas ", " aggregate ", " flat file "]);
const TOOL_NAMES = [...new Set(TOOLBOX.flatMap((x) => x.tools.map(words)))].filter((n) => !AMBIGUOUS.has(n) && n.trim().length > 1);
const usesTool = (tool, name) => words(tool).includes(name) || (name === " spark " && words(tool) === " pyspark ");

/* Thèmes qui ne sont pas un outil : les mots qui les désignent et les outils qui les illustrent. */
const THEME_WORDS = [
    { id: "streaming", label: "le streaming et le temps réel", asked: / (streaming|temps reel|real time|realtime) /, tools: /kafka|websocket|event hubs/i }
];

function themePassages(text, tools) {
    /* « Walmart Streaming Flow » est un nom de projet et « Structured Streaming » un outil : pas une question sur le streaming. */
    const query = [...NAMES.map((n) => n.name), ...tools].reduce((q, name) => q.replaceAll(name, "  "), words(text));
    return THEME_WORDS.filter((t) => t.asked.test(query) && THEMES[t.id]?.length).map((t) => {
        const projects = THEMES[t.id].map((id) => TOOLBOX.find((x) => x.id === id)).filter(Boolean);
        const rows = projects.map((x) => ({ ...x, used: x.tools.filter((tool) => t.tools.test(tool)) }));
        const line = (x) => `${x.title} — ${x.about}${x.used.length ? ` (${x.used.join(", ")})` : ""}`;
        return {
            id: `theme-${t.id}`, kind: "tools", theme: t.id, label: t.label, rows, projects: projects.map((x) => x.id),
            source: { title: "Projets par technologie", url: "index.html#projets" },
            text: `Liste exacte et complète pour ${t.label}.\nProjets de ce thème (${projects.length}) : ${rows.map(line).join(" ; ")}.`
        };
    });
}

/* Plusieurs listes : une seule, déjà combinée. « X et Y » donne les projets qui ont les deux, « X ou Y » leur réunion.
   À charge pour lui de le faire, le modèle se trompait ou écrivait son raisonnement dans la réponse. */
function mergeLists(lists, text) {
    if (lists.length < 2) return lists;
    const rows = new Map();
    for (const list of lists) for (const x of list.rows) {
        const row = rows.get(x.id) || rows.set(x.id, { ...x, used: [], lists: [] }).get(x.id);
        row.used = [...new Set([...row.used, ...x.used])];
        row.lists.push(list.label);
    }
    const query = words(text), all = [...rows.values()];
    const both = / (et|and|avec|with) /.test(query) && !/ (ou|or) /.test(query);
    const kept = both ? all.filter((x) => x.lists.length === lists.length) : all;
    const projects = kept.filter((x) => !x.stage), stages = kept.filter((x) => x.stage);
    if (projects.length > 8) return lists;
    const labels = lists.map((l) => l.label), others = all.filter((x) => !x.stage && !kept.includes(x));
    const line = (x) => `- ${x.title} — ${x.about} (${x.used.join(", ")})${both ? "" : `, répond à : ${x.lists.join(" et ")}`}`;
    const what = both ? `à la fois ${labels.join(" et ")}` : labels.join(" ou ");
    return [{
        id: lists.map((l) => l.id).join(both ? "+" : "|"), kind: "tools", theme: lists.find((l) => l.theme)?.theme, projects: projects.map((x) => x.id),
        source: lists[0].source,
        text: [
            `Liste exacte et complète pour ${what}.`,
            projects.length ? `Projets (${projects.length}, à citer tous) :` : `Aucun projet du portfolio n'utilise ${what}.`,
            ...projects.map(line),
            stages.length ? `Stages en entreprise, à présenter à part des projets :\n${stages.map(line).join("\n")}` : "",
            others.length ? `Hors liste : ${others.length} autres projets n'en utilisent qu'une partie${others.length <= 8 ? ` (${others.map((x) => `${x.title} : ${x.lists.join(", ")}`).join(" ; ")})` : ""}.` : ""
        ].filter(Boolean).join("\n")
    }];
}

/**
 * Un passage par outil nommé dans la question (3 au plus) : tous les projets et stages qui l'utilisent.
 * Sans cette liste, le modèle devine à partir de la vue d'ensemble, qui ne donne que 4 outils par projet.
 */
export function toolPassages(text) {
    if (namedProject(text) || comparedProjects(text).length) return [];
    const query = ALIASES.reduce((q, [from, to]) => q.replace(from, to), words(text));
    const found = TOOL_NAMES.filter((n) => query.includes(n));
    const lists = found.filter((n) => !found.some((m) => m.length > n.length && m.includes(n))).slice(0, 3).map((name) => {
        const rows = TOOLBOX.map((x) => ({ ...x, used: x.tools.filter((t) => usesTool(t, name)) })).filter((x) => x.used.length);
        const label = rows.flatMap((x) => x.used).find((t) => words(t) === name) || name.trim();
        const line = (x) => `${x.title} — ${x.about} (${x.used.join(", ")})`;
        const projects = rows.filter((x) => !x.stage), stages = rows.filter((x) => x.stage);
        /* Longue liste : déjà groupée par domaine, pour que le modèle n'ait qu'à la recopier. */
        const groups = projects.length > 8 ? [...new Set(projects.map((x) => x.group))] : [];
        const list = groups.length
            ? `\n${groups.map((g) => { const names = projects.filter((x) => x.group === g).map((x) => x.title); return `- ${g} (${names.length}) : ${names.join(", ")}`; }).join("\n")}`
            : ` ${projects.map(line).join(" ; ")}`;
        return {
            id: `outil-${name.trim().replace(/ /g, "-")}`, kind: "tools", tool: name.trim(), label, rows, projects: projects.map((x) => x.id),
            source: { title: "Projets par technologie", url: "index.html#projets" },
            text: [
                `Liste exacte et complète pour ${label} (et seulement pour ${label}, pas pour les autres thèmes de la question).`,
                projects.length ? `Projets qui utilisent ${label} (${projects.length}) :${list}.` : `Aucun projet du portfolio n'utilise ${label}.`,
                stages.length ? `Stages où ${label} est utilisé : ${stages.map(line).join(" ; ")}.` : ""
            ].filter(Boolean).join("\n")
        };
    });
    return mergeLists([...lists, ...themePassages(text, found)], text);
}

/**
 * @param {object} q
 * @param {string} q.text       question (reformulée si le routeur a répondu) + mots-clés
 * @param {number[]} [q.vector] embedding de la question
 * @param {string[]} [q.ids]    fiches choisies par le routeur
 */
export function retrieve({ text, vector, ids = [] }) {
    const compared = comparedProjects(text);
    if (compared.length) return comparePassages(text, vector, compared);
    const picked = [];
    let chars = 0;
    const perSource = {};
    /* Question sur un seul projet : les passages des autres feraient attribuer leurs chiffres au mauvais projet. */
    const named = namedProject(text);
    const take = (c) => {
        if (!c || picked.includes(c) || c.always) return false;
        if (named && c.project && c.project !== named) return false;
        if (picked.length >= MAX_PASSAGES || (chars + c.text.length > MAX_CHARS && picked.length >= 2)) return false;
        /* Les README se répètent : 2 morceaux au plus. Les fiches (projet, stage) sont plus denses : jusqu'à 5. */
        const cap = c.kind === "readme" ? 2 : 5;
        if ((perSource[c.source.url] || 0) >= cap) return false;
        perSource[c.source.url] = (perSource[c.source.url] || 0) + 1;
        picked.push(c);
        chars += c.text.length;
        return true;
    };

    for (const id of ids.slice(0, 3)) take(CHUNKS[ROUTES[id]]);
    for (const c of fuse(lexicalRanking(text), denseRanking(vector))) {
        if (picked.length >= MAX_PASSAGES) break;
        take(c);
    }
    /* Un passage README ou de détails sans sa fiche manque de contexte : on ajoute la fiche si le budget le permet. */
    for (const c of [...picked]) {
        if (!c.project || picked.some((p) => p.primary && p.project === c.project)) continue;
        const card = CHUNKS.find((x) => x.primary && x.project === c.project);
        if (card && chars + card.text.length <= MAX_CHARS + 1500) { picked.push(card); chars += card.text.length; }
    }
    return picked;
}
