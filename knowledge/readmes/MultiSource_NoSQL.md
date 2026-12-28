# MultiMarket | Architecture des ventes multicanales

Trois simulateurs Python produisent des commandes web, mobile et boutique. Un collecteur les valide et les enregistre dans **MongoDB**. Quatre agrégations permettent ensuite de comparer les ventes, les produits, les annulations et les paniers moyens.

## Architecture générale

Les trois canaux déposent leurs commandes au format JSON. Le collecteur les insère dans MongoDB. Les agrégations alimentent les CSV, les tableaux de bord locaux et les fichiers destinés à Atlas Charts.

**En direct**, les commandes arrivent dans `multi_market.commandes` et les vues MongoDB se recalculent à la lecture. **À l’actualisation**, [analyses.py](analyses.py) prépare les fichiers locaux. La branche en pointillés correspond à l’import manuel dans Atlas Charts.

## Résultats du lot de 2025

Le jeu de démonstration comprend 1 500 commandes simulées, soit 500 par canal. Les montants sont en dirhams marocains (MAD).

- [Rapport Power BI avec les données intégrées](reporting/PowerBI/MultiMarket.pbix). Les filtres **Canal** et **Mois** modifient les indicateurs et le classement.
- [Tableau interactif hors ligne](Tableau_de_bord.html). Le fichier fonctionne seul dans un navigateur. Survoler la courbe pour obtenir les montants exacts.
- [Support de présentation en quatre pages](output/pdf/MultiMarket.pdf).
- [Import dans Atlas Charts](reporting/Charts/README.md). Les quatre sources et le modèle sont fournis. L’import dans un compte Atlas reste à tester.

| Canal | Payées | Annulées | Taux d’annulation | CA en MAD | Panier en MAD |
|---|---:|---:|---:|---:|---:|
| Web | 444 | 56 | 11,20 % | 615 702,40 | 1 386,72 |
| Mobile | 435 | 65 | 13,00 % | 498 550,40 | 1 146,09 |
| Boutique | 485 | 15 | 3,00 % | 541 252,80 | 1 115,99 |
| **Ensemble** | **1 364** | **136** | **9,07 %** | **1 655 505,60** | **1 213,71** |

Le web réalise le plus de chiffre d’affaires. La boutique enregistre le plus de commandes payées. Le câble USB-C arrive en tête avec 484 unités sur les 4 129 unités vendues. Ces résultats dépendent des probabilités du simulateur.

## Lancer et actualiser le flux

La démonstration a été testée avec Python 3.12 et MongoDB 8.3.4 sur `mongodb://127.0.0.1:27017/`. Vérifier que le serveur local est démarré, puis exécuter ces commandes dans PowerShell à la racine du projet.

```powershell
python -m pip install -r requirements.txt
python projet.py initialiser
python verifier.py
```

Sur le PC d’origine, la base est déjà remplie et les fichiers sont archivés. L’archive ZIP fournit les 1 500 originaux dans les trois dossiers de départ pour rejouer la collecte sur une installation neuve. La commande d’initialisation sait aussi régénérer le même lot si les fichiers manquent. Elle conserve les commandes déjà intégrées.

Pour **lancer le flux en direct**, exécuter `python projet.py direct`. Les trois simulateurs et le collecteur fonctionnent en parallèle. Les nouvelles commandes portent la date courante et s’ajoutent au lot historique. Appuyer sur **Ctrl+C** pour terminer la collecte et actualiser les exports.

Pour **actualiser les résultats** après l’arrêt du flux, exécuter `python projet.py actualiser`. Le programme traite les fichiers en attente puis régénère les CSV, les sources Charts, les tables Power BI et le HTML. Dans Power BI, utiliser **Accueil > Actualiser**. Dans le navigateur, recharger la page.

## Partie 1 | Simuler les trois canaux

Chaque programme peut aussi tourner séparément dans un terminal.

| Programme | Dossier surveillé | Livraison |
|---|---|---|
| `python site_web.py` | `data/sources/site_web/` | Adresse et ville |
| `python application_mobile.py` | `data/sources/application_mobile/` | Adresse et ville |
| `python boutique_physique.py` | `data/sources/boutique_physique/` | Champ absent |

Par défaut, chaque source écrit une commande toutes les 2 à 5 secondes après le premier dépôt. L’option `--nombre 5` arrête la source après cinq commandes. L’option `--historique 2025` produit immédiatement 500 fichiers datés de 2025. Les chemins sont relatifs au projet pour fonctionner sous Windows. Les noms de produits, prix, quantités, dates et adresses sont fictifs.

## Partie 2 | Collecter et traiter les erreurs

`python collecte.py` surveille les sources toutes les 2 secondes. L’option `--intervalle` accepte jusqu’à 10 secondes et `--une-fois` traite un seul lot. Pour un lancement manuel, démarrer une seule instance du collecteur.

Le collecteur archive les nouvelles commandes et les doublons identiques. Il isole les fichiers invalides et les identifiants en conflit. En cas de panne, il réessaie au passage suivant.

Le [simulateur](simulation.py) écrit dans un fichier `.part` puis le renomme en `.json` une fois fermé. Le [collecteur](collecte.py) vérifie le format, le canal, les identifiants, le statut, la date, les produits et la livraison. Il convertit les dates en BSON et les prix en `Decimal128`. Il interprète une date sans décalage horaire dans le fuseau `Africa/Casablanca`.

### Et si le collecteur s’arrête au pire moment ?

Si le collecteur s’arrête après l’insertion mais avant l’archivage, il retrouve le même fichier au redémarrage. L’index unique sur `order_id` empêche une seconde insertion. Le collecteur compare les contenus normalisés avant d’archiver le doublon ou d’isoler le conflit.

## Partie 3 | Du document MongoDB aux quatre indicateurs

La commande web MM-2025-WEB-00001 contient quatre unités pour 554 MAD. Les trois vues de ventes retiennent les commandes payées. La vue des annulations tient compte de toutes les commandes.

Dans cet exemple, **trois clés USB à 85 MAD et une batterie à 299 MAD** donnent un total de **554 MAD**. Le panier moyen compte une commande. Le classement des produits comptabilise quatre unités. Cette différence explique pourquoi seul le calcul par produit déplie le tableau `produits`.

Dans MongoDB Compass, ouvrir **multi_market > commandes > Aggregations**. Pour reproduire une vue, copier le contenu du pipeline correspondant dans l’éditeur en mode texte. Les [résultats CSV](resultats/) utilisent le format français.

| Vue | Règle de calcul |
|---|---|
| [v_ca_mensuel](pipelines/ca_mensuel.json) | Somme des quantités multipliées par les prix unitaires des commandes payées, par canal et par mois en heure marocaine. |
| [v_top_produits](pipelines/top_produits.json) | Déplier les lignes payées avec `$unwind`, additionner les quantités par produit et trier par quantité décroissante, puis par identifiant. |
| [v_annulations](pipelines/annulations.json) | Nombre de commandes annulées divisé par le nombre total de commandes du canal, en pourcentage. |
| [v_panier_moyen](pipelines/panier_moyen.json) | Moyenne des montants des commandes payées du canal. Une commande avec plusieurs produits compte une seule fois. |

`python analyses.py` exécute les quatre pipelines et prépare les deux tables de faits en un seul passage avec `$facet`. Les fichiers JSON contiennent les opérateurs `$match`, `$project`, `$group` et `$sort`. Un canal sans vente payée n’a pas de panier moyen calculable.

## Partie 4 | Présenter les résultats

### Atlas Charts

Le [modèle Atlas Charts](reporting/Charts/MultiMarket.charts) utilise les quatre exports JSON agrégés. L’instance locale ne transmet aucune donnée à Atlas. Le [guide d’import](reporting/Charts/README.md) décrit les collections à créer, les axes et les contrôles à réaliser dans Atlas.

### Modèle Power BI

Les dimensions Canaux et Periodes filtrent les tables Activite et Articles. La dimension Produits filtre seulement Articles. Le modèle comporte cinq relations de type un à plusieurs.

Le [projet Power BI](reporting/PowerBI/MultiMarket.pbip) et le [PBIX](reporting/PowerBI/MultiMarket.pbix) lisent les deux séries de [modele.json](resultats/modele.json). Les volumes du schéma correspondent au lot initial de 2025.

| Table de faits | Ce que représente une ligne | Usage |
|---|---|---|
| `Activite` | Un mois et un canal | Les 36 lignes couvrent 12 mois et 3 canaux. Les mesures DAX calculent les ratios à partir des totaux filtrés. |
| `Articles` | Un produit vendu sur un canal pendant un mois | Les 643 lignes couvrent les combinaisons observées. Le top 10 est recalculé après filtrage parmi les 20 produits. |

Les [cinq relations du modèle](reporting/PowerBI/MultiMarket.SemanticModel/definition/relationships.tmdl) propagent les filtres des dimensions vers les faits. Un filtre sur le produit modifie les quantités vendues sans changer le panier moyen du canal.

Sur un autre ordinateur, le PBIX s’ouvre avec les chiffres enregistrés. Pour actualiser, modifier le paramètre **Fichier** via **Accueil > Transformer les données > Modifier les paramètres** et indiquer le chemin absolu du nouveau `resultats/modele.json`. Un PBIP ouvert sans cache nécessite une première actualisation. Le HTML et le PBIX utilisent des instantanés. Les vues MongoDB reflètent les insertions en direct.

## Vérifications

- `python -m unittest -v test_projet` exécute cinq tests sur des bases temporaires isolées. Les cas couverts incluent le flux parallèle réel, les erreurs JSON, une panne simulée de connexion, les reprises, les conflits et le changement de mois au Maroc.
- `python verifier.py` compare les archives, les identifiants MongoDB, les quatre vues, les pipelines et les fichiers Charts. Lancer ce contrôle après actualisation et à flux arrêté.
- [Contrôle DAX du jeu initial](resultats/controle_dax.json) conserve les requêtes et réponses obtenues dans Power BI Desktop, y compris un filtre sans données. Ce relevé reste celui du lot de référence.
