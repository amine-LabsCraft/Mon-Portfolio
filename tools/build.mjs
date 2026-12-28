/*
 * Prépare le déploiement en une commande :
 * 1. reconstruit la base de connaissances de l'assistant (netlify/functions/ask/knowledge.mjs) ;
 * 2. vérifie la qualité de la recherche (tools/eval-rag.mjs, hors ligne) et les schémas (tools/check-diagrams.mjs)
 *    et la liste des projets par technologie (tools/check-tools.mjs) ;
 * 3. recrée dist/ avec uniquement les fichiers publiés par le site.
 *
 * Utilisation : node tools/build.mjs
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");

execFileSync(process.execPath, [path.join(ROOT, "tools/build-knowledge.mjs")], { stdio: "inherit" });
execFileSync(process.execPath, [path.join(ROOT, "tools/eval-rag.mjs")], { stdio: "inherit" });
execFileSync(process.execPath, [path.join(ROOT, "tools/check-diagrams.mjs")], { stdio: "inherit" });
execFileSync(process.execPath, [path.join(ROOT, "tools/check-tools.mjs")], { stdio: "inherit" });

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "images"), { recursive: true });

const files = ["index.html", "project.html", "experience.html", "domain.html", "domain.js", "style.css", "i18n.js", "common.js", "script.js", "diagram.js", "project.js", "assistant.js", "favicon.svg", "CV___Amine_AIT ALI .pdf", "images/Mon Image.jpg"];
const folders = ["fonts", "data", "images/projects", "images/experiences", "images/logos", "images/tech", "images/certs"];
for (const f of files) fs.copyFileSync(path.join(ROOT, f), path.join(DIST, f));
for (const d of folders) fs.cpSync(path.join(ROOT, d), path.join(DIST, d), { recursive: true });

/* Vérifie que chaque image référencée par les données existe bien dans dist/. */
const sandbox = { window: {} };
for (const f of ["data/projects.js", "data/certificates.js", "data/internships.js"]) vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sandbox);
const missing = [
    ...sandbox.window.PORTFOLIO_PROJECTS.flatMap((p) => p.images.map((i) => `images/projects/${p.id}/${i.file}`)),
    ...sandbox.window.PORTFOLIO_CERTIFICATES.map((c) => `images/${c.file}`),
    ...sandbox.window.PORTFOLIO_INTERNSHIPS.flatMap((x) => x.images.map((i) => `images/experiences/${x.id}/${i.file}`))
].filter((p) => !fs.existsSync(path.join(DIST, p)));

const count = (dir) => fs.readdirSync(dir, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(dir, e.name)) : 1), 0);
console.log(`dist/ prêt : ${count(DIST)} fichiers${missing.length ? ` — MANQUANTS : ${missing.join(", ")}` : ", aucune image manquante"}`);
