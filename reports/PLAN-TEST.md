# Plan de test — visabyincome.com (site n° 27) — 2026-11-26

Site monde, anglais seul. Port **6527**. `--langue=en-GB` (montants au format en-GB), `--site=visabyincome.com`.
Version à tester : le commit courant (`git rev-parse --short HEAD`, à écrire dans `version.txt`).

## Commande (un seul passage, sous le verrou)

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/visabyincome.com 6527 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/visabyincome.com/reports/test-naif-AAAA-MM-JJ/captures \
  --langue=en-GB --site=visabyincome.com \
  / /en/ /en/spain-digital-nomad-visa/ /en/portugal-d7-visa/ /en/best-places-to-retire-to-in-the-world/ /en/how-to-move-to-spain/ /en/method/ \
  --neuf '/en/spain-digital-nomad-visa/|taper=#o-spain-digital-nomad-visa-es_dnv-p=3|taper=#o-spain-digital-nomad-visa-es_dnv-r=3500' \
  --neuf '/en/|taper=#accueil-match-r=2600|taper=#accueil-match-p=1|taper=#accueil-match-a=24|choisir=#accueil-match-t=1' \
  --neuf '/en/portugal-d7-visa/|taper=#o-portugal-d7-visa-pt_d7-r=1500|taper=#o-portugal-d7-visa-pt_d7-ad=1|taper=#o-portugal-d7-visa-pt_d7-ch=0'
```

## Gestes

- Montant : `taper=#<id>=<valeur>`. Identifiants : accueil `#accueil-match-<champ>` ; pages `#o-<slug>-<outil>-<champ>`
  (ex. `#o-thailand-retirement-visa-th_oa-a`). Les lire dans `dist/en/<slug>/index.html` (`id="o-…"`).
- Liste (année, mois, durée, « Where the money comes from ») : `choisir=#<id>=<valeur>`.
- **Choix décisifs = boutons, rien de réglé d'avance** : `cliquer=[data-boutons] button:nth-of-type(N)`. Tant qu'aucun
  bouton n'est choisi, l'outil affiche « Choose … » à la place du résultat. Pages concernées :
  `/en/how-to-move-to-spain/` (4 boutons : salary / freelance / pension / savings), `/en/portugal-residency/` (2),
  `/en/residency-in-spain/` (2 : Non-lucrative / Digital nomad), `/en/croatia-digital-nomad-visa/` (2 : police / embassy),
  `/en/malaysia-digital-nomad-visa/` (2 : tech / autre).
- Replis : chaque page a sa capture « -replis » ; `ouvrir=<css>` pour un repli précis (ex. le repli « Sources » de l'outil).

## Un cas par persona (valeurs tapées après `--neuf`)

| # | Persona | Sa question | Page et gestes | Ce que l'écran doit montrer (calculé à la main) |
|---|---|---|---|---|
| 1 | Cœur de cible, 45 ans, salariée britannique en télétravail pour une société de Londres, mariée, 1 enfant, 3 500 € par mois, aucune connaissance du sujet | « Can the three of us move to Spain on my salary? » | `/en/spain-digital-nomad-visa/` : People = 3, income = 3500 (année 2026 laissée) | « Your income is below the threshold », 3 663 € par mois (2 442 + 915,75 + 305,25) ; Missing 163 € ; ligne « over 12 months » 4 273,50 € |
| 2 | Pressé, 24 ans, développeur indépendant, seul, 2 600 € par mois, clients à l'étranger | « Where can I go with what I earn? » | `/en/` : income = 2600, people = 1, age = 24, « Where the money comes from » = Remote work (valeur 1) | « 2 of 6 » : Italy (475 € to spare) et Spain (158 € to spare) atteints ; Malaysia 133,49 € short, UAE 589,07 € short, Croatia 1 022,50 € short, Portugal 1 080 € short |
| 3 | Senior méfiant, 61 ans, retraité, lit l'anglais couramment, lentement ; épouse de 59 ans ; pension de 1 500 € par mois ; ne donne pas son e-mail ; ne connaît pas les sigles | « Is my pension enough for the two of us to retire in Portugal? » | `/en/portugal-d7-visa/` : income = 1500, other adults = 1, children = 0 | « Your income reaches the minimum », 1 380 € par mois (920 + 460) ; Margin 120 € ; « To show for 12 months » 16 560 € |

Dire dans la consigne de chaque testeur quelles captures sont les siennes et ce qui a été tapé. Avant de lancer les
testeurs : relire soi-même les trois captures de cas (le résultat doit avoir changé par rapport à l'exemple du couple
à 4 000 €), et dire que les pages 1 à 7 du parcours sont capturées AVANT toute saisie (exemple du couple).

## À surveiller pendant le test (non vu en navigateur à ce jour)

- En-tête à 1 024 px (3 rubriques + liste « Destination ») ; largeur des tableaux à 5 colonnes sur téléphone (accueil,
  `/en/remote-work-visa/`, `/en/best-places-to-retire-to-in-the-world/`).
- Outils à boutons : l'invite « Choose … » doit être lisible au premier écran sur téléphone.
- Sigles encore présents et expliqués sur leur page seulement : TIE, IPREM, IFICI, NHR, DTV, O-A, MDEC.
