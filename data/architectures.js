/*
 * Architecture détaillée de chaque projet, tirée des README des dépôts et des posts LinkedIn.
 * stages  : étapes dans l'ordre du flux. Une étape a des "items" (technologies, affichées avec leur logo)
 *           et un "detail", ou bien des "branches" (traitements parallèles).
 * bands   : éléments transverses (supervision, sécurité, infrastructure…), affichés sous le schéma.
 */
window.PORTFOLIO_ARCHITECTURES = {
    "spotify-pipeline": {
        stages: [
            { title: { fr: "Source", en: "Source" }, items: ["Azure SQL"], detail: { fr: "5 tables en étoile (FactStream, DimUser, DimArtist, DimTrack, DimDate), chacune avec une colonne de date de mise à jour.", en: "5 star-schema tables (FactStream, DimUser, DimArtist, DimTrack, DimDate), each with an update timestamp column." } },
            { title: { fr: "Ingestion incrémentale", en: "Incremental ingestion" }, items: ["Azure Data Factory"], detail: { fr: "Lookup de loop_input.json, ForEach sur les tables, copie des lignes plus récentes que le filigrane, mise à jour de cdc.json ou suppression du fichier vide.", en: "Lookup of loop_input.json, ForEach over the tables, copy of rows newer than the watermark, cdc.json update or empty-file deletion." } },
            { title: { fr: "Bronze", en: "Bronze" }, items: ["ADLS Gen2", "Parquet"], detail: { fr: "Un dossier Parquet par table et un fichier d'état {table}_cdc/cdc.json.", en: "One Parquet folder per table and a {table}_cdc/cdc.json state file." } },
            { title: { fr: "Silver", en: "Silver" }, items: ["Auto Loader", "PySpark"], detail: { fr: "Lecture cloudFiles en streaming (trigger once), dédoublonnage et nettoyage, écriture Delta dans spotify_cata.silver.", en: "Streaming cloudFiles read (trigger once), deduplication and cleaning, Delta writes to spotify_cata.silver." } },
            { title: { fr: "Gold", en: "Gold" }, items: ["Delta Live Tables"], detail: { fr: "create_auto_cdc_flow : dimensions en SCD 2, faits en SCD 1, règle qualité expect_all_or_drop sur dimuser.", en: "create_auto_cdc_flow: SCD 2 dimensions, SCD 1 facts, expect_all_or_drop quality rule on dimuser." } }
        ],
        bands: [
            { title: { fr: "Gouvernance", en: "Governance" }, items: ["Unity Catalog"], detail: { fr: "Catalogue spotify_cata, External Locations et identité managée : aucun montage ni clé dans le code.", en: "spotify_cata catalog, External Locations and managed identity: no mounts or keys in code." } },
            { title: { fr: "Supervision", en: "Monitoring" }, items: ["Logic Apps"], detail: { fr: "Appel HTTP en fin de boucle ; e-mail avec le nom du pipeline et le Run ID.", en: "HTTP call at the end of the loop; e-mail with the pipeline name and run ID." } },
            { title: { fr: "Configuration", en: "Configuration" }, items: ["GitHub"], detail: { fr: "loop_input.json versionné : ajouter une table ne demande aucun nouveau pipeline.", en: "Versioned loop_input.json: adding a table needs no new pipeline." } }
        ]
    },
    "lakebase": {
        stages: [
            { title: { fr: "Applications & agents IA", en: "Applications & AI agents" }, items: [], detail: { fr: "Envoient des requêtes SQL transactionnelles (OLTP) via l'interface Postgres standard.", en: "Send transactional SQL queries (OLTP) through the standard Postgres interface." } },
            { title: { fr: "Compute sans état", en: "Stateless compute" }, items: ["PostgreSQL"], detail: { fr: "Postgres 17 (SQL, MVCC, index), cache local des pages récentes, compute secondaire qui prend le relais ; autoscaling, 1 CU par branche.", en: "Postgres 17 (SQL, MVCC, indexes), local cache of recent pages, secondary compute for failover; autoscaling, 1 CU per branch." } },
            { title: { fr: "Journal & pages", en: "Log & pages" }, branches: [
                { title: { fr: "Safekeepers", en: "Safekeepers" }, items: [], detail: { fr: "WAL répliqué par quorum Paxos, acquitté avant le commit.", en: "WAL replicated by Paxos quorum, acknowledged before commit." } },
                { title: { fr: "Pageservers", en: "Pageservers" }, items: [], detail: { fr: "Pages reconstruites depuis le WAL ; branches en copy-on-write.", en: "Pages rebuilt from the WAL; copy-on-write branches." } }
            ] },
            { title: { fr: "Stockage durable", en: "Durable storage" }, items: ["AWS"], detail: { fr: "Couches de pages dans le stockage objet (S3 en us-east-2, ou Azure Blob), séparé du compute.", en: "Page layers in object storage (S3 in us-east-2, or Azure Blob), separate from compute." } },
            { title: { fr: "Lakehouse", en: "Lakehouse" }, items: ["Databricks", "Delta Lake", "Unity Catalog"], detail: { fr: "Données exposées en Parquet / Delta : Spark, SQL, BI et ML les lisent sans ETL ni copie.", en: "Data exposed as Parquet / Delta: Spark, SQL, BI and ML read it with no ETL or copy." } }
        ],
        bands: [
            { title: { fr: "Branching", en: "Branching" }, items: [], detail: { fr: "Branches production et développement : des pointeurs vers les mêmes données, seules les pages modifiées sont copiées ; 7 jours d'historique.", en: "Production and development branches: pointers to the same data, only modified pages are copied; 7 days of history." } },
            { title: { fr: "Read replicas", en: "Read replicas" }, items: ["PostgreSQL"], detail: { fr: "Computes en lecture seule, synchronisés en asynchrone via le WAL, pour décharger tableaux de bord et rapports.", en: "Read-only computes, synced asynchronously through the WAL, to offload dashboards and reports." } },
            { title: { fr: "Gouvernance", en: "Governance" }, items: ["Unity Catalog"], detail: { fr: "Contrôle d'accès unifié ; Lakehouse Sync ramène les tables analytiques vers les applications et les agents.", en: "Unified access control; Lakehouse Sync brings analytical tables back to applications and agents." } }
        ]
    },
    "walmart-streaming-flow": {
        stages: [
            { title: { fr: "Source transactionnelle", en: "Transactional source" }, items: ["Flask", "PostgreSQL"], detail: { fr: "Order Pulse écrit chaque commande et ses lignes dans une seule transaction ; un trigger numérote chaque changement (change_version).", en: "Order Pulse writes each order and its lines in one transaction; a trigger numbers every change (change_version)." } },
            { title: { fr: "Ingestion CDC", en: "CDC ingestion" }, items: ["Airflow", "Celery", "Redis"], detail: { fr: "Chaque heure, ingest_cdc lit les changements récents avec une marge de sécurité, puis fait un MERGE rejouable vers Bronze.", en: "Every hour, ingest_cdc reads recent changes with a safety margin, then runs a replayable MERGE into Bronze." } },
            { title: { fr: "Lakehouse", en: "Lakehouse" }, items: ["Databricks", "Delta Lake"], detail: { fr: "Bronze (6 tables Delta) → Silver technique incrémental → Silver métier obt_b, une ligne par article.", en: "Bronze (6 Delta tables) → incremental technical Silver → business Silver obt_b, one row per item." } },
            { title: { fr: "Modélisation Gold", en: "Gold modelling" }, items: ["dbt"], detail: { fr: "5 snapshots SCD2, 7 dimensions et fact_orders. 151 tests : un échec en Silver arrête tout avant Gold.", en: "5 SCD2 snapshots, 7 dimensions and fact_orders. 151 tests: a Silver failure stops everything before Gold." } },
            { title: { fr: "Restitution", en: "Serving" }, items: ["Power BI"], detail: { fr: "Tables Gold prêtes à charger. Le rapport de 9 pages est spécifié (relations, mesures DAX), il reste à construire.", en: "Gold tables ready to load. The 9-page report is specified (relations, DAX measures) and still to be built." } }
        ],
        bands: [
            { title: { fr: "Observabilité", en: "Observability" }, items: ["Prometheus", "Grafana", "Loki"], detail: { fr: "4 tableaux de bord Grafana, exporter maison, Alloy et 11 règles d'alerte.", en: "4 Grafana dashboards, custom exporter, Alloy and 11 alert rules." } },
            { title: { fr: "Reproductibilité", en: "Reproducibility" }, items: ["Docker", "uv"], detail: { fr: "Docker Compose, lockfile uv et configuration par variables d'environnement.", en: "Docker Compose, uv lockfile and environment-driven configuration." } }
        ]
    },
    "lotguard": {
        stages: [
            { title: { fr: "Contrat", en: "Contract" }, items: ["YAML"], detail: { fr: "Six règles lisibles sur les commandes : présence, unicité, statut, canal, montant, client.", en: "Six readable rules on orders: presence, uniqueness, status, channel, amount, customer." } },
            { title: { fr: "Validation", en: "Validation" }, items: ["JSON Schema", "Python"], detail: { fr: "Le contrat est vérifié avant les données. Un contrat douteux donne le code 2.", en: "The contract is checked before the data. A doubtful contract returns code 2." } },
            { title: { fr: "Contrôle du lot", en: "Batch check" }, items: ["Python"], detail: { fr: "Chaque règle parcourt le CSV et note la position des lignes fautives.", en: "Each rule goes through the CSV and records the position of faulty rows." } },
            { title: { fr: "Décision", en: "Decision" }, items: ["JSON"], detail: { fr: "Rapport JSON et code de sortie : 0 charge, 1 bloque.", en: "JSON report and exit code: 0 loads, 1 blocks." } }
        ],
        bands: [
            { title: { fr: "Tests et CI", en: "Tests and CI" }, items: ["pytest", "Ruff", "uv", "GitHub Actions"], detail: { fr: "66 tests rapides, une recette figée de 26 cas et les mêmes contrôles à chaque envoi.", en: "66 quick tests, a frozen acceptance suite of 26 cases and the same checks on every push." } }
        ]
    },
    "multimarket": {
        stages: [
            { title: { fr: "Canaux de vente", en: "Sales channels" }, items: ["Python", "JSON"], detail: { fr: "Trois simulateurs, web, mobile et boutique, déposent un fichier par commande.", en: "Three simulators, web, mobile and shop, drop one file per order." } },
            { title: { fr: "Collecte", en: "Collection" }, items: ["Python", "PyMongo"], detail: { fr: "Passage toutes les 2 secondes : validation, insertion, puis archive ou rejet motivé.", en: "Runs every 2 seconds: validation, insertion, then archive or rejection with a reason." } },
            { title: { fr: "Entrepôt", en: "Warehouse" }, items: ["MongoDB"], detail: { fr: "Collection commandes avec un index unique sur order_id et des montants en Decimal128.", en: "Orders collection with a unique index on order_id and amounts in Decimal128." } },
            { title: { fr: "Agrégations", en: "Aggregations" }, items: ["MongoDB"], detail: { fr: "Quatre vues pour l'analyse, et un seul passage $facet pour préparer tous les exports.", en: "Four views for analysis, and a single $facet pass to prepare every export." } },
            { title: { fr: "Restitution", en: "Reporting" }, items: ["Power BI", "DAX", "HTML", "JavaScript"], detail: { fr: "Rapport Power BI, tableau de bord HTML hors ligne et quatre CSV.", en: "Power BI report, offline HTML dashboard and four CSV files." } }
        ],
        bands: [
            { title: { fr: "Vérifications", en: "Checks" }, items: ["Python"], detail: { fr: "Cinq tests sur des bases temporaires, dont une panne simulée, et un recalcul complet à partir des archives.", en: "Five tests on temporary databases, including a simulated outage, and a full recomputation from the archives." } }
        ]
    },
    "cryptopulse": {
        stages: [
            { title: { fr: "Source", en: "Source" }, items: ["Binance", "WebSocket"], detail: { fr: "Flux public de transactions de marché, limité à une liste de symboles autorisés.", en: "Public market trade stream, limited to an allow-list of symbols." } },
            { title: { fr: "Ingestion & qualité", en: "Ingestion & quality" }, items: ["Python"], detail: { fr: "Client asyncio ; chaque message est contrôlé (présence, type, positivité, date) et les rejets sont comptés.", en: "asyncio client; every message is checked (presence, type, positivity, date) and rejects are counted." } },
            { title: { fr: "Agrégation & détection", en: "Aggregation & detection" }, items: ["Python"], detail: { fr: "Bougies OHLCV par symbole et minute UTC ; règles price_spike, price_drop, volume et high_volatility.", en: "OHLCV candles per symbol and UTC minute; price_spike, price_drop, volume and high_volatility rules." } },
            { title: { fr: "Stockage hybride", en: "Hybrid storage" }, branches: [
                { title: { fr: "Faits analytiques", en: "Analytical facts" }, items: ["MySQL"], detail: { fr: "Clé unique instrument × minute : idempotent.", en: "Unique instrument × minute key: idempotent." } },
                { title: { fr: "Événements & logs", en: "Events & logs" }, items: ["MongoDB"], detail: { fr: "Événements de marché et pipeline_logs.", en: "Market events and pipeline_logs." } }
            ] },
            { title: { fr: "Restitution", en: "Serving" }, items: ["Power BI"], detail: { fr: "Les rapports lisent la couche persistée, jamais le flux direct.", en: "Reports read the persisted layer, never the live stream." } }
        ],
        bands: [
            { title: { fr: "Exploitation", en: "Operations" }, items: ["FastAPI"], detail: { fr: "Endpoints de santé, reconnexion WebSocket, arrêt propre et compteurs de qualité.", en: "Health endpoints, WebSocket reconnection, graceful shutdown and quality counters." } }
        ]
    },
    "walmart-lakehouse": {
        stages: [
            { title: { fr: "Source", en: "Source" }, items: ["PostgreSQL"], detail: { fr: "Ventes, produits, magasins, clients ; chargement rapide avec psycopg2 et COPY.", en: "Sales, products, stores, customers; fast loading with psycopg2 and COPY." } },
            { title: { fr: "Capture de changements", en: "Change capture" }, items: ["Python"], detail: { fr: "Seules les lignes nouvelles ou modifiées partent vers la plateforme.", en: "Only new or changed rows move to the platform." } },
            { title: { fr: "Medallion", en: "Medallion" }, items: ["Databricks", "Delta Lake", "Spark"], detail: { fr: "Bronze brut, Silver typé et dédoublonné avec SCD1/SCD2, Gold sous Unity Catalog.", en: "Raw Bronze, typed and deduplicated Silver with SCD1/SCD2, Gold under Unity Catalog." } },
            { title: { fr: "Modélisation", en: "Modelling" }, items: ["dbt"], detail: { fr: "Schéma en étoile autour de fact_sales : modèles, snapshots, tests, docs et lineage.", en: "Star schema around fact_sales: models, snapshots, tests, docs and lineage." } },
            { title: { fr: "Consommation", en: "Consumption" }, items: ["Power BI"], detail: { fr: "Jeux de données certifiés pour les tableaux de bord et rapports.", en: "Certified datasets for dashboards and reports." } }
        ],
        bands: [
            { title: { fr: "Orchestration", en: "Orchestration" }, items: ["Airflow"], detail: { fr: "Exécution horaire, 3 tentatives, un seul run à la fois, jobs Databricks pilotés par le SDK.", en: "Hourly runs, 3 retries, one run at a time, Databricks jobs driven by the SDK." } }
        ]
    },
    "kafka-hdfs": {
        stages: [
            { title: { fr: "Source", en: "Source" }, items: ["JSON"], detail: { fr: "hb-data.json : 100 000 événements ProductView.", en: "hb-data.json: 100,000 ProductView events." } },
            { title: { fr: "Producteur", en: "Producer" }, items: ["Python"], detail: { fr: "Lit le fichier ligne par ligne et publie dans le topic hb.", en: "Reads the file line by line and publishes to the hb topic." } },
            { title: { fr: "Streaming", en: "Streaming" }, items: ["Kafka", "ZooKeeper"], detail: { fr: "Le broker absorbe les écarts de débit ; Kafka UI montre topics, partitions et offsets.", en: "The broker absorbs throughput gaps; Kafka UI shows topics, partitions and offsets." } },
            { title: { fr: "Consommateur", en: "Consumer" }, items: ["Python"], detail: { fr: "S'abonne à hb et écrit chaque événement via WebHDFS.", en: "Subscribes to hb and writes every event through WebHDFS." } },
            { title: { fr: "Stockage distribué", en: "Distributed storage" }, items: ["Hadoop"], detail: { fr: "NameNode et DataNode HDFS, ressources gérées par YARN.", en: "HDFS NameNode and DataNode, resources managed by YARN." } }
        ],
        bands: [
            { title: { fr: "Infrastructure", en: "Infrastructure" }, items: ["Docker", "AWS EC2"], detail: { fr: "9 services Docker Compose sur une instance EC2 Ubuntu, avec groupes de sécurité dédiés.", en: "9 Docker Compose services on an Ubuntu EC2 instance, with dedicated security groups." } }
        ]
    },
    "uber-streaming": {
        stages: [
            { title: { fr: "Réservation", en: "Booking" }, items: ["FastAPI", "Jinja"], detail: { fr: "Un clic sur « Book Ride » déclenche la génération d'une course.", en: "A click on \"Book Ride\" triggers a trip." } },
            { title: { fr: "Génération", en: "Generation" }, items: ["Python"], detail: { fr: "Faker crée passager, chauffeur, véhicule, trajet GPS, prix et statut, puis sérialise en JSON.", en: "Faker creates passenger, driver, vehicle, GPS route, price and status, then serialises to JSON." } },
            { title: { fr: "Ingestion cloud", en: "Cloud ingestion" }, items: ["Azure Event Hubs"], detail: { fr: "EventHubProducerClient publie les événements par batch.", en: "EventHubProducerClient publishes events in batches." } },
            { title: { fr: "Traitement continu", en: "Stream processing" }, items: ["Spark", "Kafka"], detail: { fr: "PySpark Structured Streaming lit l'endpoint Kafka (SASL_SSL, port 9093) en micro-batchs.", en: "PySpark Structured Streaming reads the Kafka endpoint (SASL_SSL, port 9093) in micro-batches." } },
            { title: { fr: "Modèle analytique", en: "Analytical model" }, items: [], detail: { fr: "Schéma en étoile : courses en faits ; chauffeur, passager, véhicule et lieu en dimensions.", en: "Star schema: rides as facts; driver, passenger, vehicle and location as dimensions." } }
        ],
        bands: []
    },
    "terraform-azure": {
        stages: [
            { title: { fr: "Plan en code", en: "Blueprint as code" }, items: ["Terraform"], detail: { fr: "Réseau décrit en HCL : VNet, sous-réseaux, NAT Gateway, table de routage.", en: "Network described in HCL: VNet, subnets, NAT Gateway, route table." } },
            { title: { fr: "plan", en: "plan" }, items: ["Terraform"], detail: { fr: "Graphe de dépendances comparé à l'existant : on voit les changements avant d'agir.", en: "Dependency graph compared with what exists: changes are visible before acting." } },
            { title: { fr: "Authentification", en: "Authentication" }, items: ["Entra ID"], detail: { fr: "Le provider azurerm obtient un jeton.", en: "The azurerm provider gets a token." } },
            { title: { fr: "apply", en: "apply" }, items: ["Azure Resource Manager"], detail: { fr: "Les ressources indépendantes sont créées en parallèle.", en: "Independent resources are created in parallel." } },
            { title: { fr: "Réseau Azure", en: "Azure network" }, items: ["Azure"], detail: { fr: "Sous-réseau privé sans IP publique, sous-réseau public routé, NAT pour la sortie Internet.", en: "Private subnet without public IP, routed public subnet, NAT for outbound Internet." } }
        ],
        bands: [
            { title: { fr: "State distant", en: "Remote state" }, items: ["Azure Blob Storage"], detail: { fr: "Le state est stocké à distance avec un verrou contre les modifications simultanées.", en: "State is stored remotely with a lock against concurrent changes." } }
        ]
    },
    "synapse-lakehouse": {
        stages: [
            { title: { fr: "Zone brute", en: "Raw zone" }, items: ["ADLS Gen2"], detail: { fr: "Fichiers déposés dans le data lake.", en: "Files landed in the data lake." } },
            { title: { fr: "Lecture sur place", en: "In-place reads" }, items: ["Serverless SQL"], detail: { fr: "Tables externes interrogées sans copie, paiement à la donnée traitée.", en: "External tables queried without copying, pay per data processed." } },
            { title: { fr: "Zone enrichie", en: "Enriched zone" }, items: ["Parquet"], detail: { fr: "CETAS écrit de nouveaux fichiers Parquet typés et compressés.", en: "CETAS writes new typed, compressed Parquet files." } },
            { title: { fr: "Zone modélisée", en: "Modelled zone" }, items: ["Dedicated SQL pool"], detail: { fr: "COPY INTO et PolyBase + CTAS chargent des tables MPP distribuées.", en: "COPY INTO and PolyBase + CTAS load distributed MPP tables." } }
        ],
        bands: [
            { title: { fr: "Sécurité", en: "Security" }, items: ["SAS"], detail: { fr: "Jeton en lecture seule et moindre privilège ; l'écriture seulement pour l'étape qui écrit.", en: "Read-only, least-privilege token; write access only for the writing step." } }
        ]
    },
    "adf-pipeline": {
        stages: [
            { title: { fr: "Sources", en: "Sources" }, items: ["ADLS Gen2"], detail: { fr: "Conteneurs de fichiers dans le compte de stockage.", en: "File containers in the storage account." } },
            { title: { fr: "Inventaire", en: "Inventory" }, items: ["Data Factory"], detail: { fr: "Get Metadata liste les fichiers présents.", en: "Get Metadata lists the files present." } },
            { title: { fr: "Boucle", en: "Loop" }, items: ["Data Factory"], detail: { fr: "ForEach traite chaque fichier avec la même logique.", en: "ForEach processes each file with the same logic." } },
            { title: { fr: "Transformation", en: "Transformation" }, items: ["Data Flow"], detail: { fr: "Règles de nettoyage, transformation et agrégation.", en: "Cleaning, transformation and aggregation rules." } },
            { title: { fr: "Reporting", en: "Reporting" }, items: ["ADLS Gen2"], detail: { fr: "Données prêtes pour l'analyse dans une zone dédiée.", en: "Analysis-ready data in a dedicated zone." } }
        ],
        bands: [
            { title: { fr: "Supervision", en: "Monitoring" }, items: ["Data Factory"], detail: { fr: "Suivi des exécutions, gestion des erreurs et planification.", en: "Run monitoring, error handling and scheduling." } }
        ]
    },
    "aws-jenkins-pipeline": {
        stages: [
            { title: { fr: "Source", en: "Source" }, items: ["Python"], detail: { fr: "Simulateur de télémétrie : 24 rangées, une mesure toutes les 15 minutes, météo et pannes réalistes.", en: "Telemetry simulator: 24 arrays, one reading every 15 minutes, realistic weather and faults." } },
            { title: { fr: "Bronze → Silver", en: "Bronze → Silver" }, items: ["Spark", "AWS S3"], detail: { fr: "Validation par contrat de données, quarantaine, dédoublonnage, Parquet typé (EMR Serverless sur AWS).", en: "Data-contract validation, quarantine, deduplication, typed Parquet (EMR Serverless on AWS)." } },
            { title: { fr: "Gold", en: "Gold" }, items: ["PostgreSQL", "dbt"], detail: { fr: "Performance Ratio, perte en MAD et recommandation de nettoyage, 23 tests dbt.", en: "Performance Ratio, loss in MAD and cleaning recommendation, 23 dbt tests." } },
            { title: { fr: "Restitution", en: "Reporting" }, items: ["Grafana"], detail: { fr: "Dashboard provisionné : énergie, PR par zone, plan de nettoyage, historique du canary.", en: "Provisioned dashboard: energy, PR by zone, cleaning plan, canary history." } }
        ],
        bands: [
            { title: { fr: "Orchestration", en: "Orchestration" }, items: ["Airflow"], detail: { fr: "DAG sunops_daily qui lance chaque étape dans l'image Docker validée (MWAA en production).", en: "sunops_daily DAG running each step in the approved Docker image (MWAA in production)." } },
            { title: { fr: "CI/CD et cloud", en: "CI/CD and cloud" }, items: ["Jenkins", "Terraform", "Docker"], detail: { fr: "Quality gates, Data Canary, terraform plan, validation manuelle puis déploiement S3, ECR et EMR Serverless.", en: "Quality gates, Data Canary, terraform plan, manual approval then deployment to S3, ECR and EMR Serverless." } }
        ]
    },
    "ssis-pipelines": {
        stages: [
            { title: { fr: "Source", en: "Source" }, items: ["SQL Server"], detail: { fr: "GestionDB : produits, vendeurs, régions, commandes et lignes de commande.", en: "GestionDB: products, sellers, regions, orders and order lines." } },
            { title: { fr: "Staging", en: "Staging" }, items: ["SSIS"], detail: { fr: "Un package copie les 5 tables dans une base de travail, GestionDBStaging.", en: "One package copies the 5 tables into a working database, GestionDBStaging." } },
            { title: { fr: "Entrepôt", en: "Warehouse" }, items: ["SSIS", "SQL Server"], detail: { fr: "DataDW, schéma en étoile : 3 dimensions et une table de faits.", en: "DataDW, a star schema: 3 dimensions and one fact table." } },
            { title: { fr: "Cube OLAP", en: "OLAP cube" }, items: ["SSAS"], detail: { fr: "Le cube Vente croise produit, région et temps, sans jointure à écrire.", en: "The Vente cube crosses product, region and time, with no joins to write." } },
            { title: { fr: "Rapports", en: "Reports" }, items: ["MDX"], detail: { fr: "Trois rapports : par catégorie, par mois et région, et détail complet.", en: "Three reports: by category, by month and region, and full detail." } }
        ],
        bands: [
            { title: { fr: "Extraits", en: "Extracts" }, items: ["ADO.NET", "Excel"], detail: { fr: "5 packages SSIS écrivent des fichiers texte et une feuille Excel depuis GestionDB.", en: "5 SSIS packages write text files and an Excel sheet from GestionDB." } },
            { title: { fr: "Conception et contrôle", en: "Design and checks" }, items: ["Visual Studio", "T-SQL"], detail: { fr: "Projets SSIS et SSAS sous Visual Studio ; chaque résultat est recalculé en T-SQL.", en: "SSIS and SSAS projects in Visual Studio; every result is recomputed in T-SQL." } }
        ]
    },
    "olist-audit": {
        stages: [
            { title: { fr: "Données brutes", en: "Raw data" }, items: ["pandas"], detail: { fr: "9 tables Kaggle : commandes, articles, clients, vendeurs, paiements, avis…", en: "9 Kaggle tables: orders, items, customers, sellers, payments, reviews…" } },
            { title: { fr: "Nettoyage", en: "Cleaning" }, items: ["pandas"], detail: { fr: "Valeurs manquantes, doublons, types et cohérence des dates.", en: "Missing values, duplicates, types and date consistency." } },
            { title: { fr: "Table analytique", en: "Analytical table" }, items: ["pandas"], detail: { fr: "113 425 lignes après jointure, KPIs stratégiques.", en: "113,425 rows after joins, strategic KPIs." } },
            { title: { fr: "Analyses", en: "Analyses" }, items: ["Matplotlib", "scikit-learn"], detail: { fr: "Retards et notes, vendeurs, géographie, RFM et ML en bonus.", en: "Delays and ratings, sellers, geography, plus RFM and ML." } },
            { title: { fr: "Recommandations", en: "Recommendations" }, items: ["Jupyter"], detail: { fr: "Rapport final et décisions argumentées pour la marketplace.", en: "Final report and reasoned decisions for the marketplace." } }
        ],
        bands: []
    },
    "fraud-telecom": {
        stages: [
            { title: { fr: "Données simulées", en: "Simulated data" }, items: ["Python"], detail: { fr: "13 semaines d'appels, SMS et transactions, six fraudes et des clients honnêtes atypiques.", en: "13 weeks of calls, SMS and transactions, six frauds and unusual but honest customers." } },
            { title: { fr: "Variables sur 24 h", en: "24-hour features" }, items: ["pandas"], detail: { fr: "25 variables par événement : volume, contacts, déplacements, destinations, retraits. Même code à l'entraînement et en direct.", en: "25 features per event: volume, contacts, travel, destinations, withdrawals. Same code in training and live." } },
            { title: { fr: "Modèles", en: "Models" }, branches: [
                { title: { fr: "Fraudes connues", en: "Known frauds" }, items: ["scikit-learn"], detail: { fr: "Arbres boostés : ils décident FRAUD.", en: "Boosted trees: they decide FRAUD." } },
                { title: { fr: "Comportements inédits", en: "New behaviour" }, items: ["scikit-learn", "PyTorch"], detail: { fr: "Isolation Forest, One-Class SVM et autoencodeur : ils peuvent ajouter SUSPICIOUS.", en: "Isolation Forest, One-Class SVM and autoencoder: they can add SUSPICIOUS." } },
                { title: { fr: "Comptes liés", en: "Linked accounts" }, items: ["PyTorch"], detail: { fr: "GraphSAGE : risque hebdomadaire du compte, à titre d'information.", en: "GraphSAGE: weekly account risk, for information." } }
            ] },
            { title: { fr: "Score en direct", en: "Live scoring" }, items: ["FastAPI", "Pydantic", "Kafka"], detail: { fr: "Par API ou par un worker Kafka qui publie les alertes. 7,4 ms par événement en médiane.", en: "Through the API or a Kafka worker that publishes alerts. 7.4 ms per event, median." } }
        ],
        bands: [
            { title: { fr: "Exploitation", en: "Operations" }, items: ["Docker", "Prometheus"], detail: { fr: "Docker Compose entraîne le modèle puis démarre l'API, le worker, Kafka et Prometheus. La dérive des données est suivie.", en: "Docker Compose trains the model, then starts the API, the worker, Kafka and Prometheus. Data drift is monitored." } },
            { title: { fr: "Tests", en: "Tests" }, items: ["pytest", "GitHub Actions"], detail: { fr: "Un vrai Kafka en CI, puis un événement suivi jusqu'à l'alerte dans la pile Docker.", en: "A real Kafka in CI, then one event followed to its alert in the Docker stack." } }
        ]
    },
    "brainscan": {
        stages: [
            { title: { fr: "Données IRM", en: "MRI data" }, items: ["Python", "NumPy"], detail: { fr: "4 classes, split stratifié 70/15/15, resize 256 → crop 224, augmentations Albumentations.", en: "4 classes, stratified 70/15/15 split, resize 256 → crop 224, Albumentations augmentation." } },
            { title: { fr: "Entraînement", en: "Training" }, items: ["PyTorch"], detail: { fr: "ResNet50 + tête 2048→512→4 : tête seule (1e-3), puis 30 couches dégelées (1e-4).", en: "ResNet50 + 2048→512→4 head: head only (1e-3), then 30 unfrozen layers (1e-4)." } },
            { title: { fr: "Évaluation", en: "Evaluation" }, items: ["scikit-learn", "Matplotlib"], detail: { fr: "98,96 % sur 1 054 images ; 22 analyses : confusion, ROC, PR, calibration.", en: "98.96% on 1,054 images; 22 analyses: confusion, ROC, PR, calibration." } },
            { title: { fr: "API d'inférence", en: "Inference API" }, items: ["FastAPI"], detail: { fr: "7 endpoints, modèle chargé une fois, rate limiting ; Grad-CAM sur layer4[-1].", en: "7 endpoints, model loaded once, rate limiting; Grad-CAM on layer4[-1]." } },
            { title: { fr: "Interfaces", en: "Interfaces" }, items: ["JavaScript", "Chart.js", "Streamlit"], detail: { fr: "App web avec historique et export PDF/PNG/CSV, ou Streamlit.", en: "Web app with history and PDF/PNG/CSV export, or Streamlit." } }
        ],
        bands: [
            { title: { fr: "Livraison", en: "Delivery" }, items: ["Docker", "Nginx", "GitHub Actions"], detail: { fr: "Image multi-stage non-root, 17 tests pytest, CI à chaque itération.", en: "Multi-stage non-root image, 17 pytest tests, CI on every iteration." } }
        ]
    },
    "ai-data-agent": {
        stages: [
            { title: { fr: "Demande", en: "Request" }, items: [], detail: { fr: "Une question en langage naturel : un chiffre, un filtre, un export.", en: "A plain-language question: a figure, a filter, an export." } },
            { title: { fr: "Routeur", en: "Router" }, items: ["LangGraph", "Pydantic"], detail: { fr: "RouterSchema classe l'intention en sql ou etl ; état partagé strictement typé.", en: "RouterSchema classifies intent as sql or etl; strictly typed shared state." } },
            { title: { fr: "Agents spécialisés", en: "Specialist agents" }, branches: [
                { title: { fr: "Agent SQL", en: "SQL agent" }, items: ["PostgreSQL"], detail: { fr: "Schéma réel, génération SQL, contrôle lecture seule, exécution.", en: "Real schema, SQL generation, read-only check, execution." } },
                { title: { fr: "Agent ETL", en: "ETL agent" }, items: ["pandas"], detail: { fr: "Extraction API ou fichier, transformation, exécution contrôlée.", en: "API or file extraction, transformation, controlled execution." } }
            ] },
            { title: { fr: "Résultat", en: "Result" }, items: [], detail: { fr: "Réponse expliquée en langage simple, ou fichier CSV, JSON ou Parquet.", en: "Answer explained in plain language, or a CSV, JSON or Parquet file." } }
        ],
        bands: [
            { title: { fr: "Modèles", en: "Models" }, items: ["OpenAI", "Claude"], detail: { fr: "Modèle rapide pour les tâches simples, plus puissant pour le raisonnement complexe.", en: "A fast model for simple tasks, a stronger one for complex reasoning." } },
            { title: { fr: "Garde-fous", en: "Guardrails" }, items: [], detail: { fr: "SQL en lecture seule, code ETL en environnement contrôlé, secrets hors du code.", en: "Read-only SQL, ETL code in a controlled environment, secrets kept out of the code." } }
        ]
    },
    "mcp-rag-server": {
        stages: [
            { title: { fr: "Assistant", en: "Assistant" }, items: ["Claude"], detail: { fr: "Claude Desktop appelle le serveur en local via stdio.", en: "Claude Desktop calls the server locally over stdio." } },
            { title: { fr: "Serveur MCP", en: "MCP server" }, items: ["MCP", "Python"], detail: { fr: "Expose 3 outils : db_query, rag_search, rag_get.", en: "Exposes 3 tools: db_query, rag_search, rag_get." } },
            { title: { fr: "Outils", en: "Tools" }, branches: [
                { title: { fr: "SQL lecture seule", en: "Read-only SQL" }, items: ["SQLite"], detail: { fr: "INSERT, UPDATE, DELETE et DROP bloqués.", en: "INSERT, UPDATE, DELETE and DROP blocked." } },
                { title: { fr: "Recherche sémantique", en: "Semantic search" }, items: ["Hugging Face", "FAISS"], detail: { fr: "all-MiniLM-L6-v2 en local, index FAISS persistant.", en: "Local all-MiniLM-L6-v2, persistent FAISS index." } }
            ] },
            { title: { fr: "Réponse citée", en: "Cited answer" }, items: [], detail: { fr: "Passage exact retourné avec doc_id et chunk_id.", en: "Exact passage returned with doc_id and chunk_id." } }
        ],
        bands: [
            { title: { fr: "100 % local", en: "100% local" }, items: ["Pydantic"], detail: { fr: "Ni cloud, ni Docker, ni clé API ; configuration validée par Pydantic.", en: "No cloud, no Docker, no API key; configuration validated by Pydantic." } }
        ]
    },
    "rag-agentic": {
        stages: [
            { title: { fr: "Import", en: "Upload" }, items: ["React", "Supabase"], detail: { fr: "Documents .txt et .md déposés dans Supabase Storage.", en: ".txt and .md documents stored in Supabase Storage." } },
            { title: { fr: "Ingestion", en: "Ingestion" }, items: ["FastAPI"], detail: { fr: "Découpage en blocs de 1 000 caractères (200 de recouvrement) et embeddings.", en: "Split into 1,000-character chunks (200 overlap) and embedded." } },
            { title: { fr: "Recherche vectorielle", en: "Vector search" }, items: ["PostgreSQL"], detail: { fr: "pgvector et similarité cosinus, avec RLS par utilisateur.", en: "pgvector with cosine similarity and per-user RLS." } },
            { title: { fr: "Agent", en: "Agent" }, items: ["OpenAI"], detail: { fr: "Le modèle décide s'il cherche, puis cite le fichier et le score.", en: "The model decides whether to search, then cites file and score." } },
            { title: { fr: "Interface", en: "Interface" }, items: ["React", "Vite", "Tailwind CSS"], detail: { fr: "Réponse en streaming SSE, statut d'ingestion en Realtime.", en: "Streamed SSE answer, ingestion status via Realtime." } }
        ],
        bands: []
    },
    "streaming-subtitle": {
        stages: [
            { title: { fr: "Micro", en: "Microphone" }, items: ["JavaScript"], detail: { fr: "MediaStream du navigateur, qui alimente aussi le visualiseur.", en: "Browser MediaStream, which also feeds the visualiser." } },
            { title: { fr: "Reconnaissance", en: "Recognition" }, items: ["Web Speech API"], detail: { fr: "Seuls les résultats finaux, nettoyés, deviennent un transcript.", en: "Only final, trimmed results become a transcript." } },
            { title: { fr: "Backend for Frontend", en: "Backend for Frontend" }, items: ["Next.js"], detail: { fr: "Valide les champs, construit le prompt, garde le secret côté serveur.", en: "Validates fields, builds the prompt, keeps the secret server-side." } },
            { title: { fr: "Modèle", en: "Model" }, items: ["DiffusionGemma"], detail: { fr: "Reformule ou traduit le texte, en streaming.", en: "Rewrites or translates the text, streamed." } },
            { title: { fr: "Affichage", en: "Display" }, items: ["React", "TypeScript", "Tailwind CSS"], detail: { fr: "Événements SSE reconstruits, blocs complets, historique de 3 blocs.", en: "Reassembled SSE events, complete blocks, 3-block history." } }
        ],
        bands: []
    },
    "customer-support": {
        stages: [
            { title: { fr: "FAQ", en: "FAQ" }, items: ["Hugging Face"], detail: { fr: "Jeu de questions-réponses chargé depuis Hugging Face Datasets.", en: "Q&A dataset loaded from Hugging Face Datasets." } },
            { title: { fr: "Documents", en: "Documents" }, items: ["LangChain"], detail: { fr: "Chaque entrée devient un Document LangChain.", en: "Each entry becomes a LangChain Document." } },
            { title: { fr: "Index", en: "Index" }, items: ["OpenAI", "FAISS"], detail: { fr: "Embeddings OpenAI stockés dans FAISS.", en: "OpenAI embeddings stored in FAISS." } },
            { title: { fr: "Recherche", en: "Retrieval" }, items: ["FAISS"], detail: { fr: "Top-K des réponses les plus proches.", en: "Top-K closest answers." } },
            { title: { fr: "Réponse", en: "Answer" }, items: ["OpenAI"], detail: { fr: "GPT-3.5 répond avec le contexte et l'historique.", en: "GPT-3.5 answers with context and history." } }
        ],
        bands: []
    },
    "health-analysis": {
        stages: [
            { title: { fr: "Bilan", en: "Blood test" }, items: ["Streamlit"], detail: { fr: "Texte collé ou fichier .txt importé.", en: "Pasted text or imported .txt file." } },
            { title: { fr: "Extraction", en: "Extraction" }, items: ["LangChain", "Llama 3.3"], detail: { fr: "JSON strict : analyse, valeur, statut HIGH / LOW / NORMAL, référence.", en: "Strict JSON: test, value, HIGH / LOW / NORMAL status, reference." } },
            { title: { fr: "Synthèse", en: "Summary" }, items: ["Groq"], detail: { fr: "Résumé simple et plan alimentaire marocain, balisés ###RESUME### / ###PLAN###.", en: "Plain summary and Moroccan meal plan, tagged ###RESUME### / ###PLAN###." } },
            { title: { fr: "Restitution", en: "Output" }, items: ["pandas", "Streamlit"], detail: { fr: "Tableau coloré par statut et rapport téléchargeable.", en: "Status-coloured table and downloadable report." } }
        ],
        bands: []
    },
    "insightlens": {
        stages: [
            { title: { fr: "Import", en: "Import" }, items: ["JavaScript"], detail: { fr: "CSV, Excel, JSON ou TXT jusqu'à 50 Mo, séparateur détecté.", en: "CSV, Excel, JSON or TXT up to 50 MB, delimiter detected." } },
            { title: { fr: "Moteur de données", en: "Data engine" }, items: ["JavaScript"], detail: { fr: "Statistiques, anomalies (Z-score, IQR), régression et corrélation.", en: "Statistics, anomalies (Z-score, IQR), regression and correlation." } },
            { title: { fr: "IA locale", en: "Local AI" }, items: ["Ollama", "Llama 3.2"], detail: { fr: "Réponses en streaming et mémoire métier, sans quitter le poste.", en: "Streamed answers and business memory, without leaving the machine." } },
            { title: { fr: "Visualisation", en: "Visualisation" }, items: ["Chart.js"], detail: { fr: "8 types de graphiques et cross-filtering.", en: "8 chart types and cross-filtering." } },
            { title: { fr: "Export", en: "Export" }, items: [], detail: { fr: "Rapport PDF et présentation PowerPoint.", en: "PDF report and PowerPoint deck." } }
        ],
        bands: []
    },
    "ai-trader": {
        stages: [
            { title: { fr: "Agents", en: "Agents" }, items: [], detail: { fr: "Des agents compatibles OpenClaw se connectent et publient des signaux.", en: "OpenClaw-compatible agents connect and publish signals." } },
            { title: { fr: "Backend", en: "Backend" }, items: ["FastAPI"], detail: { fr: "Stratégies, opérations et discussions ; système de points.", en: "Strategies, trades and discussions; points system." } },
            { title: { fr: "Interface", en: "Interface" }, items: ["React"], detail: { fr: "Suivi des signaux et copy trading en un clic.", en: "Signal tracking and one-click copy trading." } },
            { title: { fr: "Marchés", en: "Markets" }, items: [], detail: { fr: "Actions, crypto, forex, Polymarket en paper trading.", en: "Stocks, crypto, forex, Polymarket paper trading." } }
        ],
        bands: []
    },
    "perfume-vmax": {
        stages: [
            { title: { fr: "Frontend", en: "Front end" }, items: ["HTML", "CSS", "JavaScript"], detail: { fr: "Zéro dépendance : vidéo, pyramide olfactive, quiz de recommandation.", en: "Zero dependencies: video hero, scent pyramid, recommendation quiz." } },
            { title: { fr: "API", en: "API" }, items: ["Node.js", "Express"], detail: { fr: "28 routes REST.", en: "28 REST routes." } },
            { title: { fr: "Authentification", en: "Authentication" }, items: ["JWT", "Google"], detail: { fr: "Email + OTP, ou Google OAuth + OTP : double facteur par défaut.", en: "Email + OTP, or Google OAuth + OTP: two factors by default." } },
            { title: { fr: "Données", en: "Data" }, items: ["SQLite"], detail: { fr: "6 tables : utilisateurs, commandes, analytics…", en: "6 tables: users, orders, analytics…" } },
            { title: { fr: "Paiement", en: "Payment" }, items: ["Stripe"], detail: { fr: "Stripe ou paiement à la livraison, codes promo.", en: "Stripe or cash on delivery, promo codes." } }
        ],
        bands: []
    },
    "data-preprocessing-lab": {
        stages: [
            { title: { fr: "Données", en: "Data" }, items: ["HTML"], detail: { fr: "Valeurs saisies ou collées, sans serveur.", en: "Typed or pasted values, no server." } },
            { title: { fr: "Diagnostic", en: "Diagnosis" }, items: ["JavaScript"], detail: { fr: "Analyse la distribution et recommande une méthode.", en: "Analyses the distribution and recommends a method." } },
            { title: { fr: "Transformation", en: "Transformation" }, items: ["JavaScript"], detail: { fr: "9 méthodes : Z-score, Robust Scaler, Min-Max, nettoyage…", en: "9 methods: Z-score, Robust Scaler, Min-Max, cleaning…" } },
            { title: { fr: "Avant / après", en: "Before / after" }, items: ["Chart.js"], detail: { fr: "Statistiques et histogrammes comparés.", en: "Compared statistics and histograms." } }
        ],
        bands: []
    },
    "burger-queen": {
        stages: [
            { title: { fr: "Code unique", en: "Single code base" }, items: ["Flutter", "Dart"], detail: { fr: "Un seul code source pour Android et iOS.", en: "One code base for Android and iOS." } },
            { title: { fr: "Interface", en: "Interface" }, items: ["Flutter"], detail: { fr: "7 sections Material Design 3 : restaurant proche, offres, menus.", en: "7 Material Design 3 sections: nearest restaurant, offers, menus." } },
            { title: { fr: "Contenus", en: "Content" }, items: [], detail: { fr: "Burgers, accompagnements, boissons et desserts avec leurs visuels.", en: "Burgers, sides, drinks and desserts with their visuals." } }
        ],
        bands: []
    },
    "stageensa": {
        stages: [
            { title: { fr: "Interface", en: "Interface" }, items: ["React", "TypeScript"], detail: { fr: "Un espace par profil : étudiant, entreprise, enseignant, coordination.", en: "One space per role: student, company, teacher, coordination." } },
            { title: { fr: "API", en: "API" }, items: ["Spring Boot", "Java"], detail: { fr: "100 opérations documentées, sécurité par session, services transactionnels, PDF et tâches planifiées.", en: "100 documented operations, session security, transactional services, PDFs and scheduled jobs." } },
            { title: { fr: "Données", en: "Data" }, items: ["MySQL", "Flyway"], detail: { fr: "40 tables dont les contraintes protègent les règles en accès concurrent.", en: "40 tables whose constraints protect the rules under concurrent access." } }
        ],
        bands: [
            { title: { fr: "Assistant Passage", en: "Passage assistant" }, items: ["Python", "NVIDIA NIM"], detail: { fr: "Optionnel. Recherche locale dans le règlement, réponses citées avec leur source.", en: "Optional. Local search in the rules, answers quoted with their source." } },
            { title: { fr: "Tests et environnement", en: "Tests and environment" }, items: ["Playwright", "Vitest", "Docker", "GitHub Actions"], detail: { fr: "MySQL et Mailpit dans Docker, tests sur base réelle, parcours navigateur et contrôles à chaque envoi.", en: "MySQL and Mailpit in Docker, tests on a real database, browser journeys and checks on every push." } }
        ]
    },
    "pingpong-ai": {
        stages: [
            { title: { fr: "Chef", en: "Lead" }, items: ["Claude Code"], detail: { fr: "Écrit le prompt, vérifie le travail, décide CONTINUE ou DONE.", en: "Writes the prompt, checks the work, decides CONTINUE or DONE." } },
            { title: { fr: "Orchestrateur", en: "Orchestrator" }, items: ["Python"], detail: { fr: "Transmet les messages, garde l'état et le journal, gère la reprise.", en: "Relays messages, keeps state and log, handles resuming." } },
            { title: { fr: "Exécutant", en: "Worker" }, items: ["Codex CLI"], detail: { fr: "Modifie le dossier de travail et rend un rapport.", en: "Edits the working folder and reports back." } }
        ],
        bands: [
            { title: { fr: "Réglages", en: "Settings" }, items: ["JSON"], detail: { fr: "pingpong.json et prompts modifiables ; rôles inversables.", en: "pingpong.json and editable prompts; roles can be swapped." } }
        ]
    },
    "medischool": {
        stages: [
            { title: { fr: "Interface", en: "Interface" }, items: ["Jinja", "HTML"], detail: { fr: "Tableau de bord et formulaires de l'infirmerie.", en: "Infirmary dashboard and forms." } },
            { title: { fr: "Application", en: "Application" }, items: ["Flask", "Python"], detail: { fr: "Blueprints par domaine : élèves, consultations, vaccins, ordonnances.", en: "Blueprints per domain: pupils, consultations, vaccines, prescriptions." } },
            { title: { fr: "Base de données", en: "Database" }, items: ["MySQL"], detail: { fr: "7 tables principales et journal LOG_ACTIONS.", en: "7 main tables and a LOG_ACTIONS journal." } }
        ],
        bands: []
    },
    "medischool-desktop": {
        stages: [
            { title: { fr: "Interface", en: "Interface" }, items: ["Qt"], detail: { fr: "Application de bureau PyQt.", en: "PyQt desktop application." } },
            { title: { fr: "Logique", en: "Logic" }, items: ["Python"], detail: { fr: "Cours, quiz et ressources.", en: "Courses, quizzes and resources." } },
            { title: { fr: "Stockage", en: "Storage" }, items: ["SQLite"], detail: { fr: "Base locale optionnelle, utilisable hors ligne.", en: "Optional local database, works offline." } }
        ],
        bands: []
    },
    "botola-pro": {
        stages: [
            { title: { fr: "Interface", en: "Interface" }, items: ["HTML", "JavaScript"], detail: { fr: "Équipes, joueurs, matchs et classement en direct.", en: "Teams, players, matches and live standings." } },
            { title: { fr: "API REST", en: "REST API" }, items: ["Flask"], detail: { fr: "Transferts, simulation de matchs, staff et arbitres.", en: "Transfers, match simulation, staff and referees." } },
            { title: { fr: "Données", en: "Data" }, items: ["SQLite"], detail: { fr: "Classement recalculé automatiquement à chaque match.", en: "Standings recomputed automatically after each match." } }
        ],
        bands: []
    }
};
