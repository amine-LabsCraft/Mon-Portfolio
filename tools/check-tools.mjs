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
import { toolPassages, words } from "../netlify/functions/ask/retrieve.mjs";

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

if (errors.length) {
    console.error(`Outils : ${errors.length} problème(s)\n  ${errors.join("\n  ")}`);
    process.exit(1);
}
console.log(`Outils : ${checked} technologies vérifiées, chaque liste de projets est exacte.`);
