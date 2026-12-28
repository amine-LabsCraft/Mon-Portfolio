/*
 * Source unique des projets.
 * Chaque texte existe en français (fr) et en anglais (en).
 * source: "github" (dépôt public) ou "cloud" (réalisé dans un portail cloud, présenté sur LinkedIn).
 * Les images vivent dans images/projects/<id>/.
 */
window.PORTFOLIO_PROJECTS = [
    {
        id: "aws-jenkins-pipeline",
        group: "data",
        featured: true,
        title: "SunOps · AWS Jenkins Pipeline",
        source: "github",
        repo: "AWS-Jenkins-Pipeline",
        categories: ["data", "cloud"],
        isNew: true,
        updated: "2026-11-16",
        kind: { fr: "DataOps : CI/CD Jenkins et Data Canary sur AWS", en: "DataOps: Jenkins CI/CD and a Data Canary on AWS" },
        tagline: {
            fr: "Un pipeline Medallion complet pour une centrale solaire (Spark, dbt, Airflow, Grafana) : avant chaque mise en production, Jenkins rejoue l'ancienne et la nouvelle version sur les mêmes données et bloque si les chiffres ont bougé sans raison, puis Terraform déploie sur AWS.",
            en: "A complete Medallion pipeline for a solar plant (Spark, dbt, Airflow, Grafana): before every release, Jenkins replays the old and new versions on the same data and blocks if the numbers moved for no reason, then Terraform deploys to AWS."
        },
        problem: {
            fr: "Dans une centrale solaire du désert, la poussière fait perdre de l'énergie et des dirhams : il faut savoir chaque jour quels panneaux nettoyer, sans confondre saleté et panne. Et quand le code du pipeline change, les tests unitaires ne voient pas un chiffre gonflé de 1 % : il fallait tester les données elles-mêmes avant de déployer.",
            en: "In a desert solar plant, dust costs energy and money: every day the team needs to know which panels to clean, without mistaking dirt for a fault. And when pipeline code changes, unit tests do not catch a figure inflated by 1%: the data itself had to be tested before deploying."
        },
        built: {
            fr: [
                "Simulateur Python de télémétrie pour une centrale fictive à Ouarzazate : 24 rangées, une mesure toutes les 15 minutes, Chergui, tempêtes de sable, robot en panne, rangée défaillante et ~1 % de données sales.",
                "Job Spark Bronze → Silver dont les règles de validation sont générées depuis un contrat de données YAML : quarantaine avec motif, dédoublonnage, Parquet typé, chargement idempotent dans PostgreSQL.",
                "Couche Gold en dbt : Performance Ratio, perte due à la poussière en MAD et recommandation quotidienne (CLEAN_NOW, SCHEDULE, INSPECT, OK), avec 23 tests de données dont 2 règles métier.",
                "Data Canary : main et la branche tournent sur un échantillon doré (seed 42), 6 contrôles comparent les tables Gold, score sur 100, verdict PROMOTE ou BLOCK et rapport HTML.",
                "Jenkinsfile : image Docker unique, ruff, 40 tests pytest et compatibilité du contrat en parallèle, Data Canary, terraform plan archivé, validation manuelle puis déploiement AWS.",
                "Infrastructure Terraform sur AWS (eu-west-3) : lac S3 versionné et chiffré, S3 d'artefacts, ECR, EMR Serverless pour Spark et IAM au moindre privilège.",
                "DAG Airflow quotidien qui lance chaque étape dans l'image validée, dashboard Grafana provisionné et Jenkins configuré par Configuration as Code, le tout lançable avec docker compose."
            ],
            en: [
                "Python telemetry simulator for a fictional plant in Ouarzazate: 24 arrays, one reading every 15 minutes, Chergui wind, sandstorms, a broken cleaning robot, a faulty array and ~1% dirty data.",
                "Spark Bronze → Silver job whose validation rules are generated from a YAML data contract: quarantine with a reason, deduplication, typed Parquet, idempotent load into PostgreSQL.",
                "Gold layer in dbt: Performance Ratio, dust loss in MAD and a daily recommendation (CLEAN_NOW, SCHEDULE, INSPECT, OK), with 23 data tests including 2 business rules.",
                "Data Canary: main and the branch run on a golden sample (seed 42), 6 checks compare the Gold tables, score out of 100, PROMOTE or BLOCK verdict and an HTML report.",
                "Jenkinsfile: a single Docker image, ruff, 40 pytest tests and contract compatibility in parallel, Data Canary, archived terraform plan, manual approval then AWS deployment.",
                "Terraform infrastructure on AWS (eu-west-3): versioned, encrypted S3 lake, S3 artifacts bucket, ECR, EMR Serverless for Spark and least-privilege IAM.",
                "Daily Airflow DAG running each step in the approved image, provisioned Grafana dashboard and Jenkins set up with Configuration as Code, all runnable with docker compose."
            ]
        },
        metrics: [
            { value: "4/4", label: { fr: "scénarios du canary bien jugés", en: "canary scenarios judged correctly" } },
            { value: "30/30", label: { fr: "dbt build (6 modèles, 23 tests)", en: "dbt build (6 models, 23 tests)" } },
            { value: { fr: "1,06 %", en: "1.06%" }, label: { fr: "lignes en quarantaine", en: "rows quarantined" } },
            { value: { fr: "1 707", en: "1,707" }, label: { fr: "MAD de pertes chiffrées par jour", en: "MAD of daily losses quantified" } }
        ],
        stack: ["Jenkins", "AWS", "Terraform", "Spark", "dbt", "Airflow", "PostgreSQL", "Grafana", "Docker", "Python", "pytest", "GitHub Actions"],
        images: [
            { file: "01-architecture.webp", caption: { fr: "Architecture Medallion : du capteur au tableau de bord, sous Airflow et Jenkins", en: "Medallion architecture: from sensor to dashboard, under Airflow and Jenkins" } },
            { file: "02-jenkins-data-canary.webp", caption: { fr: "Le Jenkinsfile : on teste le code, puis on teste les données", en: "The Jenkinsfile: test the code, then test the data" } },
            { file: "03-rapport-canary.webp", caption: { fr: "Rapport du Data Canary : dédoublonnage oublié, BLOCK à 56,7 / 100", en: "Data Canary report: missing deduplication, BLOCK at 56.7 / 100" } },
            { file: "04-dashboard-grafana.webp", caption: { fr: "Dashboard Grafana : énergie, PR par zone, plan de nettoyage, historique du canary", en: "Grafana dashboard: energy, PR by zone, cleaning plan, canary history" } },
            { file: "05-telemetrie-pr.webp", caption: { fr: "Télémétrie et Performance Ratio : la zone C décroche, son robot est en panne", en: "Telemetry and Performance Ratio: zone C drops, its robot is down" } },
            { file: "06-plan-nettoyage.webp", caption: { fr: "Plan de nettoyage du 15 mars : la rangée en panne part en inspection", en: "Cleaning plan for 15 March: the faulty array is sent to inspection" } },
            { file: "07-vue-ensemble-outils.webp", caption: { fr: "Le pipeline de bout en bout, avec les outils de chaque étape", en: "The pipeline end to end, with the tools of each step" } }
        ]
    },
    {
        id: "spotify-pipeline",
        group: "data",
        featured: true,
        title: "Spotify Data Pipeline",
        source: "github",
        repo: "spotify-data-pipeline",
        categories: ["data", "cloud"],
        isNew: true,
        updated: "2026-10-31",
        kind: { fr: "Lakehouse Azure incrémental", en: "Incremental Azure lakehouse" },
        tagline: {
            fr: "Les données d'écoute d'une appli de streaming musical chargées en incrémental par Azure Data Factory, nettoyées par Auto Loader et historisées en SCD 2 avec Delta Live Tables.",
            en: "Listening data from a music streaming app loaded incrementally by Azure Data Factory, cleaned by Auto Loader and historised as SCD 2 with Delta Live Tables."
        },
        problem: {
            fr: "Recopier toute la base à chaque run coûte cher, un pipeline par table ne passe pas à l'échelle, et les dimensions changent dans le temps (un abonné passe de Free à Premium) : il fallait ne charger que les nouveautés, avec un seul pipeline, sans perdre l'historique.",
            en: "Copying the whole database on every run is costly, one pipeline per table does not scale, and dimensions change over time (a subscriber moves from Free to Premium): the goal was to load only what changed, with a single pipeline, without losing history."
        },
        built: {
            fr: [
                "Base Azure SQL en schéma en étoile : FactStream (écoutes) et quatre dimensions (abonnés, artistes, titres, dates), 2 865 lignes initiales puis 470 lignes incrémentales.",
                "Un seul pipeline ADF piloté par loop_input.json (lu sur GitHub) : une boucle ForEach charge les 5 tables avec la même logique.",
                "Chargement incrémental par filigrane : un fichier cdc.json par table dans Bronze, une requête cdc_col > dernier filigrane, puis MAX(cdc_col) pour avancer l'état.",
                "Suppression automatique des fichiers Parquet vides quand un run ne trouve aucune nouvelle ligne.",
                "Silver avec Databricks Auto Loader : dédoublonnage, noms en majuscules, catégorie de durée des titres, écriture Delta sous Unity Catalog.",
                "Gold avec Delta Live Tables et create_auto_cdc_flow : dimensions en SCD 2, faits en SCD 1, règle qualité user_id IS NOT NULL.",
                "Alerte e-mail par Azure Logic Apps avec le nom du pipeline et l'identifiant du run, requêtes d'analyse générées avec Jinja2."
            ],
            en: [
                "Azure SQL database as a star schema: FactStream (plays) and four dimensions (subscribers, artists, tracks, dates), 2,865 initial rows then 470 incremental rows.",
                "A single ADF pipeline driven by loop_input.json (read from GitHub): a ForEach loop loads all 5 tables with the same logic.",
                "Watermark-based incremental loading: one cdc.json file per table in Bronze, a cdc_col > last watermark query, then MAX(cdc_col) to move the state forward.",
                "Empty Parquet files deleted automatically when a run finds no new rows.",
                "Silver with Databricks Auto Loader: deduplication, upper-cased names, track duration category, Delta writes under Unity Catalog.",
                "Gold with Delta Live Tables and create_auto_cdc_flow: SCD 2 dimensions, SCD 1 facts, a user_id IS NOT NULL quality rule.",
                "E-mail alert through Azure Logic Apps with the pipeline name and run ID, analysis queries generated with Jinja2."
            ]
        },
        metrics: [
            { value: "1", label: { fr: "pipeline pour 5 tables", en: "pipeline for 5 tables" } },
            { value: "470", label: { fr: "lignes au 2e run (sur 3 335)", en: "rows on the 2nd run (out of 3,335)" } },
            { value: "SCD 2", label: { fr: "sur les dimensions Gold", en: "on Gold dimensions" } },
            { value: "3", label: { fr: "couches Bronze, Silver, Gold", en: "layers: Bronze, Silver, Gold" } }
        ],
        stack: ["Azure Data Factory", "Azure SQL", "ADLS Gen2", "Databricks", "Auto Loader", "Delta Live Tables", "Unity Catalog", "PySpark", "Logic Apps", "Jinja2"],
        images: [
            { file: "01-architecture.webp", caption: { fr: "Architecture globale : Azure SQL, ADF, Bronze, Silver, Gold", en: "Overall architecture: Azure SQL, ADF, Bronze, Silver, Gold" } },
            { file: "02-pipeline-adf.webp", caption: { fr: "Pipeline ADF incremental_loop : une boucle, un filigrane par table", en: "ADF incremental_loop pipeline: one loop, one watermark per table" } },
            { file: "03-modele-etoile.webp", caption: { fr: "Modèle en étoile et colonnes CDC", en: "Star schema and CDC columns" } },
            { file: "04-bronze-silver-gold.webp", caption: { fr: "Transformations Databricks de Bronze à Gold", en: "Databricks transformations from Bronze to Gold" } }
        ]
    },
    {
        id: "lakebase",
        group: "data",
        featured: true,
        title: "Databricks Lakebase",
        source: "cloud",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7518371673306202113/",
        categories: ["data", "cloud"],
        isNew: true,
        updated: "2026-10-20",
        kind: { fr: "Base transactionnelle sur le Lakehouse", en: "Transactional database on the Lakehouse" },
        tagline: {
            fr: "Un projet Lakebase sur Databricks : PostgreSQL 17 serverless pour les applications et les agents IA, avec des données lisibles directement par le Lakehouse.",
            en: "A Lakebase project on Databricks: serverless PostgreSQL 17 for applications and AI agents, with data the Lakehouse can read directly."
        },
        problem: {
            fr: "Une base transactionnelle (OLTP) et un lakehouse analytique (OLAP) vivent d'habitude séparés : il faut des pipelines ETL et des copies pour relier les deux, et chaque environnement de test duplique toute la base.",
            en: "A transactional database (OLTP) and an analytical lakehouse (OLAP) usually live apart: ETL pipelines and copies are needed to connect them, and every test environment duplicates the whole database."
        },
        built: {
            fr: [
                "Création d'un projet Lakebase sur AWS (us-east-2) avec PostgreSQL 17, rétention d'historique de 7 jours et télémétrie Postgres activée.",
                "Deux branches, production et développement, chacune avec son compute primaire de 1 CU : la branche de développement est créée en copy-on-write, sans dupliquer les données.",
                "Suivi des branches et des computes dans la console : CU allouées, RAM, état actif ou inactif.",
                "Étude de l'architecture : compute Postgres sans état, WAL répliqué par les Safekeepers (quorum Paxos), pages reconstruites par les Pageservers, stockage objet S3 ou Azure Blob.",
                "Lien avec le Lakehouse : données exposées en Parquet / Delta sous Unity Catalog, read replicas pour les lectures lourdes, Lakehouse Sync vers les applications.",
                "Deux schémas d'architecture qui expliquent le flux des données de bout en bout."
            ],
            en: [
                "Created a Lakebase project on AWS (us-east-2) with PostgreSQL 17, 7-day history retention and Postgres telemetry enabled.",
                "Two branches, production and development, each with a 1 CU primary compute: the development branch is copy-on-write, with no data duplication.",
                "Monitored branches and computes in the console: allocated CU, RAM, active or idle state.",
                "Studied the architecture: stateless Postgres compute, WAL replicated by Safekeepers (Paxos quorum), pages rebuilt by Pageservers, S3 or Azure Blob object storage.",
                "Connection to the Lakehouse: data exposed as Parquet / Delta under Unity Catalog, read replicas for heavy reads, Lakehouse Sync back to applications.",
                "Two architecture diagrams explaining the end-to-end data flow."
            ]
        },
        metrics: [
            { value: "17", label: { fr: "version de PostgreSQL", en: "PostgreSQL version" } },
            { value: "2", label: { fr: "branches copy-on-write", en: "copy-on-write branches" } },
            { value: "7 j", label: { fr: "d'historique", en: "history retention" } },
            { value: "1 CU", label: { fr: "par compute", en: "per compute" } }
        ],
        stack: ["Databricks", "PostgreSQL", "AWS", "Delta Lake", "Unity Catalog", "Parquet", "Spark"],
        images: [
            { file: "01-architecture.webp", caption: { fr: "Architecture Lakebase et flux de données", en: "Lakebase architecture and data flow" } },
            { file: "02-flux-global.webp", caption: { fr: "Écriture, lecture et stockage : compute sans état, Safekeepers, Pageservers", en: "Writes, reads and storage: stateless compute, Safekeepers, Pageservers" } },
            { file: "03-console.webp", caption: { fr: "Console du projet : branches, computes et réglages", en: "Project console: branches, computes and settings" } }
        ]
    },
    {
        id: "walmart-streaming-flow",
        group: "data",
        featured: true,
        title: "Walmart Streaming Flow",
        source: "github",
        repo: "Walmart_streaming_Flow",
        categories: ["data"],
        updated: "2026-12-24",
        kind: { fr: "Plateforme data retail", en: "Retail data platform" },
        tagline: {
            fr: "Les ventes de 25 supercentres simulés, écrites en continu dans PostgreSQL, puis copiées et contrôlées chaque heure jusqu'à un schéma en étoile Gold prêt pour l'analyse.",
            en: "Sales from 25 simulated supercentres, written continuously to PostgreSQL, then copied and checked every hour up to a Gold star schema ready for analysis."
        },
        problem: {
            fr: "Une vente change après avoir été créée : payée, annulée, retournée. Il fallait l'amener de la caisse jusqu'à l'analyse sans la perdre, la dupliquer ni la déformer, même quand une tâche est interrompue.",
            en: "A sale changes after it is created: paid, cancelled, returned. It had to travel from the till to the analysis without being lost, duplicated or distorted, even when a task is interrupted."
        },
        built: {
            fr: [
                "Order Pulse : un générateur Flask qui écrit une commande toutes les 10 secondes par défaut, avec des horaires locaux, des paniers de 1 à 7 lignes et une seule transaction par commande.",
                "Capture des changements : un trigger PostgreSQL numérote chaque modification, puis Airflow lit les nouveautés et les fusionne dans Bronze par un MERGE qui peut être rejoué sans doublon.",
                "Bronze → Silver → Gold sur Databricks et Delta Lake : modèles incrémentaux dbt, historique SCD2 et schéma en étoile de 7 dimensions.",
                "Un DAG Airflow 3 de 10 tâches en série, chaque heure : 2 relances par tâche, 20 minutes au plus chacune, environ 11 minutes en tout. Un test Silver en échec arrête tout avant Gold.",
                "Supervision optionnelle : Prometheus, Loki, 4 tableaux de bord Grafana et 11 règles d'alerte."
            ],
            en: [
                "Order Pulse: a Flask generator that writes one order every 10 seconds by default, with local opening hours, baskets of 1 to 7 lines and a single transaction per order.",
                "Change capture: a PostgreSQL trigger numbers every change, then Airflow reads what is new and merges it into Bronze with a MERGE that can be replayed without duplicates.",
                "Bronze → Silver → Gold on Databricks and Delta Lake: incremental dbt models, SCD2 history and a star schema with 7 dimensions.",
                "An Airflow 3 DAG of 10 serial tasks, every hour: 2 retries per task, 20 minutes at most each, about 11 minutes overall. A failing Silver test stops everything before Gold.",
                "Optional monitoring: Prometheus, Loki, 4 Grafana dashboards and 11 alert rules."
            ]
        },
        metrics: [
            { value: "151", label: { fr: "tests dbt", en: "dbt tests" } },
            { value: "1 h", label: { fr: "cycle analytique", en: "analytics cycle" } },
            { value: "11", label: { fr: "règles d'alerte", en: "alert rules" } },
            { value: "25", label: { fr: "magasins simulés", en: "simulated stores" } }
        ],
        stack: ["PostgreSQL", "Python", "Flask", "Airflow 3", "Celery", "Redis", "Databricks", "Delta Lake", "dbt", "Power BI", "Prometheus", "Grafana", "Loki", "Docker", "uv"],
        images: [
            { file: "01-vue-ensemble.webp", caption: { fr: "Vue d'ensemble des technologies", en: "Technology overview" } },
            { file: "07-pipeline.webp", caption: { fr: "Des ventes en continu, puis un lot chaque heure jusqu'à Gold", en: "Continuous sales, then one batch every hour up to Gold" } },
            { file: "03-order-pulse.webp", caption: { fr: "Order Pulse : générer des commandes et inscrire des clients dans PostgreSQL", en: "Order Pulse: generating orders and signing up customers in PostgreSQL" } },
            { file: "02-architecture-complete.webp", caption: { fr: "Architecture complète", en: "Full architecture" } },
            { file: "04-dag-airflow.webp", caption: { fr: "DAG Airflow : 10 tâches, chacune attend le succès de la précédente", en: "Airflow DAG: 10 tasks, each waiting for the previous one to succeed" } },
            { file: "05-lignage-dbt.webp", caption: { fr: "Lignage dbt, de Bronze au schéma en étoile", en: "dbt lineage, from Bronze to the star schema" } },
            { file: "06-schema-etoile.webp", caption: { fr: "Schéma en étoile Gold : un fait par ligne de commande, 7 dimensions", en: "Gold star schema: one fact per order line, 7 dimensions" } }
        ]
    },
    {
        id: "lotguard",
        group: "data",
        featured: true,
        title: "LotGuard",
        source: "github",
        repo: "lotguard",
        categories: ["data"],
        isNew: true,
        updated: "2026-12-24",
        kind: { fr: "Contrats de données et qualité", en: "Data contracts and quality" },
        tagline: {
            fr: "Un contrat YAML décide si un lot de commandes peut entrer dans l'entrepôt : LotGuard contrôle le CSV, écrit un rapport JSON et renvoie un code de sortie qui charge ou bloque.",
            en: "A YAML contract decides whether a batch of orders may enter the warehouse: LotGuard checks the CSV, writes a JSON report and returns an exit code that loads or blocks."
        },
        problem: {
            fr: "Un doublon, un montant mal formé ou un client inconnu fausse le chiffre d'affaires dès le chargement. Et quand les limites sont écrites dans le code, un responsable data ne peut ni les relire ni les durcir seul.",
            en: "A duplicate, a malformed amount or an unknown customer distorts revenue as soon as it is loaded. And when limits live in the code, a data owner can neither review nor tighten them alone."
        },
        built: {
            fr: [
                "Cinq types de règles écrites en YAML : champ obligatoire, valeur unique, liste autorisée, intervalle et clé présente dans un référentiel.",
                "Validation du contrat avant toute lecture des données, avec JSON Schema puis des contrôles Python : clé YAML en double, champ inconnu, mauvais type ou bornes inversées sont refusés.",
                "Trois codes de sortie exploitables en CI : 0 pour charger, 1 pour bloquer, 2 quand l'entrée est inutilisable et qu'on ne peut rien conclure.",
                "Un rapport JSON qui donne la position des lignes fautives par règle, sans jamais recopier les commandes.",
                "Référentiel lu uniquement à côté du lot : un lien symbolique qui sort du dossier est refusé.",
                "66 tests rapides et une recette figée de 26 cas, relancés par GitHub Actions à chaque envoi."
            ],
            en: [
                "Five kinds of rule written in YAML: required field, unique value, allowed list, range and key present in a reference file.",
                "The contract is validated before any data is read, with JSON Schema then Python checks: a duplicate YAML key, an unknown field, a wrong type or reversed bounds are refused.",
                "Three exit codes a CI can use: 0 to load, 1 to block, 2 when the input is unusable and nothing can be concluded.",
                "A JSON report that gives the position of faulty rows for each rule, without ever copying the orders.",
                "Reference file read only next to the batch: a symbolic link that leaves the folder is refused.",
                "66 quick tests and a frozen acceptance suite of 26 cases, run by GitHub Actions on every push."
            ]
        },
        metrics: [
            { value: "5", label: { fr: "types de règles", en: "kinds of rule" } },
            { value: "3", label: { fr: "codes de sortie pour la CI", en: "exit codes for CI" } },
            { value: "92", label: { fr: "cas de test", en: "test cases" } }
        ],
        stack: ["Python", "YAML", "JSON Schema", "uv", "pytest", "Ruff", "GitHub Actions"],
        images: [
            { file: "01-architecture.webp", caption: { fr: "Du contrat YAML à la décision : charger, bloquer ou corriger l'entrée", en: "From the YAML contract to the decision: load, block or fix the input" } },
            { file: "05-contrat.webp", caption: { fr: "Six règles appliquées à trois lots, et l'effet d'un seul mot changé dans le YAML", en: "Six rules applied to three batches, and the effect of changing one word in the YAML" } },
            { file: "06-rapport.webp", caption: { fr: "Lire le rapport : huit violations, quatre commandes touchées", en: "Reading the report: eight violations, four orders affected" } },
            { file: "02-schema.webp", caption: { fr: "Lire le contrat et refuser un mauvais type avant de toucher aux données", en: "Reading the contract and refusing a wrong type before touching the data" } },
            { file: "03-montants.webp", caption: { fr: "Montants : le format d'abord, les bornes ensuite", en: "Amounts: format first, bounds second" } },
            { file: "04-clients.webp", caption: { fr: "Clients : chaque clé du lot doit exister dans le référentiel", en: "Customers: every key in the batch must exist in the reference file" } },
            { file: "07-tests.webp", caption: { fr: "Tests rapides et recette figée, un seul feu vert", en: "Quick tests and frozen acceptance suite, one green light" } },
            { file: "08-ci.webp", caption: { fr: "Les mêmes contrôles sur GitHub à chaque proposition", en: "The same checks on GitHub for every proposal" } }
        ]
    },
    {
        id: "multimarket",
        group: "data",
        featured: true,
        title: "MultiMarket",
        source: "github",
        repo: "MultiSource_NoSQL",
        categories: ["data"],
        isNew: true,
        updated: "2026-12-28",
        kind: { fr: "Entrepôt NoSQL multicanal", en: "Multichannel NoSQL warehouse" },
        tagline: {
            fr: "Le site web, l'application mobile et la boutique déposent leurs commandes en JSON : un collecteur Python les valide, MongoDB les stocke et quatre agrégations alimentent Power BI.",
            en: "The website, the mobile app and the shop drop their orders as JSON: a Python collector validates them, MongoDB stores them and four aggregations feed Power BI."
        },
        problem: {
            fr: "Trois canaux de vente produisent des commandes en continu, avec des formats qui diffèrent : une livraison pour le web et le mobile, aucune pour la boutique. Un fichier corrompu, un doublon ou une panne de la base ne doit ni fausser le chiffre d'affaires ni faire perdre une vente.",
            en: "Three sales channels produce orders continuously, in formats that differ: a delivery address for web and mobile, none for the shop. A corrupt file, a duplicate or a database outage must neither distort revenue nor lose a sale."
        },
        built: {
            fr: [
                "Trois simulateurs Python, un par canal, qui déposent une commande toutes les 2 à 5 secondes, ou un lot reproductible de 1 500 commandes pour l'année 2025.",
                "Un collecteur qui passe toutes les 2 secondes, vérifie chaque commande, convertit les dates en BSON et les prix en Decimal128, puis archive le fichier.",
                "Un index unique sur order_id : un doublon identique est archivé, un identifiant réutilisé avec un autre contenu part en rejet avec son motif.",
                "Quatre vues MongoDB : chiffre d'affaires par mois et par canal, 10 produits les plus vendus, taux d'annulation et panier moyen.",
                "Un rapport Power BI sur un modèle en étoile de deux faits et trois dimensions, et un tableau de bord HTML qui s'ouvre sans connexion.",
                "Cinq tests sur des bases temporaires et un script qui recalcule tous les indicateurs à partir des fichiers archivés."
            ],
            en: [
                "Three Python simulators, one per channel, that drop an order every 2 to 5 seconds, or a reproducible batch of 1,500 orders for the year 2025.",
                "A collector that runs every 2 seconds, checks each order, converts dates to BSON and prices to Decimal128, then archives the file.",
                "A unique index on order_id: an identical duplicate is archived, an identifier reused with different content is rejected along with the reason.",
                "Four MongoDB views: revenue by month and channel, top 10 products, cancellation rate and average basket.",
                "A Power BI report on a star schema with two facts and three dimensions, and an HTML dashboard that opens offline.",
                "Five tests on temporary databases and a script that recomputes every indicator from the archived files."
            ]
        },
        metrics: [
            { value: { fr: "1 500", en: "1,500" }, label: { fr: "commandes simulées", en: "simulated orders" } },
            { value: "3", label: { fr: "canaux de vente", en: "sales channels" } },
            { value: "4", label: { fr: "agrégations MongoDB", en: "MongoDB aggregations" } }
        ],
        stack: ["Python", "MongoDB", "PyMongo", "JSON", "Power BI", "DAX", "HTML", "JavaScript"],
        images: [
            { file: "01-power-bi.webp", caption: { fr: "Rapport Power BI : chiffre d'affaires, annulations, panier moyen et 10 produits les plus vendus", en: "Power BI report: revenue, cancellations, average basket and top 10 products" } },
            { file: "02-tableau-html.webp", caption: { fr: "Le même suivi dans un tableau de bord HTML, filtrable et utilisable sans connexion", en: "The same figures in an HTML dashboard with filters, usable offline" } },
            { file: "03-architecture.webp", caption: { fr: "Du fichier de commande au tableau de bord", en: "From the order file to the dashboard" } },
            { file: "04-collecte.webp", caption: { fr: "Archiver, rejeter ou réessayer : le sort de chaque fichier JSON", en: "Archive, reject or retry: what happens to each JSON file" } },
            { file: "05-agregations.webp", caption: { fr: "Une commande de 554 MAD, lue par les quatre vues MongoDB", en: "A 554 MAD order, read by the four MongoDB views" } },
            { file: "06-modele-power-bi.webp", caption: { fr: "Modèle Power BI : deux tables de faits, trois dimensions et cinq relations", en: "Power BI model: two fact tables, three dimensions and five relationships" } }
        ]
    },
    {
        id: "cryptopulse",
        group: "data",
        featured: true,
        title: "CryptoPulse ETL",
        source: "github",
        repo: "Streaming-CryptoPulse-ETL",
        categories: ["data"],
        isNew: true,
        updated: "2026-09-05",
        kind: { fr: "Pipeline temps réel", en: "Real-time pipeline" },
        tagline: {
            fr: "Le flux WebSocket de Binance réduit en bougies OHLCV à la minute, avec détection d'événements de marché et restitution Power BI.",
            en: "Binance's WebSocket stream reduced to one-minute OHLCV candles, with market-event detection and Power BI reporting."
        },
        problem: {
            fr: "Un flux de transactions crypto arrive à haute fréquence. Tout stocker coûte cher et ne sert pas l'analyse ; il fallait garder l'utile, contrôler la qualité et signaler les mouvements anormaux.",
            en: "Crypto trades arrive at high frequency. Storing everything is costly and does not help analysis; the goal was to keep what matters, check quality and flag unusual moves."
        },
        built: {
            fr: [
                "Ingestion asynchrone du WebSocket public Binance, filtrée sur une liste de symboles autorisés.",
                "Validation de chaque message (présence, type, positivité, date) avec comptage des rejets.",
                "Agrégation par symbole et par minute UTC : prix moyen, OHLC, volume, nombre de trades, variation.",
                "Idempotence garantie par une contrainte unique instrument × minute.",
                "Stockage hybride : faits et dimensions dans MySQL, événements et journaux dans MongoDB.",
                "Détection de price_spike, price_drop, volume anormal et high_volatility ; santé exposée par FastAPI."
            ],
            en: [
                "Async ingestion of Binance's public WebSocket, filtered to an allow-list of symbols.",
                "Validation of every message (presence, type, positivity, date) with rejected-message counts.",
                "Aggregation per symbol and UTC minute: average price, OHLC, volume, trade count, change.",
                "Idempotency enforced by a unique instrument × minute constraint.",
                "Hybrid storage: facts and dimensions in MySQL, events and logs in MongoDB.",
                "Detection of price_spike, price_drop, abnormal volume and high_volatility; health exposed through FastAPI."
            ]
        },
        metrics: [
            { value: "1 min", label: { fr: "granularité OHLCV", en: "OHLCV granularity" } },
            { value: "4", label: { fr: "types d'événements", en: "event types" } },
            { value: "2", label: { fr: "bases (SQL + NoSQL)", en: "stores (SQL + NoSQL)" } }
        ],
        stack: ["Python", "asyncio", "WebSocket", "MySQL", "MongoDB", "FastAPI", "Power BI"],
        images: [
            { file: "01-overall.webp", caption: { fr: "Architecture globale", en: "Overall architecture" } },
            { file: "02-pepline.webp", caption: { fr: "Vue du pipeline", en: "Pipeline view" } }
        ]
    },
    {
        id: "fraud-telecom",
        group: "ai",
        featured: true,
        title: "TelecomGuard",
        source: "github",
        demo: "https://amine-labscraft.github.io/telecom-fraud-detection/",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7439470912594313216/",
        repo: "telecom-fraud-detection",
        categories: ["ai", "data"],
        updated: "2026-12-24",
        kind: { fr: "Détection de fraude télécom en temps réel", en: "Real-time telecom fraud detection" },
        tagline: {
            fr: "Repère six types de fraude dans les appels, les SMS et le mobile money d'un opérateur marocain simulé. Des arbres boostés et un ensemble d'anomalies classent chaque événement (normal, à vérifier, fraude), et un réseau de neurones sur graphe évalue les comptes liés.",
            en: "Spots six types of fraud in the calls, SMS and mobile money of a simulated Moroccan operator. Boosted trees and an anomaly ensemble label each event (normal, to review, fraud), and a graph neural network rates linked accounts."
        },
        problem: {
            fr: "Un vrai client peut voyager, appeler l'étranger ou travailler la nuit sans rien faire de mal. Il fallait reconnaître les fraudes déjà connues, repérer les comportements inédits et donner à l'analyste une raison lisible pour chaque alerte.",
            en: "A real customer can travel, call abroad or work at night without doing anything wrong. The system had to recognise known frauds, spot new behaviour and give the analyst a readable reason for each alert."
        },
        built: {
            fr: [
                "Un simulateur de 13 semaines : 100 000 appels, SMS et sessions, 50 000 transactions, six fraudes et des clients honnêtes difficiles à distinguer (voyageurs, travailleurs de nuit, entreprises qui envoient des SMS en nombre).",
                "25 variables calculées sur les 24 dernières heures du compte (18 pour les appels, 7 pour l'argent), avec le même code à l'entraînement et en direct. Un test le vérifie.",
                "Un classifieur d'arbres boostés décide FRAUD. Un ensemble d'anomalies (Isolation Forest, One-Class SVM, autoencodeur PyTorch) peut ajouter SUSPICIOUS pour un comportement jamais vu.",
                "GraphSAGE, un réseau de neurones sur graphe (GNN) écrit en PyTorch, note chaque semaine le risque de chaque compte à partir de ses liens. Ce score informe l'analyste sans changer la décision.",
                "Un service FastAPI avec tableau de bord, un worker Kafka qui publie les alertes, des métriques Prometheus et un suivi de la dérive des données.",
                "Une CI GitHub Actions qui teste sur un vrai Kafka, démarre toute la pile Docker et suit un événement jusqu'à l'alerte."
            ],
            en: [
                "A 13-week simulator: 100,000 calls, SMS and data sessions, 50,000 transactions, six frauds and honest customers who are hard to tell apart (travellers, night workers, companies sending bulk SMS).",
                "25 features computed over the account's last 24 hours (18 for calls, 7 for money), with the same code in training and live. A test checks it.",
                "A boosted-tree classifier decides FRAUD. An anomaly ensemble (Isolation Forest, One-Class SVM, PyTorch autoencoder) can add SUSPICIOUS for behaviour never seen before.",
                "GraphSAGE, a graph neural network (GNN) written in PyTorch, rates each account's risk every week from its links. That score informs the analyst without changing the decision.",
                "A FastAPI service with a dashboard, a Kafka worker that publishes alerts, Prometheus metrics and data-drift monitoring.",
                "A GitHub Actions pipeline that tests against a real Kafka, starts the whole Docker stack and follows one event through to its alert."
            ]
        },
        metrics: [
            { value: { fr: "83 %", en: "83%" }, label: { fr: "de précision sur les alertes FRAUD (appels et SMS)", en: "precision on FRAUD alerts (calls and SMS)" } },
            { value: { fr: "0,969", en: "0.969" }, label: { fr: "ROC-AUC sur les appels et SMS", en: "ROC-AUC on calls and SMS" } },
            { value: { fr: "7,4 ms", en: "7.4 ms" }, label: { fr: "par événement en médiane", en: "per event, median" } },
            { value: "6", label: { fr: "types de fraude", en: "fraud types" } }
        ],
        stack: ["Python", "scikit-learn", "PyTorch", "GraphSAGE", "pandas", "Kafka", "FastAPI", "Pydantic", "Prometheus", "Docker", "GitHub Actions", "pytest"],
        images: [
            { file: "01-tableau-de-bord.webp", caption: { fr: "Tableau de bord : rejouer un scénario ou analyser un événement, avec le score et les signaux", en: "Dashboard: replay a scenario or analyse an event, with its score and signals" } },
            { file: "06-voyageur-ou-fraude.webp", caption: { fr: "Un voyageur n'est pas un fraudeur : son score retombe, celui de la campagne de SMS franchit le seuil", en: "A traveller is not a fraudster: their score drops back, while the SMS campaign crosses the threshold" } },
            { file: "02-attaques-detectees.webp", caption: { fr: "Attaques détectées au moins une fois, par type de fraude", en: "Attacks caught at least once, by fraud type" } },
            { file: "03-precision-rappel.webp", caption: { fr: "Courbes précision-rappel sur les semaines de test", en: "Precision-recall curves on the test weeks" } },
            { file: "04-apport-du-graphe.webp", caption: { fr: "Apport du graphe : la précision moyenne passe de 0,81 à 0,91 avec les liens entre comptes", en: "What the graph adds: average precision goes from 0.81 to 0.91 with the links between accounts" } },
            { file: "05-fraudes-inconnues.webp", caption: { fr: "Fraude absente de l'historique : ce que rattrape l'ensemble d'anomalies", en: "Fraud missing from the history: what the anomaly ensemble still catches" } }
        ]
    },
    {
        id: "powerbi-mcp",
        group: "ai",
        title: "Power BI × Claude (MCP)",
        source: "cloud",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7458869781408968706/",
        categories: ["ai", "data"],
        updated: "2026-05-09",
        kind: { fr: "Agent analyste BI", en: "BI analyst agent" },
        tagline: {
            fr: "Un serveur MCP qui laisse Claude travailler directement dans Power BI : il lit la structure des données, propose des KPI et écrit les mesures DAX.",
            en: "An MCP server that lets Claude work directly in Power BI: it reads the data structure, suggests KPIs and writes DAX measures."
        },
        problem: {
            fr: "Un tableau de bord dit ce qui s'est passé, rarement pourquoi ni quoi faire. Il fallait que l'IA puisse explorer le modèle Power BI elle-même pour passer du descriptif à l'explicatif.",
            en: "A dashboard says what happened, rarely why or what to do. The AI had to be able to explore the Power BI model itself to move from descriptive to explanatory analysis."
        },
        built: {
            fr: [
                "Serveur MCP en Node.js (SDK Model Context Protocol, schémas Zod) déclaré dans .mcp.json et relié à Power BI Desktop.",
                "Les capacités de Power BI exposées comme des outils que Claude peut appeler.",
                "Claude lit la structure du modèle, propose de nouveaux KPI et génère les mesures DAX.",
                "Tableau de bord « Suivi des ventes » : 2,398 M€ de chiffre d'affaires, 500 commandes, 3 109 articles vendus, filtres par région, statut et période.",
                "Page d'analyse des annulations : taux par région et par mois, répartition par catégorie et par produit au fil des trimestres."
            ],
            en: [
                "Node.js MCP server (Model Context Protocol SDK, Zod schemas) declared in .mcp.json and connected to Power BI Desktop.",
                "Power BI capabilities exposed as tools Claude can call.",
                "Claude reads the model structure, suggests new KPIs and generates DAX measures.",
                "\"Sales tracking\" dashboard: €2.398M revenue, 500 orders, 3,109 items sold, filters by region, status and period.",
                "Cancellation analysis page: rates by region and month, breakdown by category and by product across quarters."
            ]
        },
        metrics: [
            { value: { fr: "2,398 M€", en: "€2.398M" }, label: { fr: "de chiffre d'affaires analysé", en: "revenue analysed" } },
            { value: "500", label: { fr: "commandes", en: "orders" } },
            { value: "2", label: { fr: "pages de rapport", en: "report pages" } }
        ],
        stack: ["Power BI", "Claude", "MCP", "DAX", "Node.js", "Zod"],
        images: [
            { file: "01-suivi-ventes.webp", caption: { fr: "Suivi des ventes : KPI, évolution mensuelle, CA par région et par catégorie", en: "Sales tracking: KPIs, monthly trend, revenue by region and category" } },
            { file: "02-annulations.webp", caption: { fr: "Commandes annulées : taux par région, catégories et évolution par produit", en: "Cancelled orders: rate by region, categories and trend by product" } },
            { file: "03-serveur-mcp.webp", caption: { fr: "Le serveur MCP : configuration .mcp.json et server.js", en: "The MCP server: .mcp.json configuration and server.js" } }
        ]
    },
    {
        id: "brainscan",
        group: "ai",
        featured: true,
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7475988557107634176/",
        title: "BrainScan AI",
        source: "github",
        repo: "CNN_DETECTION_BRAIN_TUMOR_MRI",
        categories: ["ai"],
        pinned: true,
        updated: "2026-08-28",
        kind: { fr: "Vision par ordinateur", en: "Computer vision" },
        tagline: {
            fr: "Classification de tumeurs cérébrales sur IRM, de l'entraînement à une prédiction expliquée et servie par API.",
            en: "Brain tumour classification on MRI, from training to an explained prediction served by an API."
        },
        problem: {
            fr: "Un modèle précis ne suffit pas en contexte médical : il faut pouvoir montrer où il regarde, le servir de façon fiable et le tester.",
            en: "An accurate model is not enough in a medical setting: you need to show where it looks, serve it reliably and test it."
        },
        built: {
            fr: [
                "ResNet50 pré-entraîné en deux phases : tête seule (lr 1e-3), puis dégel des 30 dernières couches (lr 1e-4), avec poids de classes.",
                "Grad-CAM pour afficher les zones qui ont guidé la décision.",
                "API FastAPI avec clé optionnelle, rate limiting et CORS configurables par .env.",
                "Interface web, alternative Streamlit et 22 analyses statistiques du dataset.",
                "Image Docker multi-stage, utilisateur non-root, 17 tests et CI GitHub Actions."
            ],
            en: [
                "Pre-trained ResNet50 in two phases: head only (lr 1e-3), then the last 30 layers unfrozen (lr 1e-4), with class weights.",
                "Grad-CAM to show the regions behind each decision.",
                "FastAPI API with optional key, rate limiting and CORS configured through .env.",
                "Web interface, a Streamlit alternative and 22 dataset analyses.",
                "Multi-stage Docker image, non-root user, 17 tests and GitHub Actions CI."
            ]
        },
        metrics: [
            { value: { fr: "98,96 %", en: "98.96%" }, label: { fr: "accuracy en test (1 043 / 1 054)", en: "test accuracy (1,043 / 1,054)" } },
            { value: "~10 ms", label: { fr: "par image sur GPU (~36 ms sur CPU)", en: "per image on GPU (~36 ms on CPU)" } },
            { value: { fr: "24,6 M", en: "24.6M" }, label: { fr: "paramètres (ResNet50)", en: "parameters (ResNet50)" } },
            { value: "17/17", label: { fr: "tests réussis", en: "tests passing" } }
        ],
        stack: ["Python", "PyTorch", "ResNet50", "Grad-CAM", "Albumentations", "FastAPI", "Streamlit", "Chart.js", "Docker", "Nginx", "pytest", "GitHub Actions"],
        images: [
            { file: "03-upload.webp", caption: { fr: "Interface : dépôt d'une IRM, détection automatique d'une image de type IRM", en: "Interface: MRI upload with automatic MRI-like image check" } },
            { file: "04-diagnostic.webp", caption: { fr: "Résultat : classe prédite, niveau de confiance et probabilités par classe", en: "Result: predicted class, confidence level and per-class probabilities" } },
            { file: "05-gradcam.webp", caption: { fr: "Grad-CAM : la zone qui a guidé la décision (gliome)", en: "Grad-CAM: the region behind the decision (glioma)" } },
            { file: "06-gradcam-pituitary.webp", caption: { fr: "Grad-CAM sur une tumeur hypophysaire", en: "Grad-CAM on a pituitary tumour" } },
            { file: "07-comparaison.webp", caption: { fr: "Mode comparaison : deux IRM analysées côte à côte", en: "Compare mode: two MRIs analysed side by side" } },
            { file: "08-courbes.webp", caption: { fr: "Courbes de perte et d'accuracy : phase gelée puis fine-tuning", en: "Loss and accuracy curves: frozen stage then fine-tuning" } },
            { file: "09-matrice-confusion.webp", caption: { fr: "Matrices de confusion : effectifs et rappel par classe", en: "Confusion matrices: counts and per-class recall" } },
            { file: "10-modele.webp", caption: { fr: "Le modèle : architecture, stratégie et performances", en: "The model: architecture, strategy and performance" } },
            { file: "11-checkpoint.webp", caption: { fr: "Caractéristiques du checkpoint entraîné", en: "Trained checkpoint characteristics" } },
            { file: "12-stack.webp", caption: { fr: "Stack technique complète", en: "Full technical stack" } },
            { file: "01-flux.webp", caption: { fr: "Flux de l'application", en: "Application flow" } },
            { file: "02-flux2.webp", caption: { fr: "Chaîne d'inférence", en: "Inference chain" } }
        ]
    },
    {
        id: "ai-data-agent",
        group: "ai",
        featured: true,
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7514313820283064321/",
        title: "AI Data Agent",
        source: "github",
        repo: "AI-Data-Agent",
        categories: ["ai", "data"],
        updated: "2026-08-30",
        kind: { fr: "Système multi-agents", en: "Multi-agent system" },
        tagline: {
            fr: "On pose une question en français ; un routeur LangGraph l'envoie à un agent SQL ou ETL qui l'exécute sans risque pour la base.",
            en: "Ask a question in plain language; a LangGraph router sends it to a SQL or ETL agent that runs it without putting the database at risk."
        },
        problem: {
            fr: "Les équipes métier ne parlent pas SQL, et les analystes réécrivent sans cesse les mêmes extractions. Laisser un LLM toucher la base demande des garde-fous stricts.",
            en: "Business teams don't speak SQL, and analysts keep rewriting the same extractions. Letting an LLM touch the database calls for strict guardrails."
        },
        built: {
            fr: [
                "Routeur LangGraph qui classe chaque demande en sql ou etl.",
                "Agent SQL : lit le schéma PostgreSQL réel, génère la requête, bloque toute commande destructive.",
                "Agent ETL : extrait, transforme avec pandas et exporte en CSV, JSON ou Parquet.",
                "États et sorties validés par Pydantic ; choix du modèle (OpenAI ou Claude) selon la complexité."
            ],
            en: [
                "LangGraph router that classifies every request as sql or etl.",
                "SQL agent: reads the real PostgreSQL schema, writes the query, blocks any destructive command.",
                "ETL agent: extracts, transforms with pandas and exports to CSV, JSON or Parquet.",
                "States and outputs validated with Pydantic; model choice (OpenAI or Claude) based on task complexity."
            ]
        },
        metrics: [
            { value: "2", label: { fr: "agents spécialisés", en: "specialist agents" } },
            { value: "3", label: { fr: "formats d'export", en: "export formats" } },
            { value: "0", label: { fr: "écriture SQL autorisée", en: "SQL writes allowed" } }
        ],
        stack: ["Python", "LangGraph", "LangChain", "PostgreSQL", "pandas", "Pydantic", "OpenAI", "Claude"],
        images: [
            { file: "01-overview.webp", caption: { fr: "Vue d'ensemble", en: "Overview" } },
            { file: "02-designer.webp", caption: { fr: "Architecture des agents", en: "Agent architecture" } },
            { file: "03-pepline.webp", caption: { fr: "Pipeline", en: "Pipeline" } },
            { file: "04-sql-agent.webp", caption: { fr: "Agent SQL", en: "SQL agent" } },
            { file: "05-etl-agent.webp", caption: { fr: "Agent ETL", en: "ETL agent" } }
        ]
    },
    {
        id: "mcp-rag-server",
        group: "ai",
        featured: true,
        title: "MCP RAG Server",
        source: "github",
        repo: "MCP-RAG-Server",
        categories: ["ai"],
        pinned: true,
        updated: "2026-08-21",
        kind: { fr: "GenAI local", en: "Local GenAI" },
        tagline: {
            fr: "Un serveur MCP qui laisse Claude Desktop interroger une base SQLite et des documents internes, sans cloud ni clé API.",
            en: "An MCP server that lets Claude Desktop query a SQLite database and internal documents, with no cloud and no API key."
        },
        problem: {
            fr: "Rendre les connaissances internes consultables par un assistant IA, sans que les données quittent la machine et sans risque d'écriture.",
            en: "Make internal knowledge searchable by an AI assistant, without data leaving the machine and without any write risk."
        },
        built: {
            fr: [
                "Outil db_query : SQL en lecture seule, INSERT / UPDATE / DELETE / DROP bloqués.",
                "Outil rag_search : recherche sémantique FAISS avec embeddings all-MiniLM-L6-v2 en local.",
                "Outil rag_get : renvoie le passage exact (doc_id, chunk_id) pour citer la source.",
                "Configuration validée par Pydantic et accès SQLite asynchrone."
            ],
            en: [
                "db_query tool: read-only SQL, INSERT / UPDATE / DELETE / DROP blocked.",
                "rag_search tool: FAISS semantic search with local all-MiniLM-L6-v2 embeddings.",
                "rag_get tool: returns the exact passage (doc_id, chunk_id) to cite the source.",
                "Pydantic-validated configuration and async SQLite access."
            ]
        },
        metrics: [
            { value: "3", label: { fr: "outils MCP", en: "MCP tools" } },
            { value: { fr: "100 %", en: "100%" }, label: { fr: "local", en: "local" } }
        ],
        stack: ["Python", "MCP", "FAISS", "sentence-transformers", "SQLite", "aiosqlite", "Pydantic"],
        images: []
    },
    {
        id: "pingpong-ai",
        group: "ai",
        title: "Ping-pong Claude ⇄ ChatGPT",
        source: "github",
        repo: "PingPong-GPT-CLAUDE",
        categories: ["ai"],
        isNew: true,
        updated: "2026-12-24",
        kind: { fr: "Orchestration d'agents IA", en: "AI agent orchestration" },
        tagline: {
            fr: "Un orchestrateur Python qui fait collaborer Claude et ChatGPT : l'un écrit les consignes et vérifie, l'autre code, en boucle jusqu'à ce que le travail soit fini.",
            en: "A Python orchestrator that makes Claude and ChatGPT work together: one writes the instructions and checks, the other codes, in a loop until the work is done."
        },
        problem: {
            fr: "Un agent de code seul se croit souvent fini trop tôt. Un second agent qui relit et relance le travail rattrape ces oublis, à condition de ne pas jouer l'intermédiaire à la main.",
            en: "A coding agent working alone often thinks it is done too early. A second agent that reviews and restarts the work catches what was missed, as long as nobody has to relay messages by hand."
        },
        built: {
            fr: [
                "Deux rôles : le chef écrit le prompt et vérifie réellement le travail, l'exécutant modifie les fichiers et rend un rapport. Claude ou ChatGPT peut tenir chaque rôle.",
                "Pilotage des CLI officielles, claude -p et codex exec, avec les abonnements Claude et ChatGPT : aucune clé API.",
                "Réponses du chef lues grâce à des marqueurs (STATUT, PROMPT), avec une demande de reformulation si le format n'est pas respecté.",
                "Reprise après Ctrl+C ou limite d'usage (--resume), arrêt propre par stop.txt et remarques ajoutées en cours de route par note.txt.",
                "Mode safe par défaut : le chef ne modifie aucun fichier et Claude ne lance que les commandes de test autorisées.",
                "Journal complet de chaque run et prompts modifiables dans un dossier prompts/."
            ],
            en: [
                "Two roles: the lead writes the prompt and actually checks the work, the worker edits the files and reports back. Claude or ChatGPT can take either role.",
                "Drives the official CLIs, claude -p and codex exec, with Claude and ChatGPT subscriptions: no API key.",
                "The lead's replies are parsed through markers (STATUS, PROMPT), with a reformat request when the format is not followed.",
                "Resume after Ctrl+C or a usage limit (--resume), clean stop through stop.txt and mid-run remarks through note.txt.",
                "Safe mode by default: the lead never edits files and Claude only runs allowed test commands.",
                "Full log of every run and editable prompts in a prompts/ folder."
            ]
        },
        metrics: [
            { value: "2", label: { fr: "agents, rôles interchangeables", en: "agents, swappable roles" } },
            { value: "0", label: { fr: "clé API", en: "API keys" } },
            { value: "8", label: { fr: "tours maximum par défaut", en: "rounds max by default" } }
        ],
        stack: ["Python", "Claude Code", "Codex CLI", "JSON"],
        images: [
            { file: "01-tour-chef.webp", caption: { fr: "Un vrai run : Claude (chef) inspecte le dossier et écrit le prompt, puis ChatGPT (exécutant) crée les fichiers", en: "A real run: Claude (lead) inspects the folder and writes the prompt, then ChatGPT (worker) creates the files" } },
            { file: "02-verification-done.webp", caption: { fr: "Le chef relit les fichiers, relance les tests lui-même, puis déclare le travail terminé", en: "The lead reads the files, reruns the tests itself, then declares the work done" } }
        ]
    },
    {
        id: "terraform-azure",
        group: "data",
        title: "AWS → Azure en Terraform",
        titleEn: "AWS → Azure with Terraform",
        source: "cloud",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7517294502638772224/",
        categories: ["cloud"],
        isNew: true,
        updated: "2026-10-17",
        kind: { fr: "Infrastructure as Code", en: "Infrastructure as Code" },
        tagline: {
            fr: "Une architecture réseau AWS (sous-réseau privé, NAT, tables de routage) reconstruite sur Azure, entièrement décrite en code.",
            en: "An AWS network design (private subnet, NAT, route tables) rebuilt on Azure, described entirely as code."
        },
        problem: {
            fr: "Refaire ce réseau à la main dans le portail est lent, facile à rater et ne laisse aucune trace. Il fallait une version reproductible, relisible et versionnée.",
            en: "Rebuilding the network by hand in the portal is slow, error-prone and leaves no trace. It needed a reproducible, reviewable, versioned version."
        },
        built: {
            fr: [
                "Un VNet, un sous-réseau privé pour le serveur (sans IP publique) et un sous-réseau public avec sa table de routage.",
                "Une NAT Gateway qui donne au serveur privé un accès sortant à Internet.",
                "Authentification par Microsoft Entra ID, création via Azure Resource Manager (provider azurerm).",
                "State Terraform stocké à distance dans Azure Blob Storage, avec verrou contre les modifications concurrentes.",
                "Cycle init → plan → apply → destroy : on voit ce qui va changer avant d'y toucher."
            ],
            en: [
                "A VNet, a private subnet for the server (no public IP) and a public subnet with its own route table.",
                "A NAT Gateway giving the private server outbound Internet access.",
                "Authentication through Microsoft Entra ID, creation through Azure Resource Manager (azurerm provider).",
                "Terraform state stored remotely in Azure Blob Storage, locked against concurrent changes.",
                "init → plan → apply → destroy cycle: you see what will change before touching anything."
            ]
        },
        metrics: [],
        stack: ["Terraform", "Azure", "azurerm", "VNet", "NAT Gateway", "Entra ID", "Blob Storage"],
        images: [
            { file: "01.webp", caption: { fr: "Terraform et Azure, étape par étape", en: "Terraform and Azure, step by step" } },
            { file: "02.webp", caption: { fr: "Graphe des ressources créées", en: "Graph of created resources" } }
        ]
    },
    {
        id: "synapse-lakehouse",
        group: "data",
        featured: true,
        title: "Lakehouse Azure Synapse",
        titleEn: "Azure Synapse Lakehouse",
        source: "cloud",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7512213595175383040/",
        categories: ["cloud", "data"],
        isNew: true,
        updated: "2026-10-03",
        kind: { fr: "Lakehouse cloud", en: "Cloud lakehouse" },
        tagline: {
            fr: "Un pipeline de type lakehouse dans Azure Synapse : lire les fichiers sur place, les convertir en Parquet, puis les charger dans un pool dédié.",
            en: "A lakehouse-style pipeline in Azure Synapse: read files in place, convert them to Parquet, then load them into a dedicated pool."
        },
        problem: {
            fr: "Interroger des fichiers n'est pas posséder des données. Il fallait séparer stockage et calcul, typer les données et limiter l'accès au strict nécessaire.",
            en: "Querying files is not owning data. Storage and compute had to be separated, data typed, and access limited to the bare minimum."
        },
        built: {
            fr: [
                "Serverless SQL qui lit les fichiers du data lake sans copie (paiement à la donnée traitée).",
                "CETAS pour écrire physiquement de nouveaux fichiers, COPY INTO et PolyBase + CTAS vers un pool dédié MPP.",
                "Passage au Parquet : format colonnaire compressé, schéma stocké dans le fichier, types explicites.",
                "Accès par jeton SAS en lecture seule et moindre privilège ; l'écriture seulement pour l'étape qui écrit.",
                "Zones brute, enrichie et modélisée séparées, chacune avec ses formats, droits et coûts."
            ],
            en: [
                "Serverless SQL reading data lake files in place, with no copy (pay per data processed).",
                "CETAS to physically write new files, COPY INTO and PolyBase + CTAS into a dedicated MPP pool.",
                "Move to Parquet: compressed columnar format, schema stored in the file, explicit types.",
                "Read-only, least-privilege SAS token access; write permission only for the step that writes.",
                "Separate raw, enriched and modelled zones, each with its own formats, rights and costs."
            ]
        },
        metrics: [],
        stack: ["Azure Synapse", "Serverless SQL", "Dedicated SQL pool", "ADLS Gen2", "Parquet", "PolyBase", "T-SQL"],
        images: [
            { file: "01.webp", caption: { fr: "Synapse Studio : tables externes et format Parquet", en: "Synapse Studio: external tables and Parquet format" } },
            { file: "02.webp", caption: { fr: "Pool dédié et pool serverless", en: "Dedicated and serverless pools" } }
        ]
    },
    {
        id: "adf-pipeline",
        group: "data",
        title: "Pipeline Azure Data Factory",
        titleEn: "Azure Data Factory Pipeline",
        source: "cloud",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7510128325294641154/",
        categories: ["cloud", "data"],
        isNew: true,
        updated: "2026-09-28",
        kind: { fr: "Orchestration cloud", en: "Cloud orchestration" },
        tagline: {
            fr: "Un pipeline ADF piloté par les métadonnées qui parcourt les fichiers d'un data lake et les transforme en données prêtes pour le reporting.",
            en: "A metadata-driven ADF pipeline that walks through data lake files and turns them into reporting-ready data."
        },
        problem: {
            fr: "Industrialiser l'ingestion : pas un pipeline par fichier, mais un seul pipeline qui s'adapte à ce qu'il trouve.",
            en: "Industrialise ingestion: not one pipeline per file, but a single pipeline that adapts to what it finds."
        },
        built: {
            fr: [
                "Get Metadata pour lister les fichiers, puis ForEach pour traiter chacun.",
                "Data Flow pour les règles de transformation et d'agrégation.",
                "Routage vers une zone de reporting dans un compte de stockage ADLS.",
                "Suivi des exécutions, gestion des erreurs et planification."
            ],
            en: [
                "Get Metadata to list files, then ForEach to process each one.",
                "Data Flow for transformation and aggregation rules.",
                "Routing to a reporting zone in an ADLS storage account.",
                "Run monitoring, error handling and scheduling."
            ]
        },
        metrics: [],
        stack: ["Azure Data Factory", "Data Flow", "ADLS Gen2", "Metadata-driven"],
        images: [
            { file: "02.webp", caption: { fr: "Le pipeline : Get Metadata, ForEach, Data Flow", en: "The pipeline: Get Metadata, ForEach, Data Flow" } },
            { file: "01.webp", caption: { fr: "Ressources du groupe Azure", en: "Azure resource group" } },
            { file: "03.webp", caption: { fr: "Conteneurs du compte de stockage", en: "Storage account containers" } }
        ]
    },
    {
        id: "ssis-pipelines",
        group: "data",
        title: "SQL Server BI · SSIS & SSAS",
        source: "github",
        repo: "Microsoft_SSIS_Peplines",
        categories: ["data"],
        isNew: true,
        updated: "2026-12-04",
        kind: { fr: "Chaîne décisionnelle SQL Server", en: "End-to-end SQL Server BI" },
        tagline: {
            fr: "Une chaîne décisionnelle complète avec les outils Microsoft : modélisation en étoile, 7 packages SSIS, un entrepôt SQL Server et un cube OLAP SSAS interrogé en MDX.",
            en: "A complete business intelligence chain with Microsoft tools: star schema modelling, 7 SSIS packages, a SQL Server data warehouse and an SSAS OLAP cube queried with MDX."
        },
        problem: {
            fr: "Une entreprise enregistre ses ventes dans une base de gestion. Comment savoir ce qui se vend, où et quand, sans ralentir cette base ni perdre une vente en route ?",
            en: "A company records its sales in an operational database. How can it know what sells, where and when, without slowing that database down or losing a sale along the way?"
        },
        built: {
            fr: [
                "Modélisation : quatre besoins métier traduits en schémas en étoile et en flocon, puis deux bases créées en T-SQL, GestionDB et l'entrepôt DataDW.",
                "Extraits SSIS : 5 packages (extraction, Sort, Conditional Split, Aggregate, Merge Join) vers des fichiers texte et Excel.",
                "Staging : un package copie les 5 tables de GestionDB dans une base intermédiaire, pour ne pas solliciter la base de gestion.",
                "Entrepôt : un package vide DataDW, charge 3 dimensions puis la table de faits ; il se relance sans créer de doublon.",
                "Cube OLAP SSAS « Vente » : 3 dimensions avec leurs hiérarchies et 3 mesures, déployé puis traité sur Analysis Services.",
                "Trois rapports MDX : montant par catégorie, par mois et région, et détail complet des ventes.",
                "Contrôle à chaque étape : le montant total des ventes, recalculé en T-SQL, reste 54 864 de la base source jusqu'au cube (20 lignes de vente)."
            ],
            en: [
                "Modelling: four business needs turned into star and snowflake schemas, then two databases created in T-SQL, GestionDB and the DataDW warehouse.",
                "SSIS extracts: 5 packages (extraction, Sort, Conditional Split, Aggregate, Merge Join) to text files and Excel.",
                "Staging: one package copies the 5 GestionDB tables into an intermediate database, keeping load off the operational one.",
                "Warehouse: one package empties DataDW, loads 3 dimensions and then the fact table; it can be re-run without creating duplicates.",
                "\"Vente\" SSAS OLAP cube: 3 dimensions with their hierarchies and 3 measures, deployed then processed on Analysis Services.",
                "Three MDX reports: amount by category, by month and region, and the full sales detail.",
                "Checks at every step: the total sales amount, recomputed in T-SQL, stays 54,864 from the source database through to the cube (20 sales lines)."
            ]
        },
        metrics: [
            { value: "7", label: { fr: "packages SSIS", en: "SSIS packages" } },
            { value: "3", label: { fr: "dimensions dans le cube OLAP", en: "dimensions in the OLAP cube" } },
            { value: "20/20", label: { fr: "lignes de vente retrouvées", en: "sales lines matched" } },
            { value: "0", label: { fr: "écart entre la source et le cube", en: "gaps between source and cube" } }
        ],
        stack: ["SSIS", "SSAS", "SQL Server", "T-SQL", "MDX", "Visual Studio", "ADO.NET", "Excel"],
        images: [
            { file: "01-chaine-complete.webp", caption: { fr: "La chaîne complète : base de gestion, staging, entrepôt, cube et rapports", en: "The full chain: operational database, staging, warehouse, cube and reports" } },
            { file: "02-schema-etoile.webp", caption: { fr: "L'entrepôt DataDW : un schéma en étoile à 3 dimensions", en: "The DataDW warehouse: a star schema with 3 dimensions" } },
            { file: "03-remplir-entrepot.webp", caption: { fr: "SSIS : vider l'entrepôt, charger les dimensions, puis les ventes", en: "SSIS: empty the warehouse, load the dimensions, then the sales" } },
            { file: "04-cube-vente.webp", caption: { fr: "Le cube OLAP Vente : catégorie, mois et région", en: "The Vente OLAP cube: category, month and region" } },
            { file: "05-ventes-2025.webp", caption: { fr: "Résultat : les ventes 2025 par mois et par catégorie", en: "Result: 2025 sales by month and category" } },
            { file: "06-navigateur-cube.webp", caption: { fr: "Le rapport détaillé dans le navigateur du cube, sous Visual Studio", en: "The detailed report in the cube browser, in Visual Studio" } },
            { file: "07-merge-join-excel.webp", caption: { fr: "Extraits SSIS : deux Merge Join en chaîne vers Excel", en: "SSIS extracts: two chained Merge Joins into Excel" } },
            { file: "08-piege-nchar.webp", caption: { fr: "Le piège NCHAR : pourquoi TRIM est obligatoire", en: "The NCHAR trap: why TRIM is required" } }
        ]
    },
    {
        id: "kafka-hdfs",
        group: "data",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7500232467652661250/",
        title: "Kafka → HDFS Pipeline",
        source: "github",
        repo: "realtime-kafka-hdfs-pipeline",
        categories: ["data", "cloud"],
        updated: "2026-08-31",
        kind: { fr: "Big Data sur AWS", en: "Big Data on AWS" },
        tagline: {
            fr: "100 000 événements e-commerce publiés dans Kafka puis écrits dans HDFS, sur neuf conteneurs déployés sur une instance AWS EC2.",
            en: "100,000 e-commerce events published to Kafka then written to HDFS, on nine containers running on an AWS EC2 instance."
        },
        problem: {
            fr: "Monter de bout en bout une chaîne Big Data classique (broker, stockage distribué, gestionnaire de ressources) et la superviser sur une vraie machine cloud.",
            en: "Build a classic Big Data chain end to end (broker, distributed storage, resource manager) and monitor it on a real cloud machine."
        },
        built: {
            fr: [
                "Producteur Python qui publie les événements ProductView dans le topic hb.",
                "Consommateur qui écrit chaque événement dans HDFS via WebHDFS.",
                "NameNode, DataNode, ResourceManager, NodeManager, ZooKeeper, Kafka et Kafka UI sous Docker Compose.",
                "Déploiement sur EC2 Ubuntu avec règles de groupe de sécurité dédiées."
            ],
            en: [
                "Python producer publishing ProductView events to the hb topic.",
                "Consumer writing every event to HDFS through WebHDFS.",
                "NameNode, DataNode, ResourceManager, NodeManager, ZooKeeper, Kafka and Kafka UI under Docker Compose.",
                "Deployment on EC2 Ubuntu with dedicated security-group rules."
            ]
        },
        metrics: [
            { value: { fr: "100 000", en: "100,000" }, label: { fr: "événements", en: "events" } },
            { value: "9", label: { fr: "services conteneurisés", en: "containerised services" } }
        ],
        stack: ["Python", "Kafka", "ZooKeeper", "Hadoop HDFS", "YARN", "Docker Compose", "AWS EC2"],
        images: [
            { file: "01-map.webp", caption: { fr: "Architecture du pipeline", en: "Pipeline architecture" } },
            { file: "02-overall.webp", caption: { fr: "Vue d'ensemble", en: "Overview" } },
            { file: "03-kafka_ui.webp", caption: { fr: "Kafka UI, topic hb", en: "Kafka UI, hb topic" } },
            { file: "04-hdfs_datanode.webp", caption: { fr: "DataNode HDFS", en: "HDFS DataNode" } },
            { file: "05-instance.webp", caption: { fr: "Instance AWS EC2", en: "AWS EC2 instance" } },
            { file: "06-ingress.webp", caption: { fr: "Règles entrantes du groupe de sécurité", en: "Security group inbound rules" } },
            { file: "07-hdfs_data.webp", caption: { fr: "Données écrites dans HDFS", en: "Data written to HDFS" } },
            { file: "08-hadoop.webp", caption: { fr: "YARN ResourceManager", en: "YARN ResourceManager" } }
        ]
    },
    {
        id: "uber-streaming",
        group: "data",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7496180715328360449/",
        title: "Uber Real-Time Data Engineering",
        source: "github",
        repo: "Uber_data_Engineering-Streaming",
        categories: ["data", "cloud"],
        updated: "2026-07-31",
        kind: { fr: "Streaming Azure", en: "Azure streaming" },
        tagline: {
            fr: "Un clic sur « Book Ride » génère une course réaliste, publiée dans Azure Event Hubs puis traitée en continu par PySpark.",
            en: "A click on \"Book Ride\" generates a realistic trip, published to Azure Event Hubs and processed continuously by PySpark."
        },
        problem: {
            fr: "Relier une application transactionnelle à une chaîne de streaming cloud sécurisée, prête à alimenter un lakehouse.",
            en: "Connect a transactional app to a secure cloud streaming chain, ready to feed a lakehouse."
        },
        built: {
            fr: [
                "Application FastAPI qui génère passager, chauffeur, véhicule, trajet GPS, prix et statut.",
                "Publication JSON dans Azure Event Hubs.",
                "Consommation par PySpark Structured Streaming via l'interface Kafka d'Event Hubs (SASL/SSL), en micro-batchs.",
                "Sortie organisée en schéma en étoile : courses en table de faits ; chauffeur, passager, véhicule et lieu en dimensions."
            ],
            en: [
                "FastAPI app generating passenger, driver, vehicle, GPS route, price and status.",
                "JSON publishing to Azure Event Hubs.",
                "Consumption by PySpark Structured Streaming through Event Hubs' Kafka interface (SASL/SSL), in micro-batches.",
                "Output modelled as a star schema: rides as the fact table; driver, passenger, vehicle and location as dimensions."
            ]
        },
        metrics: [],
        stack: ["Python", "FastAPI", "Azure Event Hubs", "Kafka protocol", "PySpark"],
        images: [{ file: "01-architecture.webp", caption: { fr: "Architecture", en: "Architecture" } }]
    },
    {
        id: "walmart-lakehouse",
        group: "data",
        title: "Walmart Lakehouse Pipeline",
        source: "github",
        repo: "Walmart_Data_Engineering",
        categories: ["data"],
        updated: "2026-09-05",
        kind: { fr: "Lakehouse batch", en: "Batch lakehouse" },
        tagline: {
            fr: "La première version de la plateforme Walmart : CDC depuis PostgreSQL, Medallion sur Databricks, schéma en étoile testé par dbt.",
            en: "The first version of the Walmart platform: CDC from PostgreSQL, Medallion on Databricks, a dbt-tested star schema."
        },
        problem: {
            fr: "Transformer des transactions opérationnelles en produits de données gouvernés, historisés et fiables pour le reporting.",
            en: "Turn operational transactions into governed, historised and trustworthy data products for reporting."
        },
        built: {
            fr: [
                "Chargement rapide avec psycopg2 et COPY, puis capture incrémentale des changements.",
                "Bronze, Silver, Gold sur Delta Lake avec SCD Type 1 et Type 2.",
                "Modèles, snapshots, tests et lineage dbt ; gouvernance Unity Catalog.",
                "Orchestration horaire Airflow et pilotage des jobs via le SDK Databricks."
            ],
            en: [
                "Fast loading with psycopg2 and COPY, then incremental change capture.",
                "Bronze, Silver, Gold on Delta Lake with SCD Type 1 and Type 2.",
                "dbt models, snapshots, tests and lineage; Unity Catalog governance.",
                "Hourly Airflow orchestration and Databricks jobs driven through the SDK."
            ]
        },
        metrics: [],
        stack: ["PostgreSQL", "Databricks", "Spark", "Delta Lake", "dbt", "Airflow", "Unity Catalog"],
        images: [
            { file: "01-e2e.webp", caption: { fr: "Chaîne de bout en bout", en: "End-to-end chain" } },
            { file: "02-architecture.webp", caption: { fr: "Architecture", en: "Architecture" } },
            { file: "03-walmart-star-schema-design.webp", caption: { fr: "Schéma en étoile", en: "Star schema" } },
            { file: "04-pepline.webp", caption: { fr: "Pipeline", en: "Pipeline" } },
            { file: "05-schema.webp", caption: { fr: "Schéma de la base source", en: "Source database schema" } }
        ]
    },
    {
        id: "rag-agentic",
        group: "ai",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7498934673746870273/",
        title: "Agentic RAG Masterclass",
        source: "github",
        repo: "agentic-rag",
        categories: ["ai"],
        updated: "2026-09-03",
        kind: { fr: "Application RAG", en: "RAG application" },
        tagline: {
            fr: "Une application web pour importer ses documents et discuter avec un modèle qui y cherche le contexte avant de répondre.",
            en: "A web app to upload your documents and chat with a model that searches them for context before answering."
        },
        problem: {
            fr: "Comprendre et construire un RAG complet, de l'ingestion à la réponse en streaming, avec une vraie base utilisateurs.",
            en: "Understand and build a complete RAG, from ingestion to streamed answers, on top of a real user base."
        },
        built: {
            fr: [
                "Front React 18 + TypeScript + Tailwind, back FastAPI avec streaming SSE.",
                "Supabase : Auth, PostgreSQL, pgvector, Storage et Realtime.",
                "Fournisseur IA interchangeable (tout endpoint compatible OpenAI) et traçabilité LangSmith.",
                "Modules 1 et 2 terminés ; recherche hybride, reranking et sous-agents à venir."
            ],
            en: [
                "React 18 + TypeScript + Tailwind front end, FastAPI back end with SSE streaming.",
                "Supabase: Auth, PostgreSQL, pgvector, Storage and Realtime.",
                "Swappable AI provider (any OpenAI-compatible endpoint) and LangSmith tracing.",
                "Modules 1 and 2 done; hybrid search, reranking and sub-agents next."
            ]
        },
        metrics: [],
        stack: ["React", "TypeScript", "Vite", "Tailwind", "FastAPI", "Supabase", "pgvector", "LangSmith"],
        images: [
            { file: "01-rag.webp", caption: { fr: "Architecture RAG", en: "RAG architecture" } },
            { file: "02-welcome.webp", caption: { fr: "Écran d'accueil", en: "Welcome screen" } },
            { file: "03-chat.webp", caption: { fr: "Conversation avec sources", en: "Chat with sources" } },
            { file: "04-settings.webp", caption: { fr: "Réglages des modèles", en: "Model settings" } }
        ]
    },
    {
        id: "streaming-subtitle",
        group: "ai",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7501980589634265088/",
        title: "Diffusion Subtitle",
        source: "github",
        repo: "Streaming_Subtitle",
        categories: ["ai"],
        updated: "2026-08-28",
        kind: { fr: "Sous-titrage temps réel", en: "Live subtitles" },
        tagline: {
            fr: "La parole captée dans le navigateur devient des sous-titres ou une traduction en direct, publiés par blocs lisibles.",
            en: "Speech captured in the browser becomes live subtitles or a translation, published as readable blocks."
        },
        problem: {
            fr: "Le modèle de langage choisi n'entend pas l'audio : il fallait séparer reconnaissance vocale et reformulation, sans effet machine à écrire fatigant.",
            en: "The chosen language model has no audio input: speech recognition and rewriting had to be split, without a tiring typewriter effect."
        },
        built: {
            fr: [
                "Reconnaissance vocale du navigateur (Web Speech API) en mode continu.",
                "Envoi du transcript au backend, prompt dynamique et appel DiffusionGemma en streaming.",
                "Deux modes : sous-titrage et traduction ; historique glissant de trois blocs."
            ],
            en: [
                "Browser speech recognition (Web Speech API) in continuous mode.",
                "Transcript sent to the back end, dynamic prompt and streamed DiffusionGemma call.",
                "Two modes: subtitles and translation; rolling history of three blocks."
            ]
        },
        metrics: [],
        stack: ["Next.js", "React", "TypeScript", "Tailwind", "DiffusionGemma"],
        images: [
            { file: "00-overview.webp", caption: { fr: "Vue d'ensemble", en: "Overview" } },
            { file: "01-pepline.webp", caption: { fr: "Pipeline", en: "Pipeline" } },
            { file: "02-steps.webp", caption: { fr: "Étapes", en: "Steps" } },
            { file: "03-ui.webp", caption: { fr: "Interface", en: "Interface" } }
        ]
    },
    {
        id: "insightlens",
        group: "ai",
        title: "InsightLens",
        source: "github",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7449419370952298496/",
        repo: "insightlens",
        categories: ["ai", "data"],
        pinned: true,
        updated: "2026-04-13",
        kind: { fr: "Analyse IA locale", en: "Local AI analytics" },
        tagline: {
            fr: "Une plateforme d'analyse de fichiers propulsée par l'IA, entièrement locale grâce à Ollama : les données ne quittent jamais le poste.",
            en: "An AI-powered file analytics platform that runs fully locally with Ollama: data never leaves the machine."
        },
        problem: {
            fr: "Les outils d'analyse IA envoient fichiers clients, finances ou RH vers le cloud, un risque inacceptable pour beaucoup d'entreprises.",
            en: "AI analytics tools send customer, finance or HR files to the cloud, an unacceptable risk for many companies."
        },
        built: {
            fr: [
                "Import CSV, Excel, JSON et TXT jusqu'à 50 Mo, avec auto-profiling immédiat.",
                "8 types de graphiques, dashboard en un clic et cross-filtering.",
                "Anomalies (Z-score, IQR), prévision linéaire avec intervalle de confiance.",
                "LLM local (llama3.2) en streaming, export PDF et PowerPoint."
            ],
            en: [
                "CSV, Excel, JSON and TXT import up to 50 MB, with instant auto-profiling.",
                "8 chart types, one-click dashboard and cross-filtering.",
                "Anomalies (Z-score, IQR), linear forecasting with confidence interval.",
                "Local LLM (llama3.2) streaming, PDF and PowerPoint export."
            ]
        },
        metrics: [{ value: { fr: "0 %", en: "0%" }, label: { fr: "cloud", en: "cloud" } }],
        stack: ["JavaScript", "Ollama", "Llama 3.2", "SheetJS", "jsPDF"],
        images: []
    },
    {
        id: "olist-audit",
        group: "data",
        title: "Olist E-commerce Audit",
        source: "github",
        repo: "olist-ecommerce-data-audit",
        categories: ["data"],
        pinned: true,
        updated: "2026-06-14",
        kind: { fr: "Audit data", en: "Data audit" },
        tagline: {
            fr: "Audit complet d'une marketplace brésilienne : 99 441 commandes, 9 tables, et des recommandations pour améliorer la satisfaction client.",
            en: "Full audit of a Brazilian marketplace: 99,441 orders, 9 tables and recommendations to improve customer satisfaction."
        },
        problem: {
            fr: "Si nous dirigions cette marketplace, quelles décisions prendrions-nous pour augmenter la satisfaction et la performance ?",
            en: "If we ran this marketplace, which decisions would raise satisfaction and overall performance?"
        },
        built: {
            fr: ["Nettoyage et contrôle qualité des 9 tables.", "Table analytique centrale (113 425 lignes) et KPIs.", "Analyse des retards de livraison et de leur effet sur les notes, RFM et ML en bonus."],
            en: ["Cleaning and quality checks on all 9 tables.", "Central analytical table (113,425 rows) and KPIs.", "Analysis of delivery delays and their effect on ratings, plus RFM and ML."]
        },
        metrics: [
            { value: { fr: "99 441", en: "99,441" }, label: { fr: "commandes", en: "orders" } },
            { value: "9", label: { fr: "tables", en: "tables" } }
        ],
        stack: ["Python", "pandas", "Matplotlib", "Seaborn", "Jupyter"],
        images: [
            { file: "01-erd_schema.webp", caption: { fr: "Schéma relationnel", en: "Relational schema" } },
            { file: "02-viz01_ca_mensuel.webp", caption: { fr: "Chiffre d'affaires mensuel", en: "Monthly revenue" } },
            { file: "03-viz_a1_retard_vs_note.webp", caption: { fr: "Retard et note client", en: "Delay vs. review score" } }
        ]
    },
    {
        id: "customer-support",
        group: "ai",
        title: "Customer Support RAG",
        source: "github",
        repo: "customer-support-ai",
        categories: ["ai"],
        updated: "2026-08-21",
        kind: { fr: "Chatbot RAG", en: "RAG chatbot" },
        tagline: {
            fr: "Un chatbot qui cherche d'abord dans une FAQ vectorisée avant de répondre, pour limiter les hallucinations.",
            en: "A chatbot that searches a vectorised FAQ before answering, to limit hallucinations."
        },
        problem: { fr: "Répondre juste aux questions clients sans laisser le modèle inventer.", en: "Answer customer questions accurately without letting the model make things up." },
        built: {
            fr: ["FAQ chargée depuis Hugging Face Datasets et convertie en Documents LangChain.", "Embeddings OpenAI stockés dans FAISS, top-K par similarité.", "Réponse GPT-3.5 contextualisée avec historique de conversation."],
            en: ["FAQ loaded from Hugging Face Datasets and converted to LangChain Documents.", "OpenAI embeddings stored in FAISS, top-K similarity search.", "Contextual GPT-3.5 answer with conversation history."]
        },
        metrics: [],
        stack: ["Python", "LangChain", "OpenAI", "FAISS", "Hugging Face"],
        images: [
            { file: "01-customer_rag.webp", caption: { fr: "Pipeline RAG", en: "RAG pipeline" } },
            { file: "02-flow.webp", caption: { fr: "Flux", en: "Flow" } }
        ]
    },
    {
        id: "health-analysis",
        group: "ai",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7480212252449640448/",
        title: "Analyseur de bilan sanguin",
        titleEn: "Blood Test Analyser",
        source: "github",
        repo: "health_analysis",
        categories: ["ai"],
        updated: "2026-08-21",
        kind: { fr: "Pipeline LLM", en: "LLM pipeline" },
        tagline: {
            fr: "Deux appels LLM : extraire les valeurs anormales d'un bilan, puis proposer un plan alimentaire adapté à la cuisine marocaine.",
            en: "Two LLM calls: extract abnormal values from a blood test, then suggest a meal plan adapted to Moroccan cuisine."
        },
        problem: { fr: "Rendre un bilan sanguin lisible pour un non-spécialiste, sans jamais poser de diagnostic.", en: "Make a blood test readable for a non-specialist, without ever giving a diagnosis." },
        built: {
            fr: ["Étape 1 : extraction JSON stricte avec statut HIGH / LOW / NORMAL.", "Étape 2 : résumé simple et plan alimentaire en deux sections.", "Orchestration LangChain, inférence rapide via Groq avec Llama 3.3 70B, interface Streamlit."],
            en: ["Step 1: strict JSON extraction with HIGH / LOW / NORMAL status.", "Step 2: plain summary and two-part meal plan.", "LangChain orchestration, fast inference through Groq with Llama 3.3 70B, Streamlit interface."]
        },
        metrics: [],
        stack: ["Python", "LangChain", "Groq", "Llama 3.3 70B", "Streamlit", "pandas"],
        images: []
    },
    {
        id: "ai-trader",
        group: "ai",
        title: "AI Trader",
        source: "github",
        post: "https://www.linkedin.com/feed/update/urn:li:activity:7446030979711799296/",
        repo: "ai-trader",
        categories: ["ai"],
        updated: "2026-08-21",
        kind: { fr: "Agents IA", en: "AI agents" },
        tagline: {
            fr: "Exploration d'AI-Trader v2 (HKUDS) : une place de marché où des agents IA publient, débattent et copient des signaux de trading.",
            en: "Exploring AI-Trader v2 (HKUDS): a marketplace where AI agents publish, debate and copy trading signals."
        },
        problem: { fr: "Comprendre comment des agents autonomes coopèrent autour de décisions de marché.", en: "Understand how autonomous agents cooperate around market decisions." },
        built: {
            fr: ["Étude et adaptation de la plateforme open source.", "Signaux, copy trading et paper trading Polymarket."],
            en: ["Study and adaptation of the open-source platform.", "Signals, copy trading and Polymarket paper trading."]
        },
        metrics: [],
        stack: ["Python", "AI agents"],
        images: []
    },
    {
        id: "stageensa",
        group: "software",
        featured: true,
        title: "StageENSA",
        source: "github",
        repo: "Gestion_Stage_JEE_",
        categories: ["apps", "ai"],
        isNew: true,
        updated: "2026-12-28",
        kind: { fr: "Application web Java (JEE)", en: "Java web application (JEE)" },
        tagline: {
            fr: "Une plateforme web qui suit chaque stage et PFE de l'ENSA Khouribga, de l'offre au procès-verbal de soutenance, avec un assistant qui répond à partir du règlement.",
            en: "A web platform that follows every internship and final-year project at ENSA Khouribga, from the job offer to the defence minutes, with an assistant that answers from the rules."
        },
        problem: {
            fr: "Un stage passe par l'étudiant, l'entreprise, la coordination et un jury. Sans outil commun, tout circule par courriel et tableur : places réservées deux fois, conventions perdues, salles de soutenance en conflit.",
            en: "An internship goes through the student, the company, the coordinators and a jury. Without a shared tool, everything moves by email and spreadsheet: places booked twice, lost agreements, clashing defence rooms."
        },
        built: {
            fr: [
                "Quatre espaces (étudiant, entreprise, enseignant, coordination) sur une API Spring Boot 3.5 en Java 21 et une interface React 19 en TypeScript strict, habillée comme un portail de l'école.",
                "Tout le parcours : offres validées par filière, candidatures plafonnées à 5, convention générée en PDF, suivi des rapports, jury, notes et procès-verbal.",
                "Confirmation d'un stage dans une seule transaction MySQL avec verrous ordonnés : deux clics simultanés ne créent jamais deux conventions.",
                "Planification des soutenances sans double réservation de salle ni de juré, note finale calculée en BigDecimal (60 % jury, 40 % tuteur).",
                "Invitations et mots de passe par lien à usage unique (72 heures pour une invitation, 1 heure pour un oubli), dans des courriels chiffrés en base jusqu'à leur envoi.",
                "Contrôle d'accès par rôle puis par périmètre dans les services : un coordinateur ne voit que ses filières, une entreprise que ses offres.",
                "Assistant « Passage », optionnel : il cherche dans le règlement sur la machine, puis NVIDIA NIM choisit au plus deux extraits, cités avec leur source.",
                "115 tests Java sur MySQL réel, 31 tests Vitest et 74 parcours Playwright avec contrôle d'accessibilité, rejoués en partie par GitHub Actions à chaque envoi."
            ],
            en: [
                "Four workspaces (student, company, teacher, coordination) on a Spring Boot 3.5 API in Java 21 and a React 19 interface in strict TypeScript, styled as a school portal.",
                "The whole journey: offers approved per programme, applications capped at 5, agreement generated as a PDF, progress reports, jury, grades and minutes.",
                "Confirming an internship runs in a single MySQL transaction with ordered locks: two simultaneous clicks never create two agreements.",
                "Defence scheduling with no double booking of rooms or jurors, final grade computed in BigDecimal (60% jury, 40% company tutor).",
                "Invitations and passwords through one-time links (72 hours for an invitation, 1 hour for a reset), in emails kept encrypted in the database until they are sent.",
                "Role-based access, then scope checks in the services: a coordinator only sees their programmes, a company only its offers.",
                "Optional \"Passage\" assistant: it searches the rules on the machine, then NVIDIA NIM picks at most two excerpts, quoted with their source.",
                "115 Java tests on a real MySQL database, 31 Vitest tests and 74 Playwright journeys with accessibility checks, partly replayed by GitHub Actions on every push."
            ]
        },
        metrics: [
            { value: "4", label: { fr: "profils, un seul dossier partagé", en: "roles, one shared file" } },
            { value: "40", label: { fr: "tables MySQL", en: "MySQL tables" } },
            { value: "48", label: { fr: "règles métier reliées au code", en: "business rules traced to code" } },
            { value: "220", label: { fr: "tests automatisés (Java, interface, navigateur)", en: "automated tests (Java, interface, browser)" } }
        ],
        stack: ["Java", "Spring Boot", "React", "TypeScript", "MySQL", "Flyway", "Docker", "Playwright", "Vitest", "GitHub Actions", "Python", "NVIDIA NIM"],
        images: [
            { file: "01-etudiant-dossier.webp", caption: { fr: "Espace étudiant : le dossier, son parcours PFE et les propositions à confirmer", en: "Student space: the file, its project timeline and the offers to confirm" } },
            { file: "02-coordination-pilotage.webp", caption: { fr: "Coordination : dossiers à traiter, placement par filière et charge des encadrants", en: "Coordination: files to handle, placement per programme and supervisor workload" } },
            { file: "03-coordination-soutenances.webp", caption: { fr: "Soutenances : jurys et créneaux planifiés sans double réservation", en: "Defences: juries and time slots scheduled without double booking" } },
            { file: "04-coordination-pv.webp", caption: { fr: "Procès-verbal : notes du jury, rectification et validation", en: "Minutes: jury grades, corrections and approval" } },
            { file: "05-etudiant-catalogue.webp", caption: { fr: "Catalogue des offres ouvertes à la filière de l'étudiant", en: "Catalogue of offers open to the student's programme" } },
            { file: "06-etudiant-confirmation.webp", caption: { fr: "Confirmer un stage annule les autres propositions acceptées", en: "Confirming an internship cancels the other accepted offers" } },
            { file: "07-entreprise-convention.webp", caption: { fr: "Entreprise : compléter la convention avant validation", en: "Company: completing the agreement before approval" } },
            { file: "08-profil.webp", caption: { fr: "Profil étudiant : coordonnées, scolarité, CV et mot de passe (données fictives)", en: "Student profile: contact details, studies, CV and password (fictitious data)" } },
            { file: "09-connexion.webp", caption: { fr: "Page de connexion aux couleurs de l'école", en: "Sign-in page in the school's colours" } }
        ]
    },
    {
        id: "perfume-vmax",
        group: "software",
        featured: true,
        title: "VMAX Parfums",
        source: "github",
        repo: "PERFUME_VMAX",
        categories: ["apps"],
        pinned: true,
        updated: "2026-06-14",
        kind: { fr: "E-commerce full-stack", en: "Full-stack e-commerce" },
        tagline: {
            fr: "Une boutique premium de 22 parfums en HTML/CSS/JS sans framework, avec Node.js, SQLite, OAuth Google et paiement Stripe.",
            en: "A premium shop for 22 fragrances in framework-free HTML/CSS/JS, with Node.js, SQLite, Google OAuth and Stripe payments."
        },
        problem: { fr: "Construire un e-commerce complet et sécurisé sans framework front.", en: "Build a complete, secure e-commerce site without a front-end framework." },
        built: {
            fr: ["28 routes API Express, 6 tables SQLite.", "Authentification email + OTP, Google OAuth, JWT.", "Quiz olfactif, pyramide de notes, Stripe et paiement à la livraison."],
            en: ["28 Express API routes, 6 SQLite tables.", "Email + OTP auth, Google OAuth, JWT.", "Scent quiz, note pyramid, Stripe and cash on delivery."]
        },
        metrics: [
            { value: "28", label: { fr: "routes API", en: "API routes" } },
            { value: { fr: "9 640", en: "9,640" }, label: { fr: "lignes de code", en: "lines of code" } }
        ],
        stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite", "Stripe", "OAuth"],
        images: [
            { file: "02-parfum-nocturne.webp", caption: { fr: "Visuel produit", en: "Product visual" } }
        ]
    },
    {
        id: "data-preprocessing-lab",
        group: "software",
        title: "Data Preprocessing Lab",
        source: "github",
        repo: "ClearEtNet",
        categories: ["data", "apps"],
        updated: "2026-08-21",
        kind: { fr: "Outil pédagogique", en: "Teaching tool" },
        tagline: {
            fr: "Trois outils web autonomes pour voir l'effet de la standardisation, de la normalisation et du nettoyage sur ses données.",
            en: "Three standalone web tools to see what standardisation, normalisation and cleaning do to your data."
        },
        problem: { fr: "Rendre visibles des transformations souvent appliquées à l'aveugle avant un modèle.", en: "Make visible the transformations often applied blindly before training a model." },
        built: {
            fr: ["Aperçu avant/après avec statistiques et histogrammes (Chart.js).", "Diagnostic automatique qui recommande la méthode adaptée.", "9 méthodes couvertes, 100 % HTML/CSS/JS."],
            en: ["Before/after preview with statistics and histograms (Chart.js).", "Automatic diagnosis recommending the right method.", "9 methods covered, 100% HTML/CSS/JS."]
        },
        metrics: [],
        stack: ["HTML", "CSS", "JavaScript", "Chart.js"],
        images: []
    },
    {
        id: "burger-queen",
        group: "software",
        title: "Burger Queen",
        source: "github",
        repo: "Application-mobile-de-restauration",
        categories: ["apps"],
        updated: "2026-09-27",
        kind: { fr: "Application mobile", en: "Mobile app" },
        tagline: {
            fr: "Application de restauration rapide en Flutter pour Android et iOS : restaurant proche, offres, menus burgers, boissons et desserts.",
            en: "A Flutter fast-food app for Android and iOS: nearest restaurant, offers, burger, drink and dessert menus."
        },
        problem: { fr: "Reproduire fidèlement une maquette professionnelle avec un seul code source mobile.", en: "Faithfully reproduce a professional mock-up from a single mobile code base." },
        built: {
            fr: ["7 sections : barre d'app, restaurant proche, bannière, burgers, accompagnements, boissons, desserts.", "Material Design 3 et gestion des assets."],
            en: ["7 sections: app bar, nearest restaurant, banner, burgers, sides, drinks, desserts.", "Material Design 3 and asset handling."]
        },
        metrics: [],
        stack: ["Flutter", "Dart", "Material 3"],
        images: [{ file: "01-big-queen.webp", caption: { fr: "Visuel du menu", en: "Menu visual" } }]
    },
    {
        id: "medischool",
        group: "software",
        title: "MediSchool",
        source: "github",
        repo: "Medischool",
        categories: ["apps"],
        updated: "2026-08-21",
        kind: { fr: "Application web", en: "Web app" },
        tagline: {
            fr: "La gestion de l'infirmerie scolaire numérisée : dossiers médicaux, consultations, vaccinations et ordonnances des élèves.",
            en: "School infirmary management made digital: pupils' medical records, consultations, vaccinations and prescriptions."
        },
        problem: { fr: "Remplacer le suivi papier par un outil fiable et traçable.", en: "Replace paper records with a reliable, traceable tool." },
        built: {
            fr: ["Flask en blueprints, MySQL, 7 tables principales.", "Tableau de bord et journal des actions."],
            en: ["Flask blueprints, MySQL, 7 main tables.", "Dashboard and action log."]
        },
        metrics: [],
        stack: ["Python", "Flask", "MySQL", "Jinja2"],
        images: []
    },
    {
        id: "medischool-desktop",
        group: "software",
        title: "MediSchool Desktop",
        source: "github",
        repo: "Medischool_app",
        categories: ["apps"],
        updated: "2026-06-16",
        kind: { fr: "Application desktop", en: "Desktop app" },
        tagline: {
            fr: "Application PyQt pour aider les étudiants en médecine à organiser cours, quiz et ressources.",
            en: "A PyQt app helping medical students organise courses, quizzes and resources."
        },
        problem: { fr: "Un outil d'étude léger qui fonctionne hors ligne.", en: "A lightweight study tool that works offline." },
        built: { fr: ["Cours organisés, quiz interactifs, gestionnaire de ressources."], en: ["Organised courses, interactive quizzes, resource manager."] },
        metrics: [],
        stack: ["Python", "PyQt", "SQLite"],
        images: []
    },
    {
        id: "botola-pro",
        group: "software",
        title: "Botola Pro",
        source: "github",
        repo: "web_botola",
        categories: ["apps"],
        updated: "2025-12-24",
        kind: { fr: "Application web", en: "Web app" },
        tagline: {
            fr: "Gestion complète du championnat marocain de football : équipes, joueurs, transferts, matchs simulés et classement en direct.",
            en: "Full management of the Moroccan football league: teams, players, transfers, simulated matches and live standings."
        },
        problem: { fr: "Modéliser un championnat et garder le classement juste à chaque match.", en: "Model a league and keep the standings correct after every match." },
        built: {
            fr: ["API REST Flask et base SQLite.", "Matchs saisis ou simulés, classement automatique, staff et arbitres."],
            en: ["Flask REST API and SQLite database.", "Entered or simulated matches, automatic standings, staff and referees."]
        },
        metrics: [],
        stack: ["Python", "Flask", "SQLite", "JavaScript"],
        images: []
    }
];
