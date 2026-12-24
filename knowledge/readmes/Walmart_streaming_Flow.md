<div align="center">

# Walmart Streaming Flow

### Des ventes générées en continu, un pipeline incrémental chaque heure, un modèle prêt pour l'analyse

[![Python](https://img.shields.io/badge/Python-3.11%20à%203.13-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Airflow](https://img.shields.io/badge/Airflow-3.2-017CEE?logo=apacheairflow&logoColor=white)](https://airflow.apache.org/)
[![Databricks](https://img.shields.io/badge/Databricks-Delta%20Lake-FF3621?logo=databricks&logoColor=white)](https://www.databricks.com/)
[![dbt](https://img.shields.io/badge/dbt-1.11-FF694B?logo=dbt&logoColor=white)](https://www.getdbt.com/)
[![Power BI](https://img.shields.io/badge/Power%20BI-Schéma%20en%20étoile-F2C811?logo=powerbi&logoColor=black)](https://powerbi.microsoft.com/)

</div>

Ce projet simule les ventes d'un réseau de 25 supercentres canadiens, les copie chaque heure dans Databricks et les transforme en schéma en étoile. Projet pédagogique, sans lien avec Walmart Inc. ; toutes les données sont synthétiques.

![Le pipeline en mouvement : les ventes en continu, puis un lot chaque heure jusqu'à Gold](Docs/images/pipeline_anime.svg)

## 1. Objectif

Amener une vente de la caisse jusqu'à l'analyse sans la perdre, la dupliquer ni la déformer, même quand elle change de statut ou qu'une tâche est interrompue.

Le projet repose sur deux rythmes indépendants :

| Rythme | Fréquence | Rôle |
|---|---|---|
| Opérationnel | Une commande toutes les 10 secondes par défaut (réglable) | Order Pulse écrit les ventes dans PostgreSQL |
| Analytique | Une fois par heure | Airflow copie les changements et met à jour Gold |

La **génération** est donc continue, mais l'**analyse** n'est pas en temps réel.

## 2. Architecture

![Vue d'ensemble des technologies](Docs/images/overview.png)

![Architecture](Docs/images/architecture.png)

La base PostgreSQL n'écoute que sur le poste local. Databricks ne peut pas la lire : c'est Airflow qui lui envoie les changements.

Détails : [Docs/ARCHITECTURE.md](Docs/ARCHITECTURE.md)

## 3. Les étapes du projet

| Étape | Ce qu'elle produit | Outils | État |
|---|---|---|---|
| 3.1 Générer | Commandes, clients et changements de statut | Python, Flask, PostgreSQL | Fait |
| 3.2 Copier | Tables `bronze_local` | Python, Databricks | Fait |
| 3.3 Transformer | Tables Silver, historique et Gold | dbt | Fait |
| 3.4 Contrôler | 151 tests de données | dbt | Fait |
| 3.5 Orchestrer | Un DAG horaire de 10 tâches | Airflow | Fait |
| 3.6 Superviser | 4 tableaux de bord et 11 règles d'alerte | Prometheus, Grafana, Loki | Fait |
| 3.7 Analyser | Rapport de 9 pages | Power BI | Spécifié, fichier non livré |

### 3.1 Générer les ventes

**Order Pulse** est une interface web qui crée une commande à chaque intervalle.

- Une commande et ses 1 à 7 lignes sont écrites dans une seule transaction.
- Les règles métier fixent les horaires, le magasin habituel du client, l'employé, le panier et le paiement.
- Les commandes évoluent : en attente, payée, annulée ou retournée.
- Un déclencheur PostgreSQL donne un numéro croissant, `change_version`, à chaque commande ou ligne créée ou modifiée.

![Interface Order Pulse](Docs/images/order_pulse.png)

Code : [`Walmart Data Engineering/Walmart dataset/`](Walmart%20Data%20Engineering/Walmart%20dataset) · Détails : [Docs/BUSINESS_RULES.md](Docs/BUSINESS_RULES.md)

### 3.2 Copier les changements

La tâche `ingest_cdc` lit les lignes nouvelles ou modifiées et les fusionne dans `walmart.bronze_local`.

- Elle relit une petite marge de lignes récentes pour rattraper une transaction validée en retard ([explication](#42-détecter-seulement-ce-qui-a-changé)).
- Le `MERGE` sur la clé primaire évite les doublons, même après une relance.
- Elle s'arrête avant d'écrire si la base source a été recréée.

Code : [`airflow/dags/walmart_ingestion.py`](airflow/dags/walmart_ingestion.py)

### 3.3 Transformer avec dbt

| Couche | Schéma | Contenu | Construction |
|---|---|---|---|
| Bronze | `bronze_local` | Copie des 6 tables sources | `MERGE` par Airflow |
| Silver technique | `silver_t` | Les 6 tables, contrôlées et horodatées | Incrémentale |
| Silver métier | `silver_b` | `obt_b`, une ligne par produit commandé | Reconstruite |
| Historique | `snapshots` | Versions passées des référentiels et des commandes (SCD2) | Snapshots dbt |
| Gold | `gold` | `fact_orders` et 7 dimensions | Reconstruite |

![Lignage dbt](Docs/images/dbt_lineage.png)

Le modèle final est un schéma en étoile. Une ligne de `fact_orders` représente un produit vendu dans une commande.

![Schéma en étoile](Docs/images/star_schema.png)

Deux calculs à retenir :

- nombre de commandes : `COUNT(DISTINCT order_id)` ;
- revenu : `SUM(net_sales_amount)`, qui ne compte que les commandes payées.

Code : [`airflow/walmart_dbt/`](airflow/walmart_dbt) · Détails : [Docs/DATA_MODEL.md](Docs/DATA_MODEL.md)

### 3.4 Contrôler la qualité

Les 151 tests vérifient les clés, les relations, les montants, les dates, les statuts et les règles métier.

| Contrôle | Tests exécutés | Si un test bloquant échoue |
|---|---:|---|
| Silver technique | 107 | Le DAG s'arrête, Gold n'est pas modifié |
| Silver métier | 6 | Le DAG s'arrête, Gold n'est pas modifié |
| Gold | 39 | L'erreur est signalée, mais les tables sont déjà publiées |

Le total est de 152 exécutions, car un test est lancé à deux étapes.

### 3.5 Orchestrer avec Airflow

![DAG Airflow](Docs/images/airflow_dag.png)

- Les 10 tâches s'enchaînent en série, une seule exécution à la fois.
- Chaque tâche est limitée à 20 minutes et relancée deux fois en cas d'échec.
- Une exécution complète dure environ 11 minutes.

Code : [`airflow/dags/orchestration.py`](airflow/dags/orchestration.py)

### 3.6 Superviser la plateforme

Prometheus collecte les métriques, Loki les journaux, et Grafana les affiche. Les tableaux de bord suivent le générateur, le pipeline, la fraîcheur des données et l'état des services. Cette partie est facultative.

Code : [`airflow/monitoring/`](airflow/monitoring) · Détails : [Docs/MONITORING.md](Docs/MONITORING.md)

### 3.7 Analyser dans Power BI

Les tables Gold sont prêtes à être chargées. Le guide décrit les 7 relations, les mesures DAX et les 9 pages prévues. Le fichier `.pbix` n'est pas dans le dépôt.

Détails : [Docs/POWER_BI.md](Docs/POWER_BI.md)

## 4. Le pipeline dynamique

Le pipeline est dit dynamique parce que les données bougent sans cesse et qu'il s'y adapte seul : la source évolue en continu, chaque exécution trouve elle-même ce qui a changé, puis Gold est mis à jour.

> **À essayer :** [la page interactive](Docs/pipeline_interactif.html) fait passer une commande dans le pipeline, étape par étape. GitHub n'affiche que son code : ouvrez le fichier dans un navigateur, depuis votre copie du projet.

```mermaid
flowchart LR
    A[Order Pulse<br/>toutes les 10 s] -->|INSERT et UPDATE| B[(PostgreSQL<br/>raw)]
    B -->|lignes après le repère| C[ingest_cdc<br/>chaque heure]
    C -->|MERGE| D[(Bronze)]
    D -->|MERGE| E[(Silver)]
    E -->|snapshots| F[(Historique)]
    F --> G[(Dimensions Gold)]
    E --> H[(fact_orders)]
    D -.->|dernier repère connu| C
```

### 4.1 Une source qui change en continu

À chaque intervalle, Order Pulse exécute deux fonctions : `create_order` ajoute une commande, puis `advance_lifecycle` fait évoluer ce qui existe déjà.

| Événement | Quand | Écriture dans PostgreSQL |
|---|---|---|
| Nouvelle commande | À chaque intervalle | `INSERT` d'une commande et de ses lignes |
| Commande en ligne traitée | Après 3 minutes d'attente | `UPDATE` : 95 % payées, 5 % annulées |
| Retour d'un achat | 3 % des intervalles, sur une vente de 1 à 30 jours | `UPDATE` du statut |
| Changement de prix | 0,4 % des intervalles | `UPDATE` d'un produit |
| Nouveau client | À la demande, depuis l'interface | `INSERT` d'un client |

```mermaid
stateDiagram-v2
    [*] --> Completed: achat en magasin
    [*] --> Pending: achat en ligne
    Pending --> Completed: 95 %
    Pending --> Cancelled: 5 %
    Completed --> Returned: retour client
```

Les choix du générateur dépendent aussi du moment. L'heure locale détermine les magasins ouverts, et l'affluence de chaque magasin pondère le tirage. Quand tous les magasins sont fermés, toutes les commandes passent en ligne.

Code : [`continuous_order_generator.py`](Walmart%20Data%20Engineering/Walmart%20dataset/continuous_order_generator.py) et [`business_rules.py`](Walmart%20Data%20Engineering/Walmart%20dataset/business_rules.py)

### 4.2 Détecter seulement ce qui a changé

Aucune date n'est écrite en dur. À chaque exécution, `ingest_cdc` demande à Bronze jusqu'où il est allé, puis lit la suite dans PostgreSQL. Ce point de reprise s'appelle un **watermark**.

| Tables | Repère | Lignes relues à chaque exécution |
|---|---|---|
| `orders`, `order_items` | `change_version` | `change_version > maximum − 1 000` |
| `customers`, `products`, `stores`, `employees` | `updated_timestamp` | `updated_timestamp >= maximum − 10 minutes` |

Pourquoi relire une marge ? Une transaction reçoit son numéro avant d'être validée. Elle peut donc apparaître après une transaction au numéro plus grand. Sans marge, elle serait ignorée définitivement.

Relire une ligne ne crée pas de doublon, car le `MERGE` compare les clés primaires :

- la clé existe : la ligne est mise à jour ;
- la clé n'existe pas : la ligne est ajoutée.

Les modèles Silver appliquent la même règle, grâce à une macro dbt commune.

Code : [`walmart_ingestion.py`](airflow/dags/walmart_ingestion.py) et [`incremental_cdc_filter.sql`](airflow/walmart_dbt/macros/incremental_cdc_filter.sql)

### 4.3 Suivre un changement jusqu'à Gold

| Ce qui change | Dans l'historique `snapshots` | Dans Gold |
|---|---|---|
| Nouvelle commande | Première version de la commande | Nouvelles lignes dans `fact_orders` |
| Statut d'une commande | Nouvelle version | Mêmes lignes, revenu recalculé |
| Prix d'un produit | Nouvelle version, l'ancienne est fermée | Nouveau prix courant ; les ventes passées gardent leur prix |
| Nouveau client | Première version du client | Visible dans `dim_customer`, même sans commande |

**Exemple : une commande en ligne de 42 $, retournée le lendemain**

| Moment | Statut dans la source | Après l'exécution suivante | Nombre de commandes | Revenu | Montant retourné |
|---|---|---|---:|---:|---:|
| Lundi 14 h 05 | En attente | Pas encore d'exécution | – | – | – |
| Lundi 14 h 09 | Payée | Exécution de 15 h | 1 | 42 $ | 0 $ |
| Mardi 10 h 20 | Retournée | Exécution de 11 h | 1 | 0 $ | 42 $ |

Trois conséquences :

- La commande est comptée une seule fois, quel que soit son statut.
- Le retour garde la date de la vente : le revenu de lundi baisse après coup.
- L'historique enregistre l'état vu à chaque exécution. Ici, le statut « En attente » n'y figure pas, car il a changé avant 15 h.

Code : [`history_snapshots.yml`](airflow/walmart_dbt/snapshots/history_snapshots.yml) et [`fact_orders.sql`](airflow/walmart_dbt/models/gold/fact/fact_orders.sql)

### 4.4 Du code qui s'adapte

| Mécanisme | Ce qu'il évite | Fichier |
|---|---|---|
| Un dictionnaire `TABLES` décrit les 6 tables, une seule boucle les traite | Écrire un script d'ingestion par table | [`walmart_ingestion.py`](airflow/dags/walmart_ingestion.py) |
| Le schéma et les tables Bronze sont créés s'ils n'existent pas | Préparer Databricks à la main | [`walmart_ingestion.py`](airflow/dags/walmart_ingestion.py) |
| `is_incremental()` : chargement complet la première fois, puis changements seuls | Maintenir deux versions de chaque modèle | [`models/silver_t/`](airflow/walmart_dbt/models/silver_t) |
| Une boucle Jinja génère les jointures de `obt_b` à partir d'une liste | Réécrire la requête à chaque ajout | [`obt_b.sql`](airflow/walmart_dbt/models/silver_b/obt_b.sql) |
| Le calendrier va toujours jusqu'à la fin de l'année suivante | Prolonger `dim_date` à la main | [`dim_date.sql`](airflow/walmart_dbt/models/gold/dim/dim_date.sql) |
| Order Pulse prend un port libre et l'indique à Prometheus | Modifier la configuration de supervision | [`generator_web_app.py`](Walmart%20Data%20Engineering/Walmart%20dataset/generator_web_app.py) |

### 4.5 Réagir aux incidents

| Situation | Réaction du pipeline |
|---|---|
| Coupure réseau ou tâche interrompue | Jusqu'à 2 nouvelles tentatives, sans doublon |
| Ordinateur éteint pendant plusieurs heures | L'exécution suivante rattrape tout depuis le dernier repère |
| Deux exécutions demandées en même temps | La seconde attend la fin de la première |
| Test bloquant en échec dans Silver | Arrêt avant Gold, qui garde sa dernière version |
| Base source recréée | Arrêt immédiat, sans écriture dans Bronze |
| Erreur dans Order Pulse | La génération s'arrête et l'erreur s'affiche ; il faut la relancer |

Deux limites : une ligne supprimée dans PostgreSQL reste dans Bronze, et une vente met jusqu'à environ 70 minutes à atteindre Gold.

Code : [`orchestration.py`](airflow/dags/orchestration.py) · Détails : [Protections automatiques](Docs/RUNBOOK.md#protections-automatiques-du-pipeline)

## 7. Choix techniques

| Choix | Raison | Contrepartie |
|---|---|---|
| PostgreSQL local dans Docker | Source gratuite et reproductible | Inaccessible depuis Databricks |
| Envoi des données par Airflow | Pas de connecteur externe | Adapté à un volume modeste |
| Numéro `change_version` | Repère fiable des commandes modifiées | Les suppressions ne sont pas détectées |
| Traitement horaire, sans Kafka | Suffisant pour l'analyse des ventes | Jusqu'à environ 70 minutes de délai |
| Dimensions en version courante | Relations simples dans Power BI | L'analyse historique passe par `snapshots` |

## 8. Limites et suite

- [ ] Construire et valider le rapport Power BI.
- [ ] Tester Gold avant de le publier.
- [ ] Ajouter des tests unitaires Python et une intégration continue.
- [ ] Envoyer une notification quand une alerte se déclenche.
- [ ] Détecter les suppressions dans la base source.
- [ ] Héberger l'orchestration ailleurs que sur un poste personnel.

## Auteur

**Amine Ait Ali** · Data Engineering et Analytics Engineering

[![GitHub](https://img.shields.io/badge/GitHub-amine--LabsCraft-181717?logo=github)](https://github.com/amine-LabsCraft)
[![Portfolio](https://img.shields.io/badge/Portfolio-amine--aitali--5752.netlify.app-00C7B7?logo=netlify&logoColor=white)](https://amine-aitali-5752.netlify.app/)
