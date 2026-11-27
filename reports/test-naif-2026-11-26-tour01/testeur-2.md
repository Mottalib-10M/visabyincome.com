# Testeur 2 — jeune impatient (Sam, 24 ans, développeur indépendant, seul, 2 600 €/mois) — modèle opus — version 66cd81d

RAPPORT – Test naïf visabyincome.com, tour 01 – Persona : Sam, 24 ans, développeur freelance, clients à l'étranger, 2 600 €/mois, part seul. Sa question : « Where can I go with what I earn? »

1. CONCEPT

Au bout de 5 s (01-accueil-1) : le titre « Easiest countries to immigrate to on your income » reprend presque mot pour mot le résultat Google, donc Sam sait qu'il est au bon endroit. La phrase « Enter what you live on each month: we check it against twelve visas that need no investment » lui dit quoi faire. Le bouton « Working remotely? → » lui parle directement. « Independent site: not a government, not a migration agent, no contact details asked » le rassure : pas de piège à leads.

Au bout de 2 min (09-en-2600-1-24-1-suite1) : il a sa réponse, « Programmes your income reaches 2 of 6 », avec Italie et Espagne en « Yes », et pour les autres l'écart exact (« No, €133.49 short »). Pour lui, le site est un comparateur : je tape mon revenu, il me dit quels visas nomades je peux avoir.

Est-ce clair : oui, très. Pour qui : les gens qui travaillent à distance, les retraités et ceux qui vivent de leurs rentes. Bénéfice concret : une liste de pays classée avec la marge ou le manque en euros. C'est exactement sa question.

2. « TOUT LE MONDE PEUT-IL COMPRENDRE ? »

Verdict : oui pour l'essentiel (taper un revenu, lire Yes ou No). Ça décroche à trois endroits :
- L'exemple par défaut se contredit : « Enter your own details to see the answer. » s'affiche juste au-dessus de douze lignes « Yes, … to spare » (01-accueil-suite1, 03-…-suite1, 04-…-suite1, 05-…-suite1).
- On annonce « twelve visas », puis le résultat dit « 2 of 6 », sans expliquer où sont passés les six autres.
- Le jargon dans les pages détaillées : « 200% of the minimum wage », « IPREM », « paid 14 times », « spreads the wage over 12 months », « DE Rantau », « O-A », « D7 », « Beckham law », « IFICI ». Sam saute ces passages. Un lecteur moins à l'aise lâcherait.

3. PARCOURS ÉCRAN PAR ÉCRAN

- 01-accueil-1 : compris. Il fait défiler jusqu'au formulaire « Which visas does your income reach? ».
- 01-accueil-suite1 : coince un peu. Il lit « Example for a married couple aged 56 and 54 … with €250,000 saved » : ce n'est pas lui. Puis « Enter your own details to see the answer. » alors que les réponses sont déjà affichées dessous. Il hésite : c'est mon résultat ou pas ? Le champ « Your age » l'étonne pour du travail à distance.
- 01-accueil-suite2 : douze « Yes » pour l'exemple. Ça donne une fausse idée de facilité : tout est vert.
- 01-accueil-suite3 à suite7 : un long texte, puis des sections « Open ▾ », une liste de liens, une FAQ et « Written by Radif Partners ». Il n'ira pas jusque-là. C'est rassurant pour la crédibilité, mais ce n'est pas lu.
- 01-accueil-replis : le menu déroulant « Where the money comes from » propose « Remote work / Pension or savings / Not sure: show both ». Il choisit « Remote work » en se demandant si le freelance compte, car le mot « freelance » n'apparaît pas.
- 02-menu : compris (Remote work / Retiring / Settling in). La liste « Destination – Country pages » paraît inutile, et « Thailand DTV visa » apparaît ici, mais pas dans son résultat.
- 03 (Spain digital nomad visa) : le principe se comprend, mais l'encadré mélange les natures de chiffres : « You (200%…) €2,442 », « First family member €915.75 » (des seuils), puis « Margin €642.25 » (un écart), puis « If the consulate spreads the wage over 12 months €3,917.38 » (un autre seuil). Dans les replis, il découvre l'information clé pour lui : « 1 person 2027 €2,572 » et « 2026, wage over 12 months €2,849 ». Avec 2 600 €, il passe tout juste en 2027 et échoue si le consulat compte sur 12 mois. Le texte ajoute « a degree or 3 years of experience … an employer or client active for at least 1 year ». À 24 ans, ça l'inquiète, et rien de tout ça ne figure sur l'accueil.
- 04 (Portugal D7) : il comprend que ce n'est pas pour lui : « The D7 does not suit income from work … the digital nomad visa, at 4 times the minimum wage, is the one that applies. » C'est clair et honnête.
- 05 (retraite) : hors sujet pour lui. Il voit tout de suite que ça ne le concerne pas, grâce au titre.
- 06 (How to move to Spain) : il apprécie les choix « Freelance clients abroad » : enfin ses mots à lui. « Choose what you will live on / Choose to see your result. » est clair.
- 07 (Method) : crédible (sources officielles, tests). Mais « `src/data/params-2026.json` » en plein texte : en tant que dev, il sourit. Pour un non-dev, c'est du charabia. « UAE dirham amounts are never converted: enter them in dirhams. » le trouble : on lui demande partout des euros.
- 08 (cas d'un autre, 3 personnes, 3 500 €) : « Your income is below the threshold » puis, en très gros, « €3,663 a month ». On croit d'abord que c'est le montant qui manque, alors que c'est le seuil. Le vrai manque, « Missing €163 », est en petit plus bas.
- 09-en-2600-1-24-1 (SON CAS) : compris en moins d'une minute. « 2 of 6 », « Italy, Digital nomad visa – Yes, €475 to spare », « Spain, Digital nomad (telework) visa – Yes, €158 to spare », « Malaysia, DE Rantau Nomad Pass (tech) – No, €133.49 short », « UAE – No, €589.07 short », « Croatia – No, €1,022.50 short », « Portugal, Remote work visa – No, €1,080 short ». C'est la réponse exacte à sa question. Ce qui coince :
  (a) Le « Yes » pour l'Espagne ne prévient ni du seuil 2027 (2 572 €), ni du calcul sur 12 mois (2 849 €), ni des conditions de diplôme ou d'ancienneté.
  (b) Les lignes de résultat n'ont pas l'air de liens (ni soulignées ni fléchées, contrairement au reste). Il ne sait pas comment aller voir le détail de l'Italie.
  (c) La Thaïlande (DTV) manque et rien ne dit pourquoi.
  (d) « Your choice stays on this device only … Forget it » le rassure.
- 10 (cas d'un autre, D7 à 1 500 €) : cohérent. « Margin €120 » et « To show for 12 months €16,560 » sont clairs.

4. FONCTIONS

- Calculateur de l'accueil : trouvé oui, compris oui, utile oui (très). Évidence 4/5. Il perd un point à cause de l'exemple contradictoire et du « 2 of 6 » non expliqué.
- Boutons « Working remotely? → » / « Retiring abroad? → » : trouvés oui, compris oui, utiles oui (une entrée par profil). Évidence 4/5.
- Calculateurs par pays (03, 04, 08, 10) : trouvés via le menu et les liens, compris dans l'ensemble, utiles pour le détail. Évidence 3/5 à cause des libellés mélangés (Margin, seuil, 12 mois) et du gros chiffre ambigu en 08.
- Sélecteur « Year you apply » (03) : trouvé oui, compris oui. Utile, mais Sam ne pensera pas à passer à 2027 alors que c'est son cas réel. Évidence 3/5.
- Sections « Open ▾ » et FAQ : trouvées oui, comprises oui, utiles moyennement. On n'y va que si on doute. Évidence 4/5.
- Menu ☰ : trouvé oui, compris oui, utile oui. Évidence 4/5.
- « Forget it » / mémoire locale : trouvé oui, compris oui, utile oui (rassurant). Évidence 4/5.
- Page Method : trouvée via un lien de bas de page, comprise oui. Peu utile pour Sam, mais elle fait confiance. Évidence 3/5.

5. ENCHAÎNEMENT ET NAVIGATION

Le chemin principal est court : accueil, 4 champs, résultat immédiat. Le fil d'Ariane « Home / … » est présent partout. Les liens croisés sont bons (« Remote work instead? Portugal digital nomad visa → », « Or living from savings? Non-lucrative visa → »). Le problème principal : le résultat de l'accueil est une impasse visuelle. Rien n'invite à taper « Spain » ou « Italy » pour voir les conditions, seulement un « See every programme and its source → » générique. Les pages sont aussi très longues après l'outil (texte, replis, FAQ, liens, auteur, avec un bloc « Site published by Radif Partners » répété deux fois par page). Les chiffres sont cohérents d'une page à l'autre (2 442 € pour l'Espagne partout), ce qui renforce la confiance.

6. DIFFICULTÉS CLASSÉES

1) 09-…-suite1 : le « Yes, €158 to spare » pour l'Espagne donne une fausse sécurité. Sam ne voit pas qu'en 2027 il ne lui reste que 28 € de marge, qu'il échoue si le consulat compte sur 12 mois, ni qu'il faut un diplôme ou 3 ans d'expérience. Recommandation : sous chaque « Yes » serré, ajouter une ligne d'alerte. Texte : « Tight: from Jan 2027 Spain asks €2,572 (you keep €28); some consulates ask €2,849. Also needs a degree or 3 years' experience. »
2) 01-accueil-suite1, 03, 04, 05 : la phrase « Enter your own details to see the answer. » sous un résultat déjà affiché. Remplacer par : « This is an example. Type your own figures above to see yours. »
3) 01-accueil-1 → 09 : on annonce « twelve visas », on obtient « 2 of 6 ». Remplacer par : « 2 of 6 remote-work visas » et ajouter « (6 more for pensions and savings: choose "Not sure: show both") ».
4) 09-…-suite1 : les lignes de résultat ne ressemblent pas à des liens. Rendre chaque pays cliquable avec une flèche, par exemple « Spain, Digital nomad visa → », vers sa page.
5) 01-accueil-replis : « Remote work » ne dit pas si le freelance compte. Texte : « Remote work (salary or freelance clients abroad) ».
6) 08 : le gros chiffre sous « Your income is below the threshold » est le seuil, pas le manque. Mettre le manque en gros : « You're €163 short » puis, en dessous, « Threshold for 3 people: €3,663 a month ».
7) 03-…-suite1 : l'encadré mélange seuils, marge et seuil alternatif sans hiérarchie. Regrouper ainsi : « Threshold: €3,357.75 · Your margin: €642.25 · If counted over 12 months: threshold €3,917.38 ».
8) Thaïlande DTV : présente dans le menu, absente du résultat sans explication. Soit l'inclure, soit ajouter : « Thailand DTV not compared here: it is not income-based. » (à vérifier). Accessoire : retirer « `src/data/params-2026.json` » de la page Method, ou le remplacer par « one single data file ».

7. À GARDER

- Le titre de l'accueil, aligné sur la promesse Google.
- Le résultat « 2 of 6 » avec « Yes, €X to spare » ou « No, €X short » : direct, chiffré, sans blabla.
- « Independent site … no contact details asked » et « Your choice stays on this device only … Forget it ».
- Les choix « Freelance clients abroad / A salary from a firm abroad » de la page 06.
- La franchise de la page D7 : « The D7 does not suit income from work … ».
- Le sélecteur 2026/2027 et les tableaux par taille de foyer.
- Les sources officielles affichées sous chaque résultat.

8. NOTES

Clarté : 8/10
Facilité : 8/10
Utilité : 7/10

(Pour l'utilité : la réponse à sa question est bien là, mais le « Yes » pour l'Espagne est fragile, et les conditions hors revenu et le seuil 2027 n'apparaissent pas là où il lit son résultat.)

Limites de l'avis : il repose uniquement sur les captures. La page Italie et la destination des boutons « Working remotely? » n'ont pas été capturées, donc je ne peux pas juger le détail des conditions italiennes.
