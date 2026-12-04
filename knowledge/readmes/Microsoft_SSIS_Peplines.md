# Business Intelligence avec SQL Server

Une entreprise enregistre ses ventes dans une base de données. Comment savoir **ce qui se vend, où et quand** ?

Ce dépôt y répond en quatre travaux pratiques, du premier `CREATE TABLE` jusqu'au cube OLAP. Chaque TP ajoute un maillon à la même chaîne, avec les mêmes données.

## La chaîne complète

Schéma : GestionDB, staging, DataDW, cube Vente et rapports, avec le TP qui réalise chaque passage.

## Une vente suivie de bout en bout

Schéma : La vente d'un ordinateur portable à 7 200, depuis GestionDB jusqu'au cube.

La même vente change de forme à chaque étape, mais jamais de montant.

## Les résultats

Schéma : Ventes 2025 par mois et par catégorie : l'informatique domine, sauf en février.

<details>
<summary><b>Voir les chiffres dans un tableau</b></summary>

| Catégorie | Janvier | Février | Mars | Total | Part |
|---|---:|---:|---:|---:|---:|
| Informatique | 12 090 | 7 560 | 17 550 | **37 200** | 67,8 % |
| Mobilier | 2 400 | 8 600 | 5 100 | **16 100** | 29,3 % |
| Fournitures | 415 | 845 | 304 | **1 564** | 2,9 % |
| **Total** | **14 905** | **17 005** | **22 954** | **54 864** | **100 %** |

</details>

## Compétences mises en pratique

- **Modélisation décisionnelle** : faits, mesures, dimensions, hiérarchies, étoile et flocon.
- **ETL avec SSIS** : tri, fractionnement conditionnel, agrégation, jointure, colonnes dérivées.
- **Entrepôt de données** : base de staging, construction des clés, chargement relançable sans doublon.
- **OLAP avec SSAS** : dimensions, cube, déploiement, traitement, requêtes MDX.
- **Contrôle qualité** : résultats recalculés en SQL et comparés à chaque étape.

## TP1 : Modélisation et SQL

**L'idée :** avant d'analyser des ventes, il faut décider *quoi mesurer* et *selon quels axes*. Ce TP apprend à dessiner ce modèle, puis crée les deux bases utilisées dans les TP suivants.

📄 [Rapport complet (PDF)](Rapport_TP1.pdf)

### Vue d'ensemble

Schéma : Quatre questions de modélisation, puis deux bases : GestionDB et DataDW.

| Partie | Ce qu'on fait | Résultat |
|---|---|---|
| **Modéliser** | Traduire quatre besoins métier en schémas | Cinq modèles en étoile, un modèle en flocon |
| **Créer** | Écrire la base de gestion et ses données | `GestionDB`, 5 tables et 60 lignes |
| **Interroger** | Compter les commandes, calculer les montants | Un total de **54 864** |
| **Préparer** | Créer la structure de l'entrepôt | `DataDW`, 4 tables vides, remplies au [TP3](../TP3_SSIS_DataWarehouse/README.md) |

> Les schémas des quatre exercices sont les solutions proposées dans le rapport.

### Exercices de modélisation en étoile et en flocon

#### Exercice 1 : ventes de vaisselle jetable

**Le besoin :** observer les ventes dans des lieux de distribution répartis dans plusieurs villes.

Schéma : Schéma en étoile : FAIT_VENTES entouré de DIM_LIEU, DIM_PERIODE et DIM_TYPE_ARTICLE.

La table de faits ne contient que deux sortes de colonnes : des **clés** vers les dimensions et des **mesures**. Tout ce qui décrit un lieu ou une période reste dans sa dimension.

#### Exercice 2 : restauration rapide

**Le besoin :** mesurer la quantité vendue et le bénéfice par jour, par restaurant et par aliment, puis regrouper par mois, année, ville ou pays.

Schéma : Le même modèle en étoile et en flocon.

| Critère | Étoile | Flocon |
|---|---|---|
| Tables | Une par axe | Une par niveau de hiérarchie |
| Répétitions | Le pays est répété pour chaque restaurant | Le pays est stocké une seule fois |
| Requêtes | Peu de jointures | Une jointure de plus par niveau |

#### Exercice 3 : entrepôt Chausséria

**Le besoin :** compter les paires vendues par mois, magasin et modèle, puis ajouter le genre, la pointure et la couleur.

Schéma : Trois axes de départ, trois axes ajoutés, et le tableau des ventes par magasin et par modèle.

Ajouter un critère revient à ajouter une dimension et une clé dans la table de faits. Les anciennes analyses restent possibles.

#### Exercice 4 : agence de voyage

**Le besoin :** analyser le nombre et le montant des ventes selon huit critères.

Schéma : Schéma en étoile à huit critères, dont deux dates.

La date d'achat et la date de départ ont les mêmes attributs. Une seule table `DIM_DATE` suffit, reliée **deux fois** à la table de faits.

### La base de gestion GestionDB

Schéma : Schéma de GestionDB : Vendeur, Region, Commande, Produit et LigneCommande.

Cette base enregistre les ventes au quotidien. Ses contraintes protègent les données :

| Contrainte | Ce qu'elle empêche |
|---|---|
| Clé primaire (`ord_id`, `prod_id`) | Le même produit deux fois dans une commande |
| Clés étrangères | Une ligne sans commande ou sans produit |
| `CHECK (quantity > 0)` | Une quantité nulle ou négative |
| `CHECK (unit_price >= 0)` | Un prix négatif |

Le montant n'est pas stocké. Il se calcule :

```sql
SELECT P.category, SUM(LC.quantity * LC.unit_price) AS Montant
FROM Produit AS P
JOIN LigneCommande AS LC ON P.prod_id = LC.prod_id
GROUP BY P.category;
```

### L'entrepôt DataDW

Schéma : Schéma en étoile de DataDW : FactVentes, DimProduit, DimRegion et DimTime.

| | `GestionDB` | `DataDW` |
|---|---|---|
| **Sert à** | Enregistrer | Analyser |
| **Forme** | Tables reliées en chaîne | Étoile |
| **Question type** | Que contient la commande 7 ? | Combien a-t-on vendu par région ? |
| **Jointures** | Jusqu'à quatre | Une par axe |

### Le piège du COUNT

Schéma : COUNT(ord_id) donne 9, COUNT(DISTINCT ord_id) donne 7.

Le premier résultat semblait correct : la requête s'exécutait sans erreur. C'est le **total** qui a révélé le problème : 9 + 6 + 5 = 20 commandes, alors que la base n'en contient que 10.

Avec `DISTINCT`, la somme donne 17 et non 10. C'est normal : une commande qui touche deux catégories est comptée une fois dans chacune.

> Le rapport décrit les scripts d'origine. Les versions de ce dossier intègrent les corrections qu'il signale.

### Vérifier les résultats

| Contrôle | Attendu | |
|----------|---------|---|
| Lignes de `Vendeur`, `Region`, `Produit`, `Commande` | 10 chacune | ✅ |
| Lignes de `LigneCommande` | 20 | ✅ |
| Commandes par catégorie | Informatique 7, Fournitures 5, Mobilier 5 | ✅ |
| Montant par catégorie | 37 200, 16 100 et 1 564 | ✅ |
| Total par catégorie, par employé et par date | 54 864 dans les trois cas | ✅ |

## TP2 : Premiers packages SSIS

**L'idée :** lire une base de données, transformer les lignes au passage et écrire le résultat dans des fichiers. C'est le principe de l'ETL (*Extract, Transform, Load*).

📄 [Rapport complet (PDF)](Rapport_TP2.pdf) · 🖼️ [Captures des exécutions](captures/)

Cinq packages **SQL Server Integration Services (SSIS)** qui lisent une même base opérationnelle, **GestionDB**, et produisent des fichiers plats et un classeur Excel. Chaque package introduit un composant ETL de plus : extraction, tri, routage conditionnel, agrégation, puis jointures par fusion.

Le projet a été réalisé dans le cadre du TP2 du module *Systèmes d'aide à la décision* (ENSA Khouribga, cycle ingénieur IID, 2e année). Tout est reproductible : ce dossier contient le projet Visual Studio, un script qui recrée la base source avec ses données exactes, les fichiers produits par chaque package et un script SQL qui calcule les résultats attendus.

### Vue d'ensemble

Schéma : Vue d'ensemble : GestionDB alimente 5 packages SSIS qui produisent 7 fichiers.

| # | Package | Composants du Data Flow | Lit | Produit |
|---|---------|-------------------------|-----|---------|
| 01 | `01_Extract_Produits_to_FlatFile.dtsx` | ADO.NET Source → Flat File Destination | `dbo.Produit` | `output/01_Produits.txt` |
| 02 | `02_Sort_Produits.dtsx` | ADO.NET Source → **Sort** → Flat File Destination | `dbo.Produit` | `output/02_Produits_tries.txt` |
| 03 | `03_ConditionalSplit_Categories.dtsx` | ADO.NET Source → **Conditional Split** → 3 × Flat File Destination | `dbo.Produit` | `output/03_Categorie_*.txt` (3 fichiers) |
| 04 | `04_Aggregate_Count_by_Category.dtsx` | ADO.NET Source → **Aggregate** → Flat File Destination | `dbo.Produit` | `output/04_Nb_produits_par_categorie.txt` |
| 05 | `05_MergeJoin_Regions_Employees.dtsx` | 3 × ADO.NET Source → 4 × **Sort** → 2 × **Merge Join** → **Excel Destination** | `dbo.Commande`, `dbo.Vendeur`, `dbo.Region` | `output/05_Regions_Employes.xlsx` |

Les cinq packages partagent un seul **gestionnaire de connexions de projet**, `GestionDB.conmgr` (ADO.NET, authentification Windows). Chaque package contient une seule *Tâche de flux de données* (Data Flow Task), et c'est dans ce flux que se trouve toute la logique.

### La base source GestionDB

Schéma : Schéma de GestionDB : Produit, Vendeur, Region, Commande, LigneCommande.

| Table | Lignes | Rôle | Utilisée par |
|-------|-------:|------|--------------|
| `Produit` | 10 | Catalogue : 4 produits *Informatique*, 3 *Mobilier*, 3 *Fournitures* | Packages 01 à 04 |
| `Vendeur` | 10 | Employés commerciaux (`E01` à `E10`) | Package 05 |
| `Region` | 10 | Régions du Maroc (`R01` Casablanca-Settat … `R10` Guelmim) | Package 05 |
| `Commande` | 10 | Une commande = un vendeur + une région + une date | Package 05 |
| `LigneCommande` | 20 | Détail des commandes (quantité, prix unitaire) | Aucun package de ce TP |

Toutes les colonnes texte sont en `NCHAR(n)`, c'est-à-dire **à longueur fixe**. Ce détail a des conséquences directes sur le package 03 (voir la [section 11](#11-le-piège-nchar-et-la-fonction-trim)).

Le script [`sql/00_create_GestionDB.sql`](sql/00_create_GestionDB.sql) recrée exactement ce schéma (clés primaires, 4 clés étrangères) et ces données. Il a été vérifié contre la base d'origine : 0 différence sur les colonnes, les types et les 60 lignes.

### Package 01 : extraction vers un fichier plat

Schéma : Package 01 : source ADO.NET vers destination Flat File.

Le « Hello World » de SSIS : lire une table et l'écrire telle quelle dans un fichier texte.

| Composant | Type | Configuration |
|-----------|------|---------------|
| `GestionDB_PRD_Tab` | ADO.NET Source | Connexion `GestionDB.conmgr`, mode *table ou vue*, table `"dbo"."Produit"` |
| `Destination de fichier plat` | Flat File Destination | Connexion `CN_FILE_TXT` : délimité par `,`, ligne d'en-tête, page de codes 1252 |

**Résultat** : [`output/01_Produits.txt`](output/01_Produits.txt), 1 ligne d'en-tête + 10 produits.

```text
prod_id,prod_name,category
P01       ,Ordinateur portable                    …,Informatique
P02       ,Souris sans fil                        …,Informatique
```

Les espaces après chaque valeur ne sont pas une erreur d'export : ils viennent des colonnes `NCHAR`, qui sont complétées jusqu'à leur longueur fixe.

### Package 02 : tri sur deux clés

Schéma : Package 02 : tri par catégorie croissante puis libellé décroissant.

| Composant | Type | Configuration |
|-----------|------|---------------|
| `GestionDB_PRD_Tab` | ADO.NET Source | `dbo.Produit` |
| `Trier` | Sort | Clé 1 : `category` **croissant**. Clé 2 : `prod_name` **décroissant** |
| `Destination de fichier plat` | Flat File Destination | `output/02_Produits_tries.txt`, sans ligne d'en-tête |

La position de la clé (1, 2) donne la priorité du tri ; le signe donne le sens (dans le XML du package, `-2` signifie « 2e clé, ordre décroissant »).

**Résultat** : les catégories apparaissent dans l'ordre alphabétique (Fournitures, Informatique, Mobilier) et, dans chaque catégorie, les libellés vont de Z à A.

| Équivalent SQL |
|----------------|
| `SELECT prod_id, prod_name, category FROM dbo.Produit ORDER BY category ASC, prod_name DESC;` |

> **À savoir** : *Sort* est un composant **bloquant**. Il doit recevoir toutes les lignes avant d'émettre la première. Sur de gros volumes, un `ORDER BY` dans la requête source est souvent préférable.

### Package 03 : Conditional Split par catégorie

Schéma : Package 03 : Conditional Split vers trois fichiers.

Le **Conditional Split** joue le rôle d'un `CASE WHEN` appliqué ligne par ligne : chaque condition crée une sortie, et chaque ligne part dans la **première** sortie dont la condition est vraie.

| Ordre | Sortie | Condition (expression SSIS) | Fichier | Lignes |
|------:|--------|-----------------------------|---------|-------:|
| 1 | Informatique | `TRIM(category) == "Informatique"` | `output/03_Categorie_Informatique.txt` | 4 |
| 2 | Mobilier | `TRIM(category) == "Mobilier"` | `output/03_Categorie_Mobilier.txt` | 3 |
| 3 | Fournitures | `TRIM(category) == "Fournitures"` | `output/03_Categorie_Fournitures.txt` | 3 |
| – | Sortie par défaut | toutes les autres lignes | non connectée | 0 |

Règles de syntaxe du langage d'expressions SSIS : `==` pour l'égalité, guillemets **doubles**, comparaison **sensible à la casse** (`"informatique"` ne correspond à rien). Les expressions sont prêtes à copier dans [`sql/conditional_split_expressions.txt`](sql/conditional_split_expressions.txt).

### Package 04 : Aggregate, nombre de produits par catégorie

Schéma : Package 04 : Aggregate GROUP BY category COUNT prod_id.

| Composant | Type | Configuration |
|-----------|------|---------------|
| `P4_Agregat` | ADO.NET Source | `dbo.Produit` |
| `Agrégation` | Aggregate | `category` : **Regrouper par**. `prod_id` : **Nombre**, colonne de sortie `nb_produits` |
| `Destination de fichier plat` | Flat File Destination | `output/04_Nb_produits_par_categorie.txt` |

**Résultat** (contenu réel du fichier) :

```text
3,Mobilier
3,Fournitures
4,Informatique
```

Équivalent SQL : `SELECT category, COUNT(prod_id) AS nb_produits FROM dbo.Produit GROUP BY category;`

> L'ordre des lignes en sortie d'un *Aggregate* **n'est pas garanti** (ici Mobilier sort en premier). Si l'ordre compte, il faut ajouter un *Sort* après l'agrégat.

### Package 05 : deux Merge Join en chaîne vers Excel

Schéma : Package 05 : 3 sources, 4 Sort, 2 Merge Join, destination Excel.

**Question métier** : dans quelle région travaille chaque employé ? La réponse passe par `Commande`, qui relie un vendeur (`emp_id`) à une région (`reg_id`).

| Étape | Composant | Configuration |
|------:|-----------|---------------|
| 1 | `SRC_GestionDB_commande`, `SRC_GestionDB_Vendeur`, `SRC_GestionDB_region` | 3 sources ADO.NET sur la même connexion |
| 2 | `Sort Commande emp_id`, `Sort Vendeur emp_id` | Tri des deux flux sur la clé de la 1re jointure (`emp_name` est une 2e clé de tri côté Vendeur) |
| 3 | `Jointure de fusion` | **Merge Join**, `INNER JOIN` sur `emp_id` (gauche : Commande, droite : Vendeur) |
| 4 | `Sort par reg_id`, `Sort Region reg_id` | Le résultat de la 1re jointure et la table Region sont triés sur `reg_id` |
| 5 | `Jointure de fusion 1` | **Merge Join**, `INNER JOIN` sur `reg_id` |
| 6 | `Destination Excel` | Feuille `Destination_Excel` de `output/05_Regions_Employes.xlsx`, colonnes `emp_name`, `reg_id`, `reg_name` |

**Résultat** : 10 lignes dans Excel.

> Relancer le package **ajoute** 10 lignes à la feuille au lieu de les remplacer. C'est pourquoi le rapport, rédigé après une seconde exécution, en compte 20. Videz la feuille avant de relancer.

| emp_name | reg_id | reg_name |
|----------|--------|----------|
| Youssef Alami | R01 | Casablanca-Settat |
| Salma Bennani | R02 | Rabat-Sale |
| Omar Idrissi | R03 | Marrakech-Safi |
| … | … | … |
| Nour Fassi | R10 | Guelmim |

Équivalent SQL : deux `JOIN` successifs, voir le dernier bloc de [`sql/99_expected_results.sql`](sql/99_expected_results.sql).

#### Pourquoi autant de tris ?

Schéma : Merge Join : les deux entrées triées sont lues en parallèle.

Un **Merge Join** fonctionne comme une fermeture éclair : il avance dans deux flux **déjà triés** sur la même clé et apparie les lignes en une seule passe. Si une entrée n'est pas marquée comme triée (`IsSorted`), SSIS refuse de valider le package. D'où les quatre composants *Sort* : deux avant chaque jointure.

Alternative courante : la transformation **Lookup**, qui charge la table de référence (Vendeur ou Region) en cache et n'exige aucun tri.

### Le piège NCHAR et la fonction TRIM

Schéma : Le piège NCHAR : Informatique est stocké avec 18 espaces de remplissage.

C'est l'erreur la plus instructive du TP. La colonne `category` est déclarée en `NCHAR(30)`. SQL Server stocke donc `"Informatique"` (12 caractères) suivi de **18 espaces**, soit 60 octets (`DATALENGTH(category) = 60`).

Le moteur d'expressions SSIS compare les chaînes **exactement**, espaces compris :

| Expression | Valeur comparée | Résultat |
|-----------|-----------------|----------|
| `category == "Informatique"` | `"Informatique                  "` | **faux** : 0 ligne routée, tout part dans la sortie par défaut |
| `TRIM(category) == "Informatique"` | `"Informatique"` | **vrai** : 4 lignes routées |

Trois façons de régler le problème :

1. `TRIM()` dans l'expression du Conditional Split (solution retenue) ;
2. `RTRIM()` dans la requête source :
   ```sql
   SELECT RTRIM(prod_id) AS prod_id, RTRIM(prod_name) AS prod_name, RTRIM(category) AS category
   FROM dbo.Produit;
   ```
3. une colonne `NVARCHAR` côté base, qui ne stocke pas d'espaces de remplissage.

### Vérifier les résultats

Le script [`sql/99_expected_results.sql`](sql/99_expected_results.sql) calcule en SQL ce que chaque fichier doit contenir. Comparaison avec les fichiers produits par SSIS :

| Package | Attendu (SQL) | Obtenu (SSIS) | |
|---------|---------------|---------------|---|
| 01 | 10 produits | `01_Produits.txt` : en-tête + 10 lignes | ✅ |
| 02 | Fournitures → Informatique → Mobilier, libellés Z → A | `02_Produits_tries.txt` : même ordre | ✅ |
| 03 | Informatique 4, Mobilier 3, Fournitures 3 | 4 + 3 + 3 lignes dans les 3 fichiers | ✅ |
| 04 | Informatique 4, Mobilier 3, Fournitures 3 | `4,Informatique` · `3,Mobilier` · `3,Fournitures` | ✅ |
| 05 | 10 couples employé / région | 10 lignes dans la feuille `Destination_Excel` | ✅ |

## TP3 : Alimentation de l'entrepôt avec SSIS

**L'idée :** les ventes sont dans `GestionDB`, mais l'analyse se fait dans `DataDW`. Deux packages SSIS transportent les données de l'une à l'autre et les réorganisent en chemin.

📄 [Rapport complet (PDF)](Rapport_TP3.pdf) · 🖼️ [Captures des exécutions](captures/)

### Vue d'ensemble

Schéma : GestionDB, GestionDBStaging et DataDW, reliées par deux packages.

| # | Package | Lit | Écrit | Rôle |
|---|---------|-----|-------|------|
| 1 | `import_data_to_staging_db.dtsx` | `GestionDB` | `GestionDBStaging` | Copier les cinq tables telles quelles |
| 2 | `import_data_into_dw.dtsx` | `GestionDBStaging` | `DataDW` | Transformer et remplir le schéma en étoile |

### Les trois bases

| Base | Rôle | Tables | Clés étrangères |
|------|------|--------|-----------------|
| `GestionDB` | La source, utilisée au quotidien | 5 | Oui |
| `GestionDBStaging` | Une copie pour travailler tranquillement | Les mêmes 5 | Non |
| `DataDW` | L'entrepôt, organisé pour l'analyse | 3 dimensions et 1 table de faits | Oui |

Dans les packages, les trois connexions ont des noms presque identiques. Voici à quoi elles correspondent :

| Fichier | Nom affiché | Base |
|---------|-------------|------|
| `GestionDB.conmgr` | `PC_SQLEXPRESS` | `GestionDB` |
| `GestionDBStaging.conmgr` | `PC\SQLEXPRESS` | `GestionDBStaging` |
| `DataDW.conmgr` | `PC_SQLEXPRESS 1` | `DataDW` |

### Package 1 : copier dans le staging

Schéma : Package 1 : trois conteneurs exécutés l'un après l'autre.

Chaque table suit le même schéma en deux temps :

| Étape | Composant | Action |
|------:|-----------|--------|
| 1 | Tâche d'exécution de requêtes SQL | `TRUNCATE TABLE …` vide la copie |
| 2 | Tâche de flux de données | Recopie la table depuis `GestionDB` |

### Package 2 : remplir l'entrepôt

Schéma : Package 2 : vider, charger les dimensions, charger les ventes.

Les trois dimensions sont indépendantes : elles peuvent se charger en parallèle. Les ventes attendent qu'elles soient toutes prêtes.

### Les dimensions et la table de faits de l'entrepôt

#### DimProduit : une clé numérique

Schéma : DimProduit : P01 devient 1.

```text
dim_prod_key = (DT_NUMERIC,18,0) SUBSTRING(TRIM(prod_id), 2, 9)
```

`TRIM` retire les espaces, `SUBSTRING` saute la lettre, et `DT_NUMERIC` convertit le reste en nombre.

#### DimRegion : trois tables en une

Schéma : DimRegion : R02 et E02 deviennent 202.

```sql
SELECT DISTINCT c.reg_id, c.emp_id, v.emp_name, r.reg_name
FROM dbo.Commande c
JOIN dbo.Vendeur  v ON v.emp_id = c.emp_id
JOIN dbo.Region   r ON r.reg_id = c.reg_id;
```

`DISTINCT` évite de créer deux fois le même couple région et vendeur. La clé réunit ensuite les deux codes :

```text
dim_region_key = (DT_NUMERIC,18,0) (SUBSTRING(TRIM(reg_id),2,9) + SUBSTRING(TRIM(emp_id),2,9))
```

#### DimTime : un calendrier

Schéma : DimTime : le 5 janvier 2025 devient 20250105.

Le composant **Trier** a l'option *Supprimer les lignes avec des valeurs de tri en double* : chaque date ne passe qu'une fois.

> **À savoir :** dans la copie, `ord_date` est un texte. Il faut donc écrire `YEAR((DT_DBDATE)ord_date)` et non `YEAR(ord_date)`.

#### FactVentes : relier le tout

Schéma : FactVentes : les clés et le montant de la commande 2.

| Étape | Composant | Configuration |
|------:|-----------|---------------|
| 1 | `Ventes Source` | Jointure de `Commande` et `LigneCommande` |
| 2 | `DER Cles et Montant` | Les trois clés, et `quantity * unit_price` |
| 3 | `Agrégation` | Regroupement par les trois clés, somme de la quantité et du montant |
| 4 | `Destination OLE DB` | Écriture dans `FactVentes` |

L'agrégation garantit une seule ligne par combinaison de date, produit et région. C'est ce qu'exige la clé primaire de `FactVentes`.

### Le piège TRUNCATE

Schéma : TRUNCATE est refusé sur une table référencée, DELETE fonctionne.

### Vérifier les résultats

Le script [`sql/99_verification.sql`](sql/99_verification.sql) compare l'entrepôt à la source :

| Contrôle | Attendu | Obtenu | |
|----------|---------|--------|---|
| Tables du staging | 10, 10, 10, 10 et 20 lignes | Identique | ✅ |
| `DimProduit`, `DimRegion`, `DimTime` | 10 lignes chacune | 10 lignes chacune | ✅ |
| `FactVentes` | 20 lignes | 20 lignes | ✅ |
| Quantité totale | 58 dans `GestionDB` | 58 dans `DataDW` | ✅ |
| Montant total | 54 864 dans `GestionDB` | 54 864 dans `DataDW` | ✅ |

## TP4 : Cube OLAP avec SSAS

**L'idée :** un cube permet de croiser les ventes par produit, région et date en glissant des champs, sans écrire de jointure. C'est le dernier maillon de la chaîne : l'analyse.

📄 [Rapport complet (PDF)](Rapport_TP4.pdf) · 🖼️ [Captures](captures/)

### Vue d'ensemble

Schéma : DataDW, projet Visual Studio, serveur Analysis Services, navigateur et SSMS.

| Élément | Où | Contenu |
|---|---|---|
| Entrepôt `DataDW` | `.\SQLEXPRESS` | Les ventes, remplies au [TP3](../TP3_SSIS_DataWarehouse/README.md) |
| Projet `VentesMultidimentionalProject` | Visual Studio | La description du cube |
| Cube `Vente` | `localhost` (Analysis Services) | Les ventes prêtes à être explorées |

### La source et ses tables

La **source de données** dit où se trouve l'entrepôt. La **vue de source de données** dit quelles tables utiliser et comment elles sont reliées.

![Les quatre tables et leurs trois relations dans le concepteur de cube](captures/DSV_4tables_3relations.png)

La table de faits est en jaune. Les trois flèches viennent des clés étrangères créées au [TP1](../TP1_Modelisation_SQL/README.md#11-lentrepôt-datadw) : on retrouve le schéma en étoile.

### Les dimensions et leurs hiérarchies

Schéma : Dim Produit, Dim Region et Dim Time avec leurs hiérarchies.

| Dimension | Hiérarchie | Niveaux |
|-----------|------------|---------|
| `Dim Produit` | *Categorie-Produit* | Category → Libelle |
| `Dim Region` | *Region-Employe* | Region → Employee |
| `Dim Time` | *Annee-Mois-Jour* | Year → Mois → Jour |

### Le cube Vente

Schéma : Le cube Vente : catégories, mois et régions, avec ses trois mesures.

### Déployer, puis traiter

Schéma : Déployer envoie la structure, traiter charge les données.

### Les trois rapports

Schéma : Montants par catégorie, et par région et mois.

| Rapport | Question | Réponse | Données |
|---------|----------|---------|---------|
| **a** | Quelle catégorie rapporte le plus ? | L'informatique, avec 37 200 | [CSV](resultats/a_montant_par_categorie.csv) |
| **b** | Quelle région, quel mois ? | Guelmim en mars, avec 16 800 | [CSV](resultats/b_montant_par_mois_region.csv) |
| **c** | Quel est le détail de chaque vente ? | 20 lignes, de l'année jusqu'au produit | [CSV](resultats/c_montant_detail_complet.csv) |

Le rapport **b** en MDX :

```sql
SELECT {[Measures].[Amount]} ON COLUMNS,
       NON EMPTY [Dim Time].[Mois].[Mois].MEMBERS
               * [Dim Region].[Region].[Region].MEMBERS ON ROWS
FROM [Vente];
```

| Morceau | Ce qu'il fait |
|---|---|
| `ON COLUMNS` | Place le montant en colonne |
| `*` | Croise chaque mois avec chaque région |
| `NON EMPTY` | Masque les croisements sans vente |

Les trois requêtes sont dans [`resultats/requetes_MDX.txt`](resultats/requetes_MDX.txt).

### Le piège du compte de service

Schéma : Échec avec un utilisateur Windows, réussite avec le compte de service.

C'est l'erreur la plus instructive du TP : 22 messages rouges, mais une seule cause à corriger.

### Vérifier les résultats

Le script [`sql/02_resultats_attendus.sql`](sql/02_resultats_attendus.sql) calcule les mêmes rapports en SQL, directement sur l'entrepôt :

| Contrôle | Lignes | Montant total | |
|----------|-------:|--------------:|---|
| `DataDW` en SQL | 20 | 54 864 | ✅ |
| Rapport a | 3 | 54 864 | ✅ |
| Rapport b | 10 | 54 864 | ✅ |
| Rapport c | 20 | 54 864 | ✅ |
