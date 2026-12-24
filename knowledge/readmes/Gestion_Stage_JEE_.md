<p align="center">
  <img src="frontend/public/universite.jpeg" alt="Logo de l’Université Sultan Moulay Slimane" height="72">
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="frontend/public/stageensa-horizontal.svg" alt="Logo StageENSA" height="60">
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="frontend/public/ensa.jpeg" alt="Logo de l’ENSA Khouribga" height="72">
</p>

<h1 align="center">StageENSA</h1>

<p align="center">
  <strong>Toute la gestion des stages et des projets de fin d’études (PFE) d’une école, dans un seul dossier partagé.</strong><br>
  ENSA Khouribga · Module JEE · Filière IID, 4e année · 2026-2027
</p>

<p align="center">
  Réalisé par <strong>Amine AIT ALI</strong> et <strong>Yahya ABID</strong> · Encadré par <strong>Pr. Noreddine GHERABI</strong>
</p>

<p align="center">
  <img alt="Java 21" src="https://img.shields.io/badge/Java-21-007396">
  <img alt="Spring Boot 3.5" src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6">
  <img alt="MySQL 8.4 LTS" src="https://img.shields.io/badge/MySQL-8.4%20LTS-4479A1">
  <img alt="Tests : 115 Java, 31 Vitest, 74 Playwright" src="https://img.shields.io/badge/tests-115%20Java%20%C2%B7%2031%20Vitest%20%C2%B7%2074%20Playwright-2E7D32">
</p>

<p align="center">
  <a href="#1-démarrage-rapide">Démarrer</a> ·
  <a href="#4-visite-guidée">Voir les écrans</a> ·
  <a href="#14-démonstration">Essayer</a> ·
  <a href="docs/rapport-latex/StageENSA-Rapport-JEE.pdf">Rapport PDF</a> ·
  <a href="docs/README.md">Toute la documentation</a>
</p>

---

## 2. Le projet en une minute

**Le problème.** Un stage passe entre les mains de l’étudiant, de l’entreprise, du coordinateur de filière et de l’enseignant encadrant. Quand chacun travaille avec ses courriels et ses tableurs, des informations se perdent : une place promise deux fois, une convention introuvable, deux soutenances dans la même salle.

**La réponse.** StageENSA garde un seul dossier par stage, de l’offre au procès-verbal. Chacun y voit ce qui le concerne et ce qu’il doit faire.

```mermaid
flowchart LR
    subgraph AV["Avant : des échanges dispersés"]
        direction TB
        A1["Étudiant"] <-- "courriels" --> A2["Entreprise"]
        A2 <-- "papier" --> A3["Coordination"]
        A3 <-- "tableur" --> A4["Enseignant"]
    end
    subgraph AP["Avec StageENSA : un dossier commun"]
        direction TB
        B1["Étudiant"] --> D[("Dossier<br/>du stage")]
        B2["Entreprise"] --> D
        B3["Coordination"] --> D
        B4["Enseignant"] --> D
    end
    AV ~~~ AP
```

À retenir : les personnes ne changent pas, mais elles agissent sur le même dossier, et chaque décision y laisse une trace.

| Profil | Ce que la plateforme change pour lui |
| --- | --- |
| **Étudiant** | Il voit les offres de sa filière, suit chaque candidature et sait quelle action faire avant quelle date. |
| **Entreprise** (responsable, tuteur) | Elle publie ses offres et traite les candidatures. La convention se crée seule, et le tuteur commente puis évalue en ligne. |
| **Enseignant** | Il retrouve ses étudiants encadrés, leurs rapports et ses jurys, et saisit sa note. |
| **Coordinateur** | Il valide, affecte les encadrants, planifie sans conflit et suit les chiffres de ses filières. |

---

## 3. Fonctionnalités

L’énoncé demande 36 fonctionnalités (notées F) en 7 modules. 35 sont conformes et testées. Une seule attend une décision de l’encadrant : la portée du profil, F1.5.

| Module | En bref | État |
| --- | --- | --- |
| F1 · Comptes | Inscriptions, rôles, profils, validation des entreprises | 6 conformes, 1 à confirmer |
| F2 · Offres | Rédaction, validation par filière, catalogue filtré | 4 conformes |
| F3 · Candidatures | Dépôt, entretien, réponse, choix final | 6 conformes |
| F4 · Conventions | Création automatique, validation, PDF, signature | 5 conformes |
| F5 · Suivi | Encadrant, rapports, commentaires, évaluation | 4 conformes |
| F6 · Soutenances | Rapport final, jury, planning, notes, PV | 5 conformes |
| F7 · Pilotage | Notifications, tableaux de bord, exports, historique | 5 conformes |

<details>
<summary><strong>Voir les 36 fonctionnalités, une par ligne</strong></summary>

| Réf. | Ce qu’on peut faire | État |
| --- | --- | --- |
| F1.1 | S’inscrire comme étudiant avec son numéro, sa filière et son année | Conforme |
| F1.2 | Inscrire son entreprise, qui reste en attente jusqu’à sa validation | Conforme |
| F1.3 | Créer un compte enseignant ; son titulaire reçoit un lien et choisit son mot de passe | Conforme |
| F1.4 | Se connecter et n’accéder qu’aux écrans de son rôle | Conforme |
| F1.5 | Compléter son profil : photo, CIN, téléphone et adresse universitaire pour tous ; code Apogée, CV, compétences et liens pour l’étudiant | Réalisé et testé, portée à confirmer |
| F1.6 | Valider ou refuser une entreprise, avec un motif | Conforme |
| F1.7 | Désactiver puis réactiver un compte sans perdre son historique | Conforme |
| F2.1 | Rédiger une offre : type, durée, dates, lieu, compétences, places, filières | Conforme |
| F2.2 | Garder l’offre en brouillon, la modifier, puis la soumettre | Conforme |
| F2.3 | Valider ou refuser une offre pour sa filière, avec un motif | Conforme |
| F2.4 | Chercher une offre et filtrer par type, ville, entreprise ou compétence | Conforme |
| F3.1 | Candidater avec un CV, une lettre et un message | Conforme |
| F3.2 | Suivre l’état de toutes ses candidatures | Conforme |
| F3.3 | Examiner, convoquer, accepter ou refuser avec un motif | Conforme |
| F3.4 | Fixer un entretien sur place ou en visio ; l’étudiant est prévenu | Conforme |
| F3.5 | Retirer sa candidature tant qu’elle n’a pas reçu de réponse | Conforme |
| F3.6 | Confirmer un stage ; les autres propositions s’annulent | Conforme |
| F4.1 | Obtenir une convention préremplie dès la confirmation | Conforme |
| F4.2 | Compléter le tuteur, le sujet, les missions et la gratification | Conforme |
| F4.3 | Valider ou refuser la convention, avec un motif | Conforme |
| F4.4 | Télécharger la convention en PDF, avec un numéro unique | Conforme |
| F4.5 | Suivre l’état de la convention et déposer la version signée | Conforme |
| F5.1 | Affecter un encadrant en voyant la charge de chacun | Conforme |
| F5.2 | Déposer des rapports d’avancement réguliers | Conforme |
| F5.3 | Commenter chaque rapport, comme encadrant ou comme tuteur | Conforme |
| F5.4 | Évaluer le stagiaire sur une grille de critères | Conforme |
| F6.1 | Déposer le rapport final en PDF | Conforme |
| F6.2 | Composer un jury de trois enseignants | Conforme |
| F6.3 | Planifier une soutenance ; un conflit de salle ou de juré est refusé | Conforme |
| F6.4 | Prévenir l’étudiant et le jury | Conforme |
| F6.5 | Saisir les notes ; la note finale et la mention se calculent | Conforme |
| F7.1 | Recevoir chaque événement dans l’application et par courriel | Conforme |
| F7.2 | Voir ses candidatures, sa convention et ses prochaines échéances | Conforme |
| F7.3 | Suivre le placement, les offres, les secteurs, les villes et la charge des encadrants | Conforme |
| F7.4 | Exporter trois listes en CSV | Conforme |
| F7.5 | Consulter l’historique des décisions | Conforme |

</details>

La preuve de chaque ligne (code et test) est dans la [matrice de traçabilité](docs/TRACABILITE.md).

---

## 5. Parcours complet d’un PFE

```mermaid
flowchart TD
    A["Entreprise<br/>rédige une offre"] --> B{"Coordination<br/>valide l’offre ?"}
    B -- "non, motif" --> A
    B -- oui --> C["Étudiant<br/>candidate"]
    C --> D["Entreprise<br/>examine et reçoit en entretien"]
    D -- "refus motivé" --> X(["Candidature close"])
    D -- accepte --> E["Étudiant<br/>confirme sous 7 jours"]
    E --> F["Convention créée<br/>l’entreprise la complète"]
    F --> G{"Coordination<br/>valide la convention ?"}
    G -- "non, motif" --> F
    G -- oui --> H["Encadrant affecté<br/>PDF signé déposé"]
    H --> I["Stage<br/>rapports et commentaires"]
    I --> J["Fin du stage<br/>rapport final, évaluation du tuteur"]
    J --> K["Coordination<br/>jury et créneau"]
    K --> L(["Notes, mention<br/>et procès-verbal"])
```

À retenir : chaque losange est une décision de la coordination. Son refus, toujours motivé, ramène au point à corriger. Un stage d’initiation ou d’été s’arrête à l’évaluation du tuteur, sans soutenance (RG37).

Le détail de qui agit à chaque étape se lit dans le diagramme d’activité, en deux parties.

<details>
<summary><strong>Partie 1 : de l’offre à la convention</strong></summary>

![Diagramme d’activité, de la publication de l’offre à la signature de la convention](docs/uml/rendered/D4-activite-PFE-vue1.svg)

Chaque couloir correspond à un acteur. La confirmation de l’étudiant déclenche la création de la convention par le système.

</details>

<details>
<summary><strong>Partie 2 : du stage à la note</strong></summary>

![Diagramme d’activité, du suivi du stage au procès-verbal](docs/uml/rendered/D4-activite-PFE-vue2.svg)

La soutenance ne se planifie qu’après la fin du stage et le dépôt du rapport final.

</details>

[Diagramme complet](docs/uml/rendered/D4-activite-PFE.svg)

---

## 6. Cycles de vie

Une offre, une candidature, une convention et une soutenance passent par des états fixés d’avance. Le serveur refuse toute transition absente des schémas ci-dessous.

### Offre

```mermaid
stateDiagram-v2
    [*] --> BROUILLON
    BROUILLON --> EN_ATTENTE : soumettre
    EN_ATTENTE --> PUBLIEE : dernière filière d’accord
    EN_ATTENTE --> REFUSEE : une filière refuse
    REFUSEE --> BROUILLON : corriger
    PUBLIEE --> CLOTUREE : date limite ou places pourvues
```

| Transition | Qui | Condition |
| --- | --- | --- |
| Soumettre | Responsable d’entreprise | Entreprise validée, durée et date limite conformes |
| Publier | Coordinateurs des filières visées | Toutes les filières ont accepté |
| Refuser | Un coordinateur concerné | Motif obligatoire |
| Clôturer | Système ou entreprise | Date limite dépassée, places toutes confirmées ou fermeture volontaire |

À retenir : une offre ouverte à deux filières attend deux accords. Sans candidature, elle peut être supprimée, sauf pendant sa validation. [Diagramme D5 de l’offre](docs/uml/rendered/D5-offre.svg)

### Candidature

```mermaid
stateDiagram-v2
    [*] --> SOUMISE
    SOUMISE --> EN_EXAMEN : examiner
    EN_EXAMEN --> ENTRETIEN : convoquer
    ENTRETIEN --> ACCEPTEE : accepter
    ENTRETIEN --> REFUSEE : refuser avec motif
    SOUMISE --> RETIREE : retirer
    EN_EXAMEN --> RETIREE : retirer
    ENTRETIEN --> RETIREE : retirer
    ACCEPTEE --> CONFIRMEE : confirmer
    ACCEPTEE --> ANNULEE : autre choix confirmé
    ACCEPTEE --> EXPIREE : délai dépassé
```

| Transition | Qui | Condition |
| --- | --- | --- |
| Examiner, convoquer, accepter, refuser | Entreprise qui publie l’offre | Entretien dans le futur ; une place libre pour accepter ; un motif pour refuser |
| Retirer | Étudiant | Avant la réponse de l’entreprise |
| Confirmer | Étudiant | Dans les 7 jours, un seul stage par type et par année |
| Annuler, expirer | Système | Autre proposition confirmée, ou délai dépassé |

À retenir : une entreprise ne peut ni accepter ni refuser sans être passée par l’étape d’entretien. [Diagramme D5 de la candidature](docs/uml/rendered/D5-candidature.svg)

### Convention

```mermaid
stateDiagram-v2
    [*] --> BROUILLON : stage confirmé
    BROUILLON --> A_VALIDER : soumettre
    A_VALIDER --> VALIDEE : valider
    A_VALIDER --> REFUSEE : refuser avec motif
    REFUSEE --> BROUILLON : compléter à nouveau
    VALIDEE --> SIGNEE : déposer le PDF signé
    BROUILLON --> ANNULEE : annuler
    A_VALIDER --> ANNULEE : annuler
    REFUSEE --> ANNULEE : annuler
    VALIDEE --> ANNULEE : annuler
```

| Transition | Qui | Condition |
| --- | --- | --- |
| Soumettre | Responsable d’entreprise | Tuteur, sujet et missions renseignés |
| Valider, refuser | Coordinateur de la filière | Avant la date de début ; motif pour un refus |
| Signer | Étudiant, responsable d’entreprise ou coordinateur | Encadrant affecté et PDF signé déposé |
| Annuler | Coordinateur | Motif obligatoire, avant la signature |

À retenir : après la signature, la convention ne change plus. Une modification passe par un avenant, que la coordination approuve ou refuse. [Diagramme D5 de la convention](docs/uml/rendered/D5-convention.svg)

### Soutenance

```mermaid
stateDiagram-v2
    [*] --> JURY_CONSTITUE : composer le jury
    JURY_CONSTITUE --> PLANIFIEE : réserver salle et créneau
    PLANIFIEE --> PLANIFIEE : déplacer
    PLANIFIEE --> PV_VALIDE : valider le PV
```

| Transition | Qui | Condition |
| --- | --- | --- |
| Composer le jury | Coordinateur | PFE signé, trois enseignants distincts, encadrant inclus mais non président |
| Réserver ou déplacer | Coordinateur | Stage terminé, rapport final déposé, salle et jurés libres |
| Valider le PV | Coordinateur | Soutenance passée, trois notes et évaluation du tuteur saisies |

À retenir : la validation du procès-verbal verrouille les notes. Une correction demande un motif, une approbation et une nouvelle version du document.

---

## 7. Règles de gestion

L’énoncé fixe 48 règles (notées RG). Voici celles qui surprennent le plus souvent.

| Règle | Exemple concret |
| --- | --- |
| **Cinq candidatures actives au plus** (RG17) | Avec cinq dossiers en cours, la sixième candidature est refusée. En retirer un libère une place. |
| **Une seule candidature par offre** (RG15) | Après un retrait, on ne peut pas postuler de nouveau à la même offre. |
| **PFE réservé à la dernière année** (RG16) | Un étudiant de 4e année ne peut pas candidater à un PFE. |
| **Sept jours pour confirmer** (RG22) | Une proposition reçue le 1er mars à 10 h expire le 8 mars à 10 h. La place revient à l’entreprise. |
| **Huit étudiants par encadrant** (RG32) | L’affectation d’un neuvième étudiant la même année est refusée. |
| **Un créneau peut en toucher un autre** (RG40) | 10 h – 10 h 45 puis 10 h 45 – 11 h 30 dans la même salle : accepté. Une minute de chevauchement : refusé. |
| **La mention suit la valeur exacte** (RG42) | Une note de 13,996 s’affiche 14,00 mais donne « Assez bien », car elle n’atteint pas 14. |
| **Une année archivée ne change plus** (RG48) | Tout reste consultable, mais aucune écriture n’est possible, même par une tâche automatique. |

Les valeurs chiffrées ne sont pas écrites en dur. La coordination les règle pour chaque année, et chaque changement est historisé (RG46).

| Paramètre | Valeur de départ |
| --- | --- |
| Durée d’une offre | Initiation 1 à 2 mois · Été 2 à 3 mois · PFE 4 à 6 mois |
| Candidatures actives · délai de confirmation | 5 · 7 jours |
| Alerte de convention non signée | 7 jours avant le début du stage |
| Étudiants par encadrant | 8 |
| Rapports d’avancement | Tous les 15 jours, dépôt possible jusqu’à 15 jours après la fin |
| Jury · durée d’un créneau | 3 enseignants · 45 minutes |
| Rapport final | PDF de 20 Mo au plus |
| Note finale d’un PFE | 60 % moyenne du jury + 40 % évaluation du tuteur |
| Mentions | Passable à 10 · Assez bien à 12 · Bien à 14 · Très bien à 16 |

### Trois opérations délicates, message par message

Un diagramme de séquence se lit de haut en bas : chaque flèche est un message entre l’utilisateur, l’API et la base.

<details>
<summary><strong>Confirmer un stage sans dépasser le nombre de places</strong></summary>

![Séquence de confirmation d’une candidature](docs/uml/rendered/D3-S1-confirmation.svg)

Tout se passe dans une transaction : la base applique l’ensemble des changements, ou aucun. Les lignes concernées sont verrouillées, donc deux clics simultanés ne créent jamais deux conventions.

</details>

<details>
<summary><strong>Valider une convention et produire son PDF</strong></summary>

![Séquence de validation d’une convention](docs/uml/rendered/D3-S2-convention.svg)

Le numéro et le PDF sont créés avec la validation. Si le PDF échoue, la convention reste à valider et aucun numéro n’est perdu.

</details>

<details>
<summary><strong>Planifier une soutenance sans conflit</strong></summary>

![Séquence de planification d’une soutenance](docs/uml/rendered/D3-S3-planification.svg)

La salle et les jurés sont verrouillés avant la recherche de conflit. Si le créneau est pris, la réponse nomme la ressource en cause.

</details>

Les 48 règles, leur code et leur test sont dans la [matrice de traçabilité](docs/TRACABILITE.md).

---

## 8. Documents produits

| Convention de stage | Procès-verbal de soutenance |
| --- | --- |
| <img src="docs/rapport/exemples/convention-page1.png" alt="Première page d’une convention de stage fictive" width="420"> | <img src="docs/rapport/exemples/pv-page1.png" alt="Procès-verbal de soutenance fictif" width="420"> |
| Le numéro unique est en haut à droite. Le contenu vient de la version validée. [Exemple PDF](docs/rapport/exemples/convention-exemple.pdf) | Le calcul de la note est écrit en toutes lettres, avec ses coefficients. [Exemple PDF](docs/rapport/exemples/pv-exemple.pdf) |

| Document | Créé quand | Pour qui |
| --- | --- | --- |
| Convention (PDF, `CONV-2026-0001`) | La coordination valide le dossier | Étudiant, entreprise, encadrant, coordination |
| Procès-verbal (PDF, `PV-CONV-2026-0001-v1`) | La coordination valide les notes ; chaque rectification crée une nouvelle version | Étudiant, jury, coordination |
| Avenant | L’entreprise ou la coordination demande une modification après signature | Enregistré dans le dossier, sans PDF séparé |
| Trois exports CSV | À la demande : étudiants sans stage, conventions, soutenances | Coordination, dans la limite de ses filières |
| Courriels | À chaque événement important : décision, entretien, échéance, retard, convocation, résultat | Personnes concernées ; Mailpit les capture tous en local |

L’étudiant trouve aussi quatre **modèles Word** à côté des zones de dépôt : [CV](frontend/public/modeles/cv.docx), [lettre de motivation](frontend/public/modeles/lettre-motivation.docx), [rapport d’avancement](frontend/public/modeles/rapport-avancement.docx) et [rapport de stage](frontend/public/modeles/rapport-stage.docx).

---

## 9. Architecture

L’interface s’exécute dans le navigateur. Elle parle à une API REST, c’est-à-dire à des adresses web qui échangent des données en JSON. L’API applique les règles et enregistre dans MySQL.

```mermaid
flowchart LR
    UI["Interface<br/>React + TypeScript"] -- "JSON sur /api/v1" --> SEC["Spring Security<br/>session, CSRF, rôle"]
    SEC --> CT["Contrôleurs<br/>convertissent les données"]
    CT --> SV["Services<br/>règles, droits, transactions"]
    JOB["Tâches planifiées"] --> SV
    SV --> JPA["Entités JPA<br/>et requêtes SQL"]
    SV --> PDF["PDF<br/>OpenPDF, PDFBox"]
    JPA --> DB[("MySQL 8.4<br/>schéma Flyway")]
    SV --> OUT["File des courriels"]
    OUT --> DB
    OUT -- SMTP --> MAIL["Mailpit"]
```

À retenir : les contrôleurs ne décident de rien. Toutes les règles vivent dans les services, donc une tâche planifiée et un clic passent par le même contrôle.

**Le trajet d’une requête**, avec « Confirmer ce stage » comme exemple :

1. Le navigateur envoie `POST /api/v1/applications/{id}/confirm` avec le cookie de session et le jeton CSRF.
2. Spring Security vérifie la session, le jeton et le rôle.
3. Le contrôleur transmet l’identifiant à `ApplicationService`.
4. Le service ouvre une transaction, verrouille les lignes utiles et vérifie l’état, le délai et les places.
5. Il confirme la candidature, annule les autres, crée la convention, l’historique et les notifications.
6. L’API répond, puis l’interface recharge le dossier. Le courriel part ensuite, sans faire attendre l’utilisateur.

| Choix | Raison |
| --- | --- |
| Session serveur plutôt que JWT | Un compte désactivé perd l’accès à sa requête suivante, sans attendre l’expiration d’un jeton |
| MySQL et Flyway (migrations numérotées) | Les contraintes et les verrous protègent les données même en cas de clics simultanés |
| Règles dans les services, pas dans les écrans | Un appel direct à l’API subit les mêmes contrôles qu’un clic |
| File des courriels en base | Une panne du serveur de courriel n’annule pas l’action ; l’envoi est retenté, 5 essais au plus |
| Horloge injectée (`Clock`) | Les tests fixent la date et vérifient les échéances à la seconde près |
| CSS du projet, sans bibliothèque de composants | Une identité propre à l’école et 137 ko de JavaScript compressé |

Le backend a un package par fonctionnalité : `accounts`, `offers`, `applications`, `agreements`, `internships`, `defenses`, `reporting` et `shared`. S’y ajoutent `demo` (données fictives) et `chat` (assistant optionnel). Des tests ArchUnit surveillent ces frontières.

Le diagramme de composants montre les dépendances entre ces blocs :

![Diagramme de composants D7](docs/uml/rendered/D7-composants.svg)

*Les flèches indiquent qui utilise qui. L’assistant, optionnel, reste à part : l’application fonctionne sans lui.*

Deux tâches automatiques tournent dans l’API. Toutes les 15 minutes, la première clôture les offres échues, expire les propositions et envoie les alertes de signature et de rapport. Toutes les 10 secondes, la seconde envoie les courriels en attente. Détails et décisions : [ARCHITECTURE.md](ARCHITECTURE.md).

---

## 10. Modèle de données

La base compte **40 tables**, créées par quatre migrations : `V1` (schéma), `V2` (données de référence), `V3` (invitations et mots de passe) et `V4` (profil personnel).

```mermaid
erDiagram
    ACCOUNT ||--o| STUDENT : "est"
    COMPANY ||--o{ OFFER : "publie"
    OFFER }o--o{ PROGRAM : "vise"
    OFFER ||--o{ APPLICATION : "reçoit"
    STUDENT ||--o{ APPLICATION : "envoie"
    APPLICATION ||--o| AGREEMENT : "devient"
    AGREEMENT ||--o{ PROGRESS_REPORT : "suivie par"
    AGREEMENT ||--o| DEFENSE : "se conclut par"
    DEFENSE ||--o{ JURY_MEMBER : "évaluée par"
```

À retenir : la convention (`agreement`) est le centre du modèle. Elle naît d’une seule candidature et porte tout le suivi, jusqu’à la soutenance.

| Domaine | Tables principales |
| --- | --- |
| Comptes | `account`, `account_profile`, `account_token`, `student`, `teacher`, `company`, `company_member` |
| Organisation annuelle | `academic_year`, `program`, `enrollment`, `rule_parameter` |
| Offres et candidatures | `offer`, `offer_program`, `offer_review`, `application`, `interview` |
| Convention et suivi | `agreement`, `agreement_amendment`, `supervision`, `progress_report`, `report_comment`, `tutor_evaluation` |
| Soutenances | `defense`, `jury_member`, `room_booking`, `teacher_booking`, `jury_grade`, `minutes`, `grade_amendment` |
| Transversal | `document`, `notification`, `mail_outbox`, `audit_event` |

Plusieurs règles sont écrites dans la base elle-même. Une contrainte `UNIQUE` empêche deux candidatures à la même offre ou deux conventions pour une candidature. Une contrainte `CHECK` refuse une note hors de 0 à 20 ou un état inconnu.

Côté Java, les classes suivent la même organisation :

![Vue d’ensemble des classes par domaine, D2](docs/uml/rendered/D2-classes-vue0.svg)

*Chaque cadre est un domaine. Les vues suivantes montrent les colonnes, les types et les clés.*

<details>
<summary><strong>Voir les tables en détail, domaine par domaine (6 schémas)</strong></summary>

**Comptes**

![Tables des comptes](docs/uml/rendered/D6-modele-relationnel-vue1.svg)

Un compte a un seul rôle. Le profil personnel est à part, car le CIN et la photo ne sont visibles que par leur titulaire.

**Organisation annuelle**

![Tables de l’organisation annuelle](docs/uml/rendered/D6-modele-relationnel-vue2.svg)

L’inscription relie un étudiant à une filière pour une année donnée. Les paramètres changent aussi d’une année à l’autre.

**Offres et candidatures**

![Tables des offres et des candidatures](docs/uml/rendered/D6-modele-relationnel-vue3.svg)

La décision de chaque filière est une ligne de `offer_review`, avec son auteur et son motif.

**Convention et suivi**

![Tables de la convention et du suivi](docs/uml/rendered/D6-modele-relationnel-vue4.svg)

Les commentaires et les avenants s’ajoutent sans jamais remplacer les précédents.

**Soutenances**

![Tables des soutenances](docs/uml/rendered/D6-modele-relationnel-vue5.svg)

Les réservations de salle et d’enseignant ont leurs propres tables. C’est là que se cherchent les conflits.

**Transversal**

![Tables des documents, notifications, courriels et historique](docs/uml/rendered/D6-modele-relationnel-vue6.svg)

Un fichier a une empreinte SHA-256 et son contenu est stocké à part.

</details>

[Schéma complet](docs/uml/rendered/D6-modele-relationnel.svg) · [Classes en détail](docs/uml/README.md) · [Contraintes et index](DATABASE.md)

---

## 11. Sécurité

La connexion ouvre une **session** : le serveur garde l’identité et donne au navigateur un cookie que JavaScript ne peut pas lire. Le jeton **CSRF** est un second secret, à recopier dans chaque demande de modification. Il empêche un autre site d’agir au nom de l’utilisateur.

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant N as Navigateur
    participant S as Spring Security
    participant M as Service métier
    U->>N: adresse et mot de passe
    N->>S: POST /session/login + jeton CSRF
    S-->>N: cookie de session, nouveau jeton CSRF
    U->>N: ouvre un dossier
    N->>S: GET /agreements/12 + cookie
    S->>S: session valide, compte actif, bon rôle ?
    S->>M: demande autorisée pour ce rôle
    M->>M: ce dossier est-il dans son périmètre ?
    alt dans son périmètre
        M-->>N: 200, dossier
    else hors périmètre
        M-->>N: 404, dossier introuvable
    end
```

À retenir : il y a deux contrôles. Le premier regarde le rôle, le second regarde le dossier. Un dossier interdit répond « introuvable » pour ne pas révéler son existence.

| Sujet | Mesure |
| --- | --- |
| Mots de passe | Hachés avec BCrypt : la base ne contient jamais le mot de passe lisible |
| Session | Cookie `HttpOnly` et `SameSite=Lax`, fin après 60 minutes d’inactivité |
| Compte désactivé | Refusé dès la requête suivante, même s’il était connecté |
| Invitation, mot de passe oublié | Lien utilisable une seule fois, valable 72 heures ou 1 heure ; courriel chiffré tant qu’il attend |
| Isolement (RG6) | Un coordinateur ne voit que ses filières, une entreprise ses offres, un enseignant ses encadrés et ses jurys. La règle couvre aussi les fichiers, les exports et les statistiques. |
| Fichiers déposés | PDF ouvert et vérifié, taille limitée, accès recalculé à chaque téléchargement |
| CIN et photo | Visibles par leur titulaire uniquement |
| Historique | Chaque décision garde son auteur, sa date et son motif |
| Secrets | Dans `.env`, créé sur le poste et ignoré par Git |

---

## 14. Démonstration

Les données sont **entièrement fictives** : 74 comptes, dont 42 étudiants, 12 entreprises, 28 offres, 71 candidatures et 18 conventions. Une année est en cours, une autre est archivée. Le mot de passe commun s’affiche dans le terminal au lancement ; il n’est écrit dans aucun fichier du dépôt.

| Profil | Adresse | À essayer |
| --- | --- | --- |
| Étudiant | `amine.aitali@etu.stageensa.example` | Comparer deux propositions et en confirmer une |
| Étudiant | `youssef.benali@etu.stageensa.example` | Lire un refus motivé, voir un entretien |
| Entreprise | `rh@atlas.stageensa.example` | Offres, candidatures, convention |
| Entreprise en attente | `contact@nova.stageensa.example` | Constater que la publication est bloquée |
| Tuteur | `tuteur@oasis.stageensa.example` | Commenter un rapport |
| Enseignante | `fatima.amrani@ens.stageensa.example` | Encadrements, jury, note |
| Coordination Informatique | `coord.info@stageensa.example` | Validations, soutenances, pilotage |
| Coordination Génie | `coord.genie@stageensa.example` | Vérifier que les autres filières sont invisibles |

**Les six moments de la démonstration :**

1. **Publier.** L’entreprise en attente est validée, puis son offre.
2. **Choisir.** L’étudiant confirme une proposition, l’autre s’annule.
3. **Signer et suivre.** La convention est complétée, validée et signée ; les rapports sont commentés.
4. **Planifier.** Un créneau en conflit est refusé, un créneau libre est accepté.
5. **Évaluer.** Le jury saisit ses notes, le procès-verbal est validé.
6. **Piloter.** La coordination lit ses chiffres, exporte une liste et ouvre l’année archivée.

Pour ouvrir deux comptes en même temps, utiliser une fenêtre privée. Le déroulé détaillé est dans [DEMONSTRATION.md](docs/DEMONSTRATION.md).

Le bouton rond en bas de l’écran ouvre l’**assistant Passage**, qui répond aux questions sur la plateforme. Il est optionnel et demande [une installation à part](backend/rag/README.md).

---

## 15. API

L’API compte 100 opérations sous `/api/v1`. Swagger les liste et permet de les essayer : http://127.0.0.1:8080/api/v1/docs. Le même contrat est dans [openapi.json](docs/api/openapi.json), à importer dans Postman.

Voici un échange complet, à lancer dans un terminal Bash (Git Bash sous Windows) :

```bash
API=http://127.0.0.1:8080/api/v1
jeton() { awk '$6 == "XSRF-TOKEN" { print $7 }' cookies.txt; }
read -rsp "Mot de passe de la démonstration : " MDP; echo

# 1. Recevoir le jeton CSRF, posé dans un cookie
curl -s -c cookies.txt -o /dev/null "$API/session/csrf"

# 2. Se connecter, en recopiant le jeton dans l'en-tête
printf '{"email":"amine.aitali@etu.stageensa.example","password":"%s"}' "$MDP" |
  curl -s -b cookies.txt -c cookies.txt -H "X-XSRF-TOKEN: $(jeton)" \
    -H "Content-Type: application/json" -d @- "$API/session/login"

# 3. Lire ses candidatures
curl -s -b cookies.txt "$API/me/applications"

# 4. Se déconnecter
curl -s -b cookies.txt -c cookies.txt -H "X-XSRF-TOKEN: $(jeton)" -X POST "$API/session/logout"
rm cookies.txt
```

Le jeton change à la connexion : il faut le relire avant chaque modification, ce que fait la fonction `jeton`.

Toutes les erreurs ont la même forme. L’interface s’appuie sur `code`, l’utilisateur lit `detail` :

```json
{
  "type": "about:blank",
  "title": "Conflict",
  "status": 409,
  "detail": "Seule une candidature acceptée peut être confirmée (état actuel : SOUMISE).",
  "instance": "/api/v1/applications/21/confirm",
  "code": "INVALID_TRANSITION"
}
```

| Statut | Sens | Exemple de `code` |
| --- | --- | --- |
| 400 | Champ invalide ; `fieldErrors` précise lequel | `VALIDATION_ERROR` |
| 401 | Session absente ou expirée | `UNAUTHENTICATED` |
| 403 | Rôle non autorisé, ou jeton CSRF absent | `FORBIDDEN`, `CSRF_INVALID` |
| 404 | Dossier inexistant ou hors de son périmètre | `NOT_FOUND` |
| 409 | Une règle de gestion s’oppose à l’action | `OFFER_FULL`, `DEFENSE_BOOKING_CONFLICT`, `YEAR_ARCHIVED` |

Contrat commenté : [API.md](API.md).

---

## 16. Tests et qualité

```mermaid
flowchart BT
    U["Tests ciblés<br/>calculs, formats, composants d’écran"] --> I["Tests d’intégration<br/>services et API sur un vrai MySQL"]
    I --> E["Parcours dans Chrome<br/>de la connexion au procès-verbal"]
    E --> R["Recette humaine<br/>six moments de démonstration"]
```

À retenir : la base du schéma vérifie des règles isolées, le sommet vérifie ce que voit l’utilisateur. Les accès simultanés sont testés sur MySQL, jamais sur une base simulée.

| Suite | Commande | Résultat du 23 décembre 2026 |
| --- | --- | --- |
| Backend | `bash mvnw -B -ntp clean verify` dans `backend/` | **115 tests, 0 échec** ; couverture, format et SpotBugs au vert |
| Interface | `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` dans `frontend/` | **31 tests, 0 échec** ; aucune alerte ESLint ni TypeScript |
| Navigateur | `npm run test:e2e` dans `frontend/` | **74 parcours, 0 échec**, accessibilité contrôlée par axe |
| Lanceur Windows | `powershell -ExecutionPolicy Bypass -File scripts\test-start-stageensa.ps1` | **17 contrôles, 0 échec** |
| Assistant (optionnel) | `python -m unittest discover -s backend/rag` | **12 tests, 0 échec**, sans appel réseau ; demande l’énoncé PDF à la racine |

Le nombre de 74 comprend 63 parcours de lecture, de décision et de comparaison visuelle, 10 parcours d’écriture et 1 série de captures. Les 4 parcours de l’assistant, qui appellent un service externe, n’en font pas partie.

`clean verify` **vide la base de test**. Arrêter l’application avant, et ne jamais diriger les tests vers une base de travail. Les prérequis et les variables sont dans [TESTING.md](TESTING.md).

À chaque envoi sur GitHub, l’[intégration continue](.github/workflows/ci.yml) rejoue les tests du backend et de l’interface, compare le contrat d’API et cherche des secrets et des failles connues.

---

## 18. Limites et perspectives

**Trois points attendent l’avis de l’encadrant.** Chacun a déjà un comportement testé et peut changer sans toucher à la base.

| Point | Aujourd’hui | Question |
| --- | --- | --- |
| F1.5 · Profil | Photo, CIN, téléphone et adresse universitaire pour tous ; Apogée, CV et compétences pour l’étudiant | Cette portée convient-elle ? |
| D09 · Rectification d’un PV | Le nouveau calcul garde les coefficients du premier PV | Faut-il appliquer les coefficients actuels ? |
| D11 · Convention annulée | L’étudiant ne peut pas confirmer un autre stage du même type la même année | Faut-il l’autoriser ? |

Les cas détaillés sont dans les [questions à l’encadrant](docs/validation/QUESTIONS-ENCADRANT.md).

**Limites connues :**

- L’application tourne en local. Elle n’a pas été déployée sur un serveur public.
- Les courriels sont capturés par Mailpit, aucun n’est envoyé à une vraie adresse.
- La signature est un PDF signé puis déposé, pas une signature électronique.
- Deux failles de Spring MVC sont acceptées jusqu’au 31 mars 2027, car elles visent des fonctions que le projet n’utilise pas ([explication](docs/RUNBOOK.md#11-contrôles-de-qualité-et-intégration-continue)).

**Suites possibles :** connexion avec le compte de l’école, signature électronique, export du planning vers un agenda, passage à Spring Boot 4.

---

## 19. Livrables, auteurs et usage de l’IA

| Livrable demandé (page 10 de l’énoncé) | Où le trouver |
| --- | --- |
| Livrable 1 · Code de l’interface React | [`frontend/`](frontend) |
| Livrable 1 · Code du backend Spring Boot | [`backend/`](backend) |
| Livrable 1 · Jeu de données de démonstration | [`DemoSeeder.java`](backend/src/main/java/ma/ensa/stageensa/demo/DemoSeeder.java), [contenu](docs/DEMONSTRATION.md#contenu-du-jeu-constaté-le-2026-12-09) |
| Livrable 1 · README d’installation et d’exécution | Ce document, sections [1](#1-démarrage-rapide) et [12](#12-installation) |
| Livrable 2 · Rapport technique en 7 parties | [StageENSA-Rapport-JEE.pdf](docs/rapport-latex/StageENSA-Rapport-JEE.pdf) |

| Rôle | Nom |
| --- | --- |
| Binôme | **Amine AIT ALI** et **Yahya ABID**, filière Informatique et Ingénierie des Données |
| Encadrant | **Pr. Noreddine GHERABI** |

**Usage de l’IA.** Le binôme a utilisé Claude Code, Codex et ChatGPT pour écrire du code, des tests et de la documentation. Les consignes de travail sont dans [PROMPTS.md](docs/PROMPTS.md). Les résultats annoncés ici viennent de tests exécutés, pas d’une réponse d’assistant.
