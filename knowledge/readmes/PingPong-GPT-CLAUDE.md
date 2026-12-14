# Ping-pong Claude ⇄ ChatGPT

Fais travailler **Claude** et **ChatGPT** ensemble, automatiquement, en boucle :

```
 CHEF (lead)                              EXÉCUTANT (worker)
 ───────────                              ──────────────────
 1. écrit le prompt  ───────────────────▶ 2. fait le travail dans le dossier
                                          3. « j'ai terminé » + rapport des tâches
 4. vérifie vraiment le travail ◀──────── 
 5. réfléchit : quoi améliorer / continuer
 6. relance un nouveau prompt ──────────▶ 2. ...
 ... jusqu'à ce que le chef dise DONE (il ne reste rien à ajouter)
```

Tu choisis qui est le chef : **Claude** (par défaut) ou **ChatGPT** (le contraire).

## Démarrage rapide

1. **Double-clic sur `lancer.bat`** (ou `python pingpong.py` sans argument).
2. Un assistant te demande : la tâche, qui est le chef, le dossier de travail, le nombre de tours.
3. Tu regardes les deux IA travailler. Le résultat est dans le dossier de travail, la conversation
   complète dans `runs/.../journal.md`.

Premier lancement, ou en cas de problème : `python pingpong.py --check` vérifie que Claude et ChatGPT
répondent bien.

## En ligne de commande

```powershell
python pingpong.py "Crée une API FastAPI de todo-list avec tests pytest"
```

ChatGPT chef, Claude exécutant, sur un de tes projets, avec la tâche dans un fichier :

```powershell
python pingpong.py --lead gpt --workdir "C:\chemin\vers\mon\projet" taches\exemple.md
```

Avec une pause entre chaque échange (Entrée = continuer, texte = remarque ajoutée au prompt, q = arrêter) :

```powershell
python pingpong.py --pause "Améliore le README et ajoute des tests"
```

Reprendre le dernier run (après Ctrl+C, une limite d'usage, la limite de tours…) :

```powershell
python pingpong.py --resume last --max-rounds 15
```

Voir les runs (le numéro marche aussi avec `--resume 2`) :

```powershell
python pingpong.py --list
```

| Option | Raccourci | Rôle |
|---|---|---|
| `--lead claude\|gpt` | `-l` | qui écrit les prompts et vérifie |
| `--workdir DOSSIER` | `-w` | dossier où les IA travaillent (défaut `./workspace`) |
| `--max-rounds N` | `-n` | nombre max de tours d'exécution (défaut 8) |
| `--pause` | `-p` | pause entre chaque échange |
| `--resume last\|N\|dossier` | `-r` | reprendre un run |
| `--mode safe\|full` | | voir « Sécurité » plus bas |
| `--claude-model`, `--gpt-model`, `--gpt-effort` | | modèles et effort de raisonnement |
| `--lead-instructions "..."`, `--worker-instructions "..."` | | consignes en plus pour le chef / l'exécutant |
| `--check`, `--list` | | tester les deux IA, lister les runs |

## Guider les IA pendant qu'elles travaillent

Sans `--pause`, tu peux quand même intervenir à tout moment :

- **`note.txt`** : écris une remarque dans un fichier `note.txt` à côté de `pingpong.py`. Elle est
  ajoutée au prochain message (au chef ou à l'exécutant), puis archivée dans le dossier du run.
- **`stop.txt`** : crée ce fichier pour arrêter proprement après l'étape en cours (reprise avec `--resume last`).
- **Ctrl+C** : arrêt immédiat, reprise possible aussi.

## Réglages : `pingpong.json`

Tous les réglages par défaut sont dans `pingpong.json` (les options de la ligne de commande les remplacent) :

- `lead`, `workdir`, `max_rounds`, `mode`, `pause` ;
- `gpt_model`, `gpt_effort`, `claude_model` ;
- `lead_instructions`, `worker_instructions` : tes consignes permanentes (ex. « code en anglais,
  commentaires en français », « utilise uniquement la bibliothèque standard ») ;
- `claude_allowed_tools` : les commandes shell que Claude peut lancer en mode `safe` ;
- `timeout`, `retries`, `bell` (bip à la fin).

> **Modèle ChatGPT.** Ta config Codex utilise `gpt-6.3-astra`, mais ce modèle (comme plusieurs autres
> de la liste) est refusé pour un compte ChatGPT dans Codex. `pingpong.json` utilise donc
> `gpt-5.6-luna`, testé et fonctionnel. Si tu changes de modèle, vérifie avec `--check`.

## Personnaliser les prompts : dossier `prompts/`

Les messages envoyés aux IA sont des fichiers modifiables :

| Fichier | Quand |
|---|---|
| `chef_intro.md` | premier message au chef (rôle, objectif, format de réponse) |
| `chef_suite.md` | à chaque tour : le rapport de l'exécutant envoyé au chef |
| `chef_reformat.md` | si le chef ne respecte pas le format |
| `executant_intro.md` | premier message à l'exécutant (rôle, format du rapport) |
| `executant_tache.md` | chaque nouvelle tâche envoyée à l'exécutant |

Variables disponibles : `{lead}`, `{worker}`, `{task}`, `{workdir}`, `{round}`, `{max_rounds}`,
`{left}`, `{prompt}`, `{report}`, `{user_note}`, `{instructions}`. Garde les marqueurs
`<<<STATUT>>>`, `<<<PROMPT>>>`, etc. dans les prompts du chef : le script s'en sert pour lire ses réponses.
Supprime un fichier pour revenir au prompt d'origine.

## Pas de clé API : ce sont tes abonnements

| IA      | Outil         | Connexion                                      |
|---------|---------------|------------------------------------------------|
| Claude  | `claude -p`   | Claude Code, compte Claude Pro                 |
| ChatGPT | `codex exec`  | Codex CLI, « Sign in with ChatGPT »            |

Le script retire `ANTHROPIC_API_KEY` et `OPENAI_API_KEY` de l'environnement des deux outils pour
utiliser les abonnements (option `--use-api-keys` pour les garder). Les deux outils sont installés et
connectés sur ce PC. Sur un autre PC :

```powershell
npm install -g @anthropic-ai/claude-code @openai/codex
```

Puis lance `claude` une fois (connexion) et `codex login` (« Sign in with ChatGPT »).

## Sécurité

- **`safe` (défaut)** : les IA modifient les fichiers du dossier de travail. ChatGPT lance ses
  commandes dans le sandbox de Codex. Claude ne lance que les commandes listées dans
  `claude_allowed_tools` (par défaut : les commandes de test Python).
- **`full`** : tout est autorisé sans confirmation (commandes, réseau, fichiers hors du dossier).
  À utiliser seulement sur un dossier dédié, idéalement versionné avec git.
- Le chef n'a pas le droit de modifier les fichiers : il vérifie, l'exécutant corrige.
- Conseil : fais `git init` dans le dossier de travail pour pouvoir revoir ou annuler les changements.

## Ce qui est enregistré

Chaque run crée `runs/<date>-<chef>-lead/` :

- `journal.md` : toute la conversation (analyses du chef, prompts, rapports) ;
- `FINAL.md` : la conclusion du chef quand il déclare DONE ;
- `state.json` : l'état et les conversations, pour `--resume` ;
- `claude_stderr.log`, `codex_stderr.log` : logs techniques.

Chaque IA garde **sa propre conversation** d'un tour à l'autre : le chef se souvient de ce qu'il a
déjà demandé et vérifié, l'exécutant de ce qu'il a déjà fait.

Les abonnements ont des limites d'usage : si une limite est atteinte, le script s'arrête proprement
et `--resume last` repart de la même étape.
