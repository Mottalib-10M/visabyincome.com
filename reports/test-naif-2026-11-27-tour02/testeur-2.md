# Test naïf, testeur 2 : Sam, 24 ans, freelance dev, 2 600 €/mois, seul

## 1. Concept
**Après 5 s** (09-…-1) : « OK, je tape ce que je gagne et ça me dit quels pays me prennent. » Le H1 reprend mot pour mot le résultat Google (« Easiest countries to immigrate to on your income »), donc pas de rupture. Le sous-titre est net : « Enter what you live on each month: we check it against twelve visas that need no investment ». La ligne « not a government, not a migration agent, no contact details asked » le rassure : pas de piège à leads.
**Après 2 min** : il a compris que le site compare son revenu au seuil de revenu de chaque visa nomade ou retraite, en euros, avec la marge ou le manque, puis donne une page par visa pour le reste. C'est clair, et ça vise les gens qui vivent d'un revenu sans vouloir investir. Ce qu'il y gagne concrètement : « Italy, Yes, €475 to spare », « Spain, Yes, €158 to spare », les autres « No, € … short ».
Une limite qu'il sent vite : « Where can I go » se réduit à 6 visas remote work, presque tous européens. Ça ressemble plus à « ces 6 visas » qu'à « le monde ».

## 2. Tout le monde peut-il comprendre ?
Oui pour l'essentiel : le formulaire et le résultat se lisent sans effort. Ça décroche à trois endroits :
- le jargon des intitulés : « DE Rantau Nomad Pass (tech) », « non-lucrative », « D7 », « NHR (IFICI) », « Beckham law » ;
- l'état d'exemple avant saisie (01-accueil-suite1) ;
- l'écart entre le « Yes » de l'accueil et les réserves enfouies dans la page Espagne (voir difficulté n°1).

## 3. Parcours écran par écran
- **09-…-1** : compris. Le titre, la promesse et le formulaire « Which visas does your income reach? » sont visibles dès le premier écran. Il se demande où mènent les boutons « Working remotely? → » et « Retiring abroad? → » : est-ce une autre page ou le formulaire ? Il risque de taper dessus au lieu de remplir le formulaire juste en dessous.
- **09-…-suite1** : compris. Les champs sont simples. « People moving, you included » se lit bien. Le résultat « 2 of the 6 remote-work visas reached » avec « Checked for: €2,600 a month, 1 person » est le moment fort. Petit accroc : il a donné son âge (24), mais rien dans le résultat n'y fait référence. Pourquoi le demander ?
- **09-…-suite2** : compris. Il lit la liste des « No, €… short ». Les centimes (« €133.49 », « €589.07 ») font calcul brut, mais restent compréhensibles. « Next step: Read what Italy asks besides income » est très bien. Ce qui coince :
  - il se demande où est la Thaïlande, puisque « Thailand DTV visa » est rangé dans « Working remotely » (menu et liens) mais absent des 6 résultats ;
  - à l'inverse, « UAE, Remote work residence » figure dans les résultats mais pas dans la rubrique remote work du menu (seul « Dubai residence visa » y apparaît, sous Retiring) ;
  - « Portugal, Remote work visa » dans le résultat contre « Portugal digital nomad visa » dans les liens : deux noms pour une même chose ?
- **09-…-suite3 à suite6** : il zappe. Le texte « Read the rest of this answer », 7 replis « Open », un gros bloc de liens et une FAQ redisent ce qu'il vient de voir.
- **01-accueil-1 / suite1** (avant saisie) : les champs sont déjà remplis (4 000, 2, 56), mais aucun résultat ne s'affiche, seulement « Enter your own details to see the answer. ». De plus « Example: Not sure: show both » apparaît alors qu'aucun bouton n'est sélectionné. Il se demande si c'est cassé ou si ce sont ses valeurs. Et l'exemple parle de « €250,000 saved » et « arrive in January 2026 », deux champs qui n'existent pas dans le formulaire.
- **02-menu** : clair (Remote work / Retiring / Settling in). « Destination : Country pages » en liste déroulante est vague : il ne sait pas ce qu'elle contient.
- **03-spain-digital-nomad-visa** : très solide et sourcé. Le repli montre **2027 : €2,572** et **« 2026, wage over 12 months : €2,849 »**. Le texte ajoute « degree or 3 years of experience », « working relationship of at least 3 months », « client active for at least 1 year » et « Spanish clients up to 20 % ». Il réalise que son « Yes, €158 to spare » est fragile : à 2 600 €, il ne lui reste que 28 € s'il dépose en 2027, et il échoue si le consulat compte le salaire minimum sur 12 mois. L'accueil ne l'a pas prévenu.
- **04-portugal-d7-visa** : il comprend vite que ce n'est pas pour lui, grâce à « The D7 does not suit income from work » et au lien « Remote work instead? Portugal digital nomad visa → ». C'est bien fait.

## 4. Fonctions
| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Formulaire et résultat (accueil) | oui | oui | oui, c'est sa réponse | 5/5 |
| Choix « Where the money comes from » | oui | oui | oui | 4/5 |
| Champ âge | oui | oui | aucun effet visible | 2/5 |
| « Next step » vers la fiche Italie | oui | oui | oui | 4/5 |
| Sources (repli) | oui | oui | rassurant | 4/5 |
| « We keep your choice… Clear my choice » | oui | oui | moyen | 4/5 |
| Calculateur sur page visa (Espagne, année 2026/2027) | oui | oui | très utile, révèle le risque 2027 | 3/5 (le détail est caché dans les replis) |
| Replis « Open » de l'accueil | oui | oui | redondant pour lui | 3/5 |
| Menu | oui | oui | moyen | 4/5 |
| « See every programme and its source » | oui | oui | moyen | 4/5 |

## 5. Enchaînement et navigation
Le chemin principal est court : titre, formulaire, résultat, « Next step ». Les pages visa renvoient bien vers l'alternative (« Not working? Non-lucrative visa (no work allowed) » et « Remote work instead? »). Les défauts :
- l'accueil fait au moins 12 écrans, dont 9 de contenu secondaire ;
- la liste des visas « remote » n'est pas la même dans le résultat, dans le menu et dans les liens ;
- aucun lien direct depuis chaque ligne du résultat vers la fiche du visa : seule l'Italie est proposée en « Next step ».

## 6. Difficultés classées
1. **09-suite2 : « Spain… Yes, €158 to spare » sans réserve.** La page Espagne montre pourtant 2 572 € en 2027 et 2 849 € selon le mode de calcul. Sam croit que l'Espagne est acquise. Recommandation : ajouter une ligne d'alerte sous un « Yes » serré. Texte : « Yes, €158 to spare in 2026. From January 2027 the bar is €2,572: only €28 margin. »
2. **09-suite2 : incohérence Thaïlande / UAE / Portugal** entre le résultat et le menu. Sam doute de l'exhaustivité. Recommandation : alignez les 6 résultats et la rubrique « Remote work » du menu, avec les mêmes noms. Si le DTV est exclu, dites pourquoi : « Thailand DTV: savings test, not income: see its page → ».
3. **01-suite1 : état d'exemple trompeur** (champs remplis, pas de résultat, « Example: Not sure: show both » sans bouton sélectionné, 250 000 € d'épargne absents du formulaire). Recommandation : montrer le résultat de l'exemple, ou laisser les champs vides avec des placeholders. Texte : « Type your monthly income to see which visas you reach. »
4. **09-suite1 : âge demandé mais sans effet visible.** Recommandation : afficher son usage. Texte : « Age 24: retirement visas (from 50) left out. »
5. **09-suite2 : conditions hors revenu absentes du résultat** (diplôme ou 3 ans d'expérience, client actif depuis 1 an). Recommandation : ajouter une ligne sous chaque « Yes ». Texte : « Income OK. Also needed: degree or 3 years' experience, client for 1 year+. »
6. **09-suite2 : les lignes du résultat ne sont pas cliquables vers leur fiche.** Recommandation : faire de chaque nom de visa un lien.
7. **Jargon** : « DE Rantau Nomad Pass (tech) », « non-lucrative ». Texte : « Malaysia, nomad pass (tech jobs only) », « Spain, non-working residence visa ».
8. **09-1 : boutons « Working remotely? → » / « Retiring abroad? → » au-dessus du formulaire**, avec un risque de le détourner du formulaire. Recommandation : qu'ils sélectionnent le bouton « Where the money comes from » au lieu de partir ailleurs, ou les retirer.

## 7. À garder
- Le H1, qui reprend exactement sa recherche.
- « Independent site… no contact details asked ».
- Le format « Yes, €475 to spare » / « No, €1,080 short », qui est parfait.
- « Checked for: €2,600 a month, 1 person ».
- « Next step: Read what Italy asks besides income ».
- Les sources datées (BCE, 26 novembre 2026).
- Le garde-fou du D7 (« does not suit income from work »).
- Le tableau Espagne 2026/2027.

## 8. Notes
Clarté : 8/10
Facilité : 8/10
Utilité : 7/10

Ce que je n'ai pas vérifié : les images de référence 05 à 08 et 10, et l'exactitude juridique des seuils. Je n'ai fait que contrôler la cohérence interne (Italie 25 500 €/an donne 475 € de marge, Croatie et Portugal cohérents).
Le principal risque pour Sam : un « Yes » espagnol qui devient presque nul en janvier 2027, sans que l'accueil le dise.
