# Plan de test — visabyincome.com (site n° 27) — 2026-11-26

Site monde, anglais seul. Port **6527**. `--langue=en-GB` (montants au format en-GB), `--site=visabyincome.com`.
Version à tester : le commit courant (`git rev-parse --short HEAD`, à écrire dans `version.txt`).

## Commande (un seul passage, sous le verrou) — mise à jour du 2026-11-27 (portage D, D3, D4)

```
S=~/Documents/GitHub/a-publier/Mottalib-10M/visabyincome.com
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh "$S" auto "$S/reports/test-naif-AAAA-MM-JJ-tourNN/captures" \
  --langue=en-GB --site=visabyincome.com \
  / /en/ /en/spain-digital-nomad-visa/ /en/portugal-d7-visa/ /en/best-places-to-retire-to-in-the-world/ /en/how-to-move-to-spain/ /en/method/ \
  --neuf '/en/spain-digital-nomad-visa/|taper=#o-spain-digital-nomad-visa-es_dnv-p=3|cliquer=[data-choix="2026"]|taper=#o-spain-digital-nomad-visa-es_dnv-r=3500' \
  --neuf '/en/|taper=#accueil-match-r=2600|taper=#accueil-match-p=1|taper=#accueil-match-a=24|cliquer=[data-choix="1"]' \
  --neuf '/en/portugal-d7-visa/|taper=#o-portugal-d7-visa-pt_d7-r=1500|taper=#o-portugal-d7-visa-pt_d7-p=2'
```

## Gestes

- Montant : `taper=#<id>=<valeur>`. Identifiants : accueil `#accueil-match-<champ>` ; pages `#o-<slug>-<outil>-<champ>`
  (lire dans `dist/en/<slug>/index.html`, `id="o-…"`).
- Choix de 5 options au plus (oui / non, année 2026 / 2027, source du revenu, permis, lieu de la demande, tech) :
  boutons `cliquer=[data-choix="<valeur>"]` (un seul outil par page). Restent des listes (`choisir=#<id>=<valeur>`) :
  mois, années de 2019 à 2027, durée du pass malaisien (`liste: true`).
- Foyer : une seule question sur tout le site, « People moving, you included » (`-p`) ; le D7 ajoute « Of whom children
  under 18 » (`-ch`).
- Taper la valeur déjà affichée (p = 2 du D7) : avertissement, pas anomalie (D4).

## Un cas par persona (valeurs tapées après `--neuf`)

| # | Persona | Sa question | Page et gestes | Ce que l'écran doit montrer (calculé à la main) |
|---|---|---|---|---|
| 1 | Cœur de cible, 45 ans, salariée britannique en télétravail pour une société de Londres, mariée, 1 enfant, 3 500 € par mois | « Can the three of us move to Spain on my salary? » | `/en/spain-digital-nomad-visa/` : People = 3, 2026, income = 3500 | En gros « No, €163 short » ; dessous « Threshold in 2026: €3,663 a month » ; 12 mois : 4 273,50 €, « no, €773.50 short » ; 2027 : 3 858 €, « no » ; conditions hors revenu ; étape suivante « See which visas… » |
| 2 | Pressé, 24 ans, développeur indépendant, seul, 2 600 € par mois | « Where can I go with what I earn? » | `/en/` : income = 2600, people = 1, age = 24, bouton « Remote work » | « 2 of the 6 remote-work visas reached » (Italie 475 €, Espagne 158 € de marge) ; « 6 more visas are for pensions and savings » ; étape suivante vers la page Italie |
| 3 | Senior méfiant, 61 ans, retraité, épouse de 59 ans, pension de 1 500 € par mois | « Is my pension enough for the two of us to retire in Portugal? » | `/en/portugal-d7-visa/` : income = 1500, people = 2 | En gros « Yes, €120 to spare » ; « Minimum for your household: €1,380 a month » ; « Over 12 months your income must add up to €16,560 » ; étape suivante : consulat, puis AIMA |

Dire dans la consigne de chaque testeur quelles captures sont les siennes et ce qui a été tapé ; les pages 1 à 7 du
parcours sont capturées AVANT toute saisie (exemple du couple).

## À surveiller pendant le test (non vu en navigateur à ce jour)

- En-tête à 1 024 px (3 rubriques + liste « Destination ») ; largeur des tableaux à 5 colonnes sur téléphone (accueil,
  `/en/remote-work-visa/`, `/en/best-places-to-retire-to-in-the-world/`).
- Outils à boutons : l'invite « Choose … » doit être lisible au premier écran sur téléphone.
- Sigles encore présents et expliqués sur leur page seulement : TIE, IPREM, IFICI, NHR, DTV, O-A, MDEC.
