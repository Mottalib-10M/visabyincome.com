# Testeur 3 — senior méfiant (Robert, 61 ans, retraité, couple, pension 1 500 €/mois) — modèle opus — version 66cd81d

RAPPORT – Test naïf visabyincome.com, persona Robert (61 ans, retraité, pension 1 500 €/mois, couple, épouse 59 ans, veut savoir si ça suffit pour le Portugal)

J'ai ouvert les 99 captures et parcours.txt, rien d'autre.

1. CONCEPT

Après 5 secondes (01-accueil-1). Le titre « Easiest countries to immigrate to on your income » reprend le résultat Google, donc Robert se sent au bon endroit. La phrase « Enter what you live on each month: we check it against twelve visas » est claire. Le bouton « Retiring abroad? » lui parle tout de suite. La mention « no contact details asked » le rassure beaucoup, lui qui ne donne jamais son e-mail. Ce qu'il retient : « Je mets ma pension, on me dit dans quels pays j'ai le droit d'aller vivre. »

Après 2 minutes. Il a compris qu'il s'agit d'un seuil de revenu pour obtenir un titre de séjour. En revanche, il ne voit pas que le site ne dit pas si l'on peut VIVRE avec cette somme. La phrase qui le dit est cachée dans la page Method : « does not say which country suits you ». Il risque donc de confondre « mon revenu dépasse le minimum du visa » avec « ma pension suffit pour nous deux ».

- Pour qui : les retraités et les télétravailleurs. C'est clair.
- Bénéfice concret : savoir en une saisie si sa pension ouvre le visa, avec le minimum exact pour un couple.

2. TOUT LE MONDE PEUT-IL COMPRENDRE ?

Non, pas sans effort. Le cœur du parcours tient : un chiffre à taper, un verdict. Tout le reste décroche pour Robert :
- Les sigles et le jargon : « D7 », « O-A », « DE Rantau », « IPREM », « NHR (IFICI) », « TIE », « Beckham law », « non-lucrative », « passive income », « royalties », « movable or immovable property », « social security contributions ».
- Les calculs en pourcentage du salaire minimum.
- La page Method, avec « `src/data/params-2026.json` », un nom de fichier d'informaticien.
- Les pages sont longues, et Robert lit l'anglais lentement.

3. PARCOURS ÉCRAN PAR ÉCRAN

- 01-accueil-1 : compris. Le titre, la promesse et l'absence d'e-mail rassurent.
- 01-accueil-suite1/suite2 : il coince. Les champs sont déjà remplis (4 000 €, 2 personnes, 56 ans). En dessous, la mention « Enter your own details to see the answer. » est suivie d'une liste de « Yes, €2,620 to spare ». Il se demande si ce sont ses résultats ou non. Il peut lire « Portugal, D7 passive income visa – Yes » et croire que c'est réglé pour lui sans avoir rien tapé. Il voit aussi que le champ âge ne concerne que lui : « Et ma femme ? »
- 01-accueil-suite3 et replis : il y a un mur de texte. « measures its D7 passive-income visa in minimum wages of €920 » reste incompréhensible pour lui. Les boutons « Open » et les FAQ sont clairs mais nombreux.
- 01-accueil-suite4 à suite7 : il voit la liste de liens. Sous « Retiring or living on savings », il repère « Portugal D7 visa » grâce au mot Portugal, même sans comprendre « D7 ».
- 02-menu : clair, avec les rubriques « Retiring – Pension and passive-income visas ». C'est un bon repère. Le champ « Destination / Country pages » est flou.
- 03 (visa nomade Espagne) : pas pour lui. Il comprend « remote work » et passe son chemin. On lui parle de « Royal Decrees 126/2026 », ce qui est hors de sa portée.
- 04 (Portugal D7, exemple 4 000 €) : le sous-titre « residence visa for retirees » le rassure, c'est sa page. Il bute sur « A minimum, not a promise… the rule speaks of the wage after social security contributions ».
- 05 (meilleurs pays pour la retraite) : bonne page pour lui. Dans le tableau déplié, il lit « Portugal: D7 – Couple, €/month €1,380 – Minimum age None ». Ça le rassure pour l'âge de son épouse.
- 06 (s'installer en Espagne) : les boutons « A salary… / A pension / Savings or rents » sont très clairs. Il comprendrait. Mais on y croise « four times the IPREM index ».
- 07 (Method) : il abandonne la lecture. Le nom de fichier « src/data/params-2026.json » et les mentions « automated tests » le perdent. Il retient seulement que les sources sont officielles.
- 10-en-portugal-d7-visa-1500 (SON cas) : voir le détail ci-dessous.

Détail de son cas (10-…-1 et suite1). Il tape 1 500. Le champ affiche déjà « 1 adults » (son épouse) et « 0 children ». Il voit :
- « Your income reaches the minimum », en petit et en gris ;
- puis « €1,380 a month », en très gros.

Son réflexe : « 1 380 ? Mais j'ai 1 500 ! » Le gros chiffre est le seuil, pas son verdict. Le « oui » est écrit en petit. Plus bas, il comprend « Margin €120 », et c'est rassurant. Trois points l'inquiètent :
- « To show for 12 months €16,560 » : doit-il avoir 16 560 € sur un compte ?
- « You (100% of the minimum wage) » : « Je ne suis pas au SMIC, moi. »
- « Each child under 18 (30%) €276 » s'affiche alors qu'il a 0 enfant : « On me compte des enfants ? »

Enfin, l'encadré orange « a consulate can ask for more » face à 120 € de marge le laisse sans savoir si c'est suffisant. Il ne sait pas non plus si les 1 500 € s'entendent avant ou après impôts : le champ ne le dit pas.

4. CHAQUE FONCTION

- Calculateur de l'accueil (12 visas) : trouvé, compris à moitié (exemple pré-rempli contradictoire), utile. Évidence 3/5.
- Boutons « Working remotely? / Retiring abroad? » : trouvés, compris, utiles. 5/5.
- Menu ☰ (rubriques Remote work / Retiring / Settling in) : trouvé, compris. Les intitulés en sigles le freinent. 4/5.
- Calculateur Portugal D7 : trouvé (par le menu ou les liens), compris pour la saisie, très utile. Le verdict est mal hiérarchisé. 3/5.
- Calculateur « Best places to retire » : compris, avec des verdicts « Reached » nets. Utile pour comparer. 4/5.
- Replis « Open » et FAQ : trouvés et compris (consigne « tap « Open » »). Utilité moyenne, contenu jargonneux. 3/5.
- « Read the rest of this answer » : trouvé. Long à lire pour lui. 3/5.
- Tableaux par taille de foyer : très lisibles (« A couple – Per month »). 4/5.
- Mention « Your choice stays on this device only… Forget it » : rassurante, mais « Forget it » est ambigu. 3/5.
- Sources et page Method : sérieuses mais illisibles pour lui. 2/5.

5. ENCHAÎNEMENT ET NAVIGATION

- Le fil d'Ariane « Home / Portugal D7 visa » et le menu sont clairs.
- L'accueil ne mène pas directement à « Portugal ». Il faut deviner que « D7 » est le visa des retraités.
- Le nombre de personnes se compte de deux façons selon la page. Sur l'accueil et la page 05, c'est « People moving, you included » = 2. Sur la page D7, c'est « Other adults coming with you » = 1. Si Robert avait tapé 2 par habitude, il aurait obtenu un seuil plus élevé, et peut-être un « non » à tort.
- Chaque page se termine par les mêmes blocs (FAQ, Related, Sources, Written by), ce qui fait beaucoup de défilement.

6. DIFFICULTÉS CLASSÉES

1) 10-…-suite1 : le gros chiffre « €1,380 a month » se lit comme son résultat, le « oui » est en petit. Mettre le verdict en gros, le seuil en dessous.
   Texte proposé : « Yes – your €1,500 is enough for this visa. Minimum for a couple: €1,380 a month. You are €120 above. »

2) 10 et tout le site : le site ne dit pas que réussir le seuil ne veut pas dire pouvoir vivre avec. Robert croit avoir sa réponse complète. Ajouter une ligne sous le verdict.
   Texte proposé : « This is the legal minimum for the visa, not what daily life in Portugal costs. »

3) 10 : « To show for 12 months €16,560 » est mal compris (somme à avoir en banque ?).
   Texte proposé : « Over one year, your pension must add up to at least €16,560. »

4) 10 : la marge de 120 € et « a consulate can ask for more » angoissent sans donner de repère. Dire clairement si la marge est mince et quoi faire.
   Texte proposé : « Your margin is small. Some consulates ask for more: check with the Portuguese consulate before applying. »

5) 01-accueil-suite1 : l'exemple pré-rempli affiche des « Yes » sous « Enter your own details to see the answer. » Masquer la liste tant que rien n'est saisi, ou titrer clairement.
   Texte proposé : « Example only (couple on €4,000). Type your own income above. »

6) Accueil, 05 et 10 : le comptage des personnes est incohérent (« you included » contre « other adults »). Utiliser partout la même question.
   Texte proposé : « Is your spouse or partner coming? Yes / No »

7) 10 : la ligne enfants s'affiche avec 0 enfant, et « You (100% of the minimum wage) » trouble. Masquer les lignes à zéro.
   Textes proposés : « You: €920 » et « Your spouse: €460 ».

8) Partout : les sigles et le jargon (D7, IPREM, NHR/IFICI, TIE, O-A, passive income, non-lucrative, src/data/…json). Ajouter une explication courte à la première occurrence et retirer le nom de fichier.
   Textes proposés : « D7 (Portugal's retirement visa) » ; « Pension or passive income » devient « Your pension or other regular income (rent, savings interest) » ; préciser « after tax ? » ou « before tax » sous le champ de revenu.

7. À GARDER

- « Independent site: not a government, not a migration agent, no contact details asked. »
- Le bouton « Retiring abroad? ».
- Le sous-titre de la page D7 : « residence visa for retirees ».
- Un seul chiffre à taper, avec un résultat immédiat et chiffré.
- « Margin €120 ».
- Les tableaux « A couple – Per month ».
- « Minimum age None ».
- « Your choice stays on this device only and is never sent anywhere. »
- Les dates de vérification visibles.

8. NOTES

Clarté : 7/10
Facilité : 6/10
Utilité : 7/10

Notes sur la notation : la Facilité est à 6 parce qu'il atteint son verdict mais hésite sur le gros chiffre et sur le chemin vers « D7 ». L'Utilité est à 7 parce que la réponse « visa : oui, avec 120 € de marge » est bien là pour son cas, mais pas la réponse à « assez pour vivre à deux ».

Limites : je n'ai jugé que les captures. La destination réelle du bouton « Retiring abroad? » n'est pas visible.
