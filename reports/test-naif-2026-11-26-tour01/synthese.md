# Synthèse — test naïf, tour 01 (unique) — visabyincome.com — version 66cd81d

Trois testeurs neufs (modèle opus), un cas tapé chacun sur téléphone neuf : 08 (Espagne nomade, 3 personnes, 3 500 €),
09 (accueil, 2 600 €, 1 personne, 24 ans, télétravail), 10 (Portugal D7, 1 500 €, couple). Résultats affichés
conformes au calcul à la main du PLAN-TEST (3 663 € / manque 163 € ; 2 sur 6 ; 1 380 € / marge 120 €).

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 — cœur de cible (Claire, 45 ans) | 7 | 7 | 7 |
| 2 — jeune impatient (Sam, 24 ans) | 8 | 8 | 7 |
| 3 — senior méfiant (Robert, 61 ans) | 7 | 6 | 7 |
| **Moyenne** | **7,33** | **7,00** | **7,00** |

Seuil de l'éditeur atteint de justesse (aucune note sous 6, chaque moyenne ≥ 7).

Consigne de l'éditeur (26/11 soir) : un seul tour, aucune correction après le tour. Chaque ligne ci-dessous est donc
« non retenu pour ce tour » ; la raison dit si c'est à corriger.

## Difficultés (une décision par ligne)

| # | Difficulté | Vue par | Décision |
|---|---|---|---|
| 1 | Pages pays : le gros chiffre est le seuil (« €3,663 a month », « €1,380 a month »), le verdict est en petit gris ; lu comme son propre résultat | 1, 2, 3 | non retenu pour ce tour — à corriger en priorité : verdict en gros (« No – €163 short » / « Yes – €120 above »), seuil dessous, format « Yes, €X to spare / No, €X short » de l'accueil généralisé (composant de la trame, défaut de factory) |
| 2 | Exemple pré-rempli contradictoire : « Enter your own details to see the answer. » sous une liste de « Yes » ou « Your income is enough » | 1, 2, 3 | non retenu pour ce tour — à corriger : titrer « Example: a couple on €4,000 – type your own figures above » (texte de la trame) |
| 3 | Espagne : le seuil « sur 12 mois » n'a pas de verdict ; seuil 2027 et conditions hors revenu (diplôme ou 3 ans d'expérience, employeur actif 1 an) cachés dans les replis ; le « Yes » de l'accueil pour l'Espagne paraît sûr alors que la marge est mince | 1, 2 | non retenu pour ce tour — à corriger : verdict sur la ligne 12 mois, rappel « choose 2027 if you apply from January », trois puces de conditions sous le résultat |
| 4 | Comptage du foyer incohérent : « People moving, you included » (accueil, Espagne) contre « Other adults » + « Children » (Portugal) | 1, 3 | non retenu pour ce tour — à corriger : une seule question de foyer sur tout le site |
| 5 | Après un « non », pas d'étape suivante ; le lien « Or living from savings? Non-lucrative visa → » oriente un salarié vers un visa sans droit au travail ; lignes de résultat de l'accueil sans lien vers la page du pays | 1, 2 | non retenu pour ce tour — à corriger : lien « See which countries your income reaches → » après un non, rebond non lucratif conditionné au type de revenu, pays du résultat cliquables |
| 6 | Jargon et sigles (IPREM, D7, O-A, DE Rantau, TIE, IFICI, Beckham law, non-lucrative) ; chemin de fichier « src/data/params-2026.json » visible sur la page Method | 1, 2, 3 | non retenu pour ce tour — à corriger : sous-titre en clair à la première occurrence, retirer le chemin de fichier de /en/method/ |
| 7 | Champ revenu ambigu : brut ou net, avant ou après impôt, salaire en livres ; « Remote work » ne dit pas si le freelance compte | 1, 2, 3 | non retenu pour ce tour — à corriger après lecture des sources officielles (la règle portugaise parle du salaire après cotisations : l'aide doit suivre chaque pays, pas une formule unique) |
| 8 | Portugal D7 : « To show for 12 months €16,560 » lu comme une épargne à détenir ; ligne enfants affichée à 0 enfant ; marge de 120 € sans repère ; rien ne dit que le seuil du visa n'est pas le coût de la vie | 3 | non retenu pour ce tour — à corriger : « Over one year your income must add up to €16,560 », lignes à zéro masquées, phrase « legal minimum for the visa, not the cost of living » |
| 9 | « 12 visas » annoncés, « 2 of 6 » au résultat sans dire que le filtre « Remote work » écarte les 6 autres ; Thaïlande DTV dans le menu mais absente du résultat | 2 | non retenu pour ce tour — à corriger : « 2 of 6 remote-work visas (6 more for pensions: choose "Not sure: show both") » ; DTV à expliquer après vérification sur la source |

## Défauts de factory vus pendant ce tour

- `_trame/_template/src/components/ui/NumberField.tsx` l. 36 : marge droite fixe `pr-14` quelle que soit l'unité ;
  « €/month », « dirhams/year » recouvraient le dernier chiffre tapé (vu sur les captures du 27/11 00 h). Contourné
  dans le site (commit 66cd81d : marge = longueur de l'unité × 0,5 rem + 1,25 rem, idem MiniSimAutonome.tsx).
- `_trame/test-naif/captures.mjs` l. 133 : un geste qui tape la valeur déjà affichée (valeur par défaut) est compté
  comme anomalie « écran inchangé » et fait sortir le passage à 1. Contourné en ne tapant pas les valeurs déjà justes.
- Composant de résultat des mini-outils (difficulté 1) : seuil en gros, verdict en petit — même mise en forme sur
  toutes les pages pays, donc probablement dans la trame.
