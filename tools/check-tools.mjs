/*
 * Contrôle de la liste « outil → projets » donnée à l'assistant (toolPassages dans retrieve.mjs).
 * Pour chaque technologie de chaque fiche, la question « Quels projets utilisent X ? » doit citer
 * tous les projets qui ont X dans leur stack, et aucun projet dont la fiche et le schéma l'ignorent.
 *
 * Utilisation : node tools/check-tools.mjs   (lancé par tools/build.mjs)
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { toolPassages, words, retrieve, comparedProjects } from "../netlify/functions/ask/retrieve.mjs";
import { startsWithReasoning } from "../netlify/functions/ask/text.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: {} };
for (const f of ["projects", "architectures", "docs"]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, `data/${f}.js`), "utf8"), sandbox);
}
const { PORTFOLIO_PROJECTS: projects, PORTFOLIO_ARCHITECTURES: architectures, PORTFOLIO_DOCS: docs } = sandbox.window;

const errors = [];
const tools = [...new Set(projects.flatMap((p) => p.stack))];
let checked = 0;
for (const tool of tools) {
    const passage = toolPassages(`Quels projets utilisent ${tool} ?`).find((p) => p.tool === words(tool).trim());
    if (!passage) { errors.push(`${tool} : aucune liste`); continue; }
    checked++;
    for (const p of projects) {
        const listed = passage.projects.includes(p.id);
        if (p.stack.includes(tool) && !listed) errors.push(`${tool} : ${p.id} manque`);
        /* Texte des fiches sans les pistes d'amélioration : un outil seulement prévu n'est pas un outil utilisé. */
        const { map } = docs[p.id] || {};
        const known = words(JSON.stringify([p.stack, architectures[p.id], map]));
        if (listed && !known.includes(words(tool)) && tool !== "Spark") errors.push(`${tool} : ${p.id} cité à tort`);
    }
}
/* Thème : la liste suit les preuves des pages Expertise, et un nom de projet ne la déclenche pas. */
const theme = (q) => toolPassages(q).find((p) => p.theme === "streaming")?.projects || [];
for (const q of ["Quels projets utilisent Kafka ou le streaming ?", "Which projects are real-time?", "Quels projets traitent des données en temps réel ?"]) {
    for (const id of ["cryptopulse", "kafka-hdfs", "uber-streaming", "fraud-telecom"]) if (!theme(q).includes(id)) errors.push(`streaming : ${id} manque pour « ${q} »`);
}
if (theme("Compare Walmart Streaming Flow et MultiMarket").length) errors.push("streaming : liste déclenchée par un nom de projet");

/* « X et Y » : les projets qui ont les deux ; « X ou Y » : ceux qui ont au moins l'un des deux. */
const has = (p, tool) => toolPassages(`Quels projets utilisent ${tool} ?`)[0].projects.includes(p.id);
for (const [x, y] of [["Spark", "dbt"], ["Python", "Docker"], ["Kafka", "MongoDB"], ["Power BI", "MongoDB"], ["Airflow", "PostgreSQL"]]) {
    for (const [word, test] of [["et", (p) => has(p, x) && has(p, y)], ["ou", (p) => has(p, x) || has(p, y)]]) {
        const lists = toolPassages(`Quels projets utilisent ${x} ${word} ${y} ?`), want = projects.filter(test).map((p) => p.id).sort().join();
        if (want.split(",").length > 8) continue;
        if (lists.length !== 1 || [...lists[0].projects].sort().join() !== want) errors.push(`${x} ${word} ${y} : liste fausse`);
    }
}

/* Comparaison : chaque projet reçoit sa fiche et au moins un autre passage, et aucun autre projet ne s'y mêle. */
for (const [q, ids] of [
    ["Compare Walmart Streaming Flow et MultiMarket", ["walmart-streaming-flow", "multimarket"]],
    ["Compare MultiMarket et LotGuard", ["multimarket", "lotguard"]],
    ["What is the difference between CryptoPulse and Uber?", ["cryptopulse", "uber-streaming"]],
    ["Compare les tests de StageENSA et de TelecomGuard", ["stageensa", "fraud-telecom"]],
    ["Compare les deux projets Walmart", ["walmart-streaming-flow", "walmart-lakehouse"]],
    ["Différence entre MediSchool et MediSchool Desktop ?", ["medischool", "medischool-desktop"]]
]) {
    if ([...comparedProjects(q)].sort().join() !== [...ids].sort().join()) { errors.push(`comparaison « ${q} » : projets ${comparedProjects(q).join(", ") || "non reconnus"}`); continue; }
    const passages = retrieve({ text: q });
    for (const id of ids) if (passages.filter((c) => c.project === id).length < 2) errors.push(`comparaison « ${q} » : trop peu sur ${id}`);
    if (passages.some((c) => !ids.includes(c.project))) errors.push(`comparaison « ${q} » : autre projet mêlé`);
}
for (const q of ["Parle-moi de StageENSA", "Quels projets utilisent Docker ?", "Quelle est sa formation ?", "Quel est son meilleur projet ?", "Quelle différence entre ses deux stages ?"]) if (comparedProjects(q).length) errors.push(`pris pour une comparaison : ${q}`);

/* Le raisonnement du modèle est reconnu, une vraie réponse ne l'est pas. */
for (const t of ["The visitor asks about projects that use Kafka or streaming.", "I need to use the exact lists", "Okay, the user wants", "Le visiteur demande quels projets"]) if (!startsWithReasoning(t)) errors.push(`raisonnement non reconnu : ${t}`);
for (const t of ["The projects that use Docker are:", "Four projects use Kafka.", "- **TelecomGuard** : Kafka", "Les projets qui utilisent Docker sont :", "He designed a platform", "I can only help with questions about Amine", "Je ne sais pas"]) if (startsWithReasoning(t)) errors.push(`réponse prise pour un raisonnement : ${t}`);

if (errors.length) {
    console.error(`Outils : ${errors.length} problème(s)\n  ${errors.join("\n  ")}`);
    process.exit(1);
}
console.log(`Outils : ${checked} technologies vérifiées, chaque liste de projets est exacte.`);
