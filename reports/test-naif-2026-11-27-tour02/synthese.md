# Synthèse — test naïf, tour 02 (portage D, D3, D4) — visabyincome.com — version 9e580da

Trois testeurs neufs (modèle opus), lancés un par un, chacun avec son lot de 40 images (`captures/lot-testeur-K.txt`) et
son cas tapé sur téléphone neuf : 08 (Espagne nomade, 3 personnes, 2026, 3 500 €), 09 (accueil, 2 600 €, 1 personne,
24 ans, bouton « Remote work »), 10 (Portugal D7, 1 500 €, 2 personnes). Résultats affichés conformes au calcul à la
main du PLAN-TEST (« No, €163 short » ; « 2 of the 6 remote-work visas reached » ; « Yes, €120 to spare »).
Passage navigateur et captures : sortie 0, 91 images, 0 erreur JS. Consigne : un seul tour, aucune correction après.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 — cœur de cible (Claire, 45 ans) | 7 | 8 | 7 |
| 2 — jeune impatient (Sam, 24 ans) | 8 | 8 | 7 |
| 3 — senior méfiant (Robert, 61 ans) | 7 | 8 | 7 |
| **Moyenne** | **7,33** | **8,00** | **7,00** |

Tour 01 (66cd81d) : 7,33 / 7,00 / 7,00. Facilité + 1 (les 3 testeurs à 8 : réponse en gros, foyer unique) ; Clarté et
Utilité gardées.

## Difficultés (une décision par ligne)

| # | Difficulté | Vue par | Décision |
|---|---|---|---|
| 1 | Avant saisie : champs d'exemple remplis mais « Enter your own details to see the answer », « Example: Not sure: show both » / « Example: 2026 » sous des boutons non enfoncés ; on cherche un bouton « Calculer » | 1, 2, 3 | non retenu pour ce tour (consigne : un seul tour) — comportement de la trame (verdict tu sur l'exemple, ligne « Example: … » des boutons) ; dessin du bouton d'exemple gardé par l'éditeur (AVANT-APRES-2) : défaut de factory noté, pas de correction propre au site |
| 2 | Espagne : trois chiffres et trois « no » (14 mois, 12 mois, 2027) ; la ligne 2027 ne donne pas l'écart ; l'accueil affiche « Yes, €158 to spare » pour l'Espagne sans dire que 2027 réduit la marge à 28 € | 1, 2 | non retenu pour ce tour — à corriger : écart sur la ligne 2027 (« €358 short » / « €28 to spare »), variante 12 mois dans Details, rappel 2027 sous un « Yes » serré de l'accueil (chiffres déjà dans les paramètres sourcés) |
| 3 | Jargon et sigles : AIMA, « two entries over four months », « paid 14 times », DE Rantau, D7, IFICI/NHR, DTV, TIE, Beckham law, « non-lucrative » | 1, 2, 3 | non retenu pour ce tour — à corriger : mot en clair à la première occurrence (« AIMA, Portugal's immigration office », « low-tax scheme for newcomers ») |
| 4 | Revenu : brut ou net, en livres ; aucune aide de conversion | 1, 3 | non retenu pour ce tour — à corriger après lecture des sources par pays (la règle portugaise parle de salaire net de cotisations, le Mexique de net) : pas de formule unique |
| 5 | Après un « No » (Espagne), l'étape suivante n'envoie qu'à d'autres pays ; rien sur le revenu du conjoint ou l'épargne | 1 | non retenu pour ce tour — aucune source lue ne dit que le revenu du conjoint ou l'épargne compte pour le visa de télétravail : rien à ajouter sans source officielle |
| 6 | Listes « remote work » incohérentes : Thaïlande DTV dans le menu mais pas au résultat, UAE au résultat mais rangé sous Retiring, « Remote work visa » contre « digital nomad visa » pour le Portugal ; lignes du résultat non cliquables | 2 | non retenu pour ce tour — à corriger : mêmes noms partout, DTV dit « savings test, not income », liens par ligne (le composant de résultat ne porte pas de lien par ligne : défaut de factory) |
| 7 | D7 : « €120 to spare » lu comme ce qui reste pour vivre ; la phrase « wage after social security contributions » inquiète au lieu de rassurer ; titres de repli vagues (« Two limits of these figures ») | 3 | non retenu pour ce tour — à corriger : « Yes, €120 above the visa minimum », phrase réécrite (« the official figure is a little lower, so your margin is slightly bigger »), titres explicites |
| 8 | Âge demandé à l'accueil sans effet visible pour un jeune ; FAQ « embassy in Canberra » exclut un lecteur britannique ; liste « Destination » du menu peu claire | 2, 1 | non retenu pour ce tour — à corriger : ligne « Age 24: retirement visas (from 50) left out » quand l'âge écarte un visa ; FAQ reformulée sans changer le fait sourcé |

## Défauts de factory vus pendant ce tour

- Verdict tu sur l'exemple : « Enter your own details to see the answer. » sous des champs remplis, lu par les 3 testeurs
  comme « il manque un bouton » ; ligne « Example: X » sous des boutons non enfoncés (MiniSim.tsx, `data-verdict-attente`,
  `data-choix-exemple`). Décision de dessin de l'éditeur (AVANT-APRES-2 : bouton d'exemple actuel gardé) : non touché.
- `MiniOut.rows` sans lien par ligne : une liste de pays (accueil, hubs) ne peut pas mener à la page de chaque pays.
- D6 (libellé du repli « Affiner le calcul : N autres données ») arrivé après les captures : non porté.
