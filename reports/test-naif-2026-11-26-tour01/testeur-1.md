# Testeur 1 — cœur de cible (Claire, 45 ans, salariée en télétravail, foyer de 3, 3 500 €/mois) — modèle opus — version 66cd81d

RAPPORT – Test naïf visabyincome.com, tour 01 – Persona : Claire, 45 ans, salariée britannique en télétravail pour Londres, mariée, un enfant, 3 500 €/mois. Sa question : « Can the three of us move to Spain on my salary? »

J'ai ouvert les 102 captures dans l'ordre, ainsi que parcours.txt.

VERDICT EN BREF
Claire obtient sa réponse : « Non, il vous manque 163 € par mois. » Elle l'obtient seule, en moins d'une minute, sur la page Spain digital nomad visa. Trois choses gâchent cette réponse :
- l'écran met en très gros le seuil (« €3,663 a month ») et laisse le verdict en petit gris ;
- rien ne lui dit quoi faire ensuite ;
- le seul lien proposé l'envoie vers un visa qui interdit de travailler.

1. CONCEPT

Après 5 secondes (01-accueil-1). Elle lit « Easiest countries to immigrate to on your income » puis « Enter what you live on each month: we check it against twelve visas that need no investment. » Elle comprend : « je tape ce que je gagne, on me dit dans quels pays je peux aller. » C'est cohérent avec le résultat Google qu'elle a vu. Le bouton « Working remotely? → » lui parle tout de suite. La phrase « Independent site: not a government, not a migration agent, no contact details asked » la rassure.

Après 2 minutes. C'est un site de calculateurs, avec une page par visa et un seuil de revenu calculé selon la taille du foyer. C'est clair. Il s'adresse aux télétravailleurs et aux retraités qui ne veulent pas investir. Le bénéfice concret : savoir en un chiffre si son revenu suffit, et de combien.

Ce qui brouille le concept :
- Avant toute saisie, le calculateur affiche déjà une liste de « Yes, €2,620 to spare »…, juste sous « Enter your own details to see the answer. » (01-accueil-suite1). Elle peut croire un instant que ces « Yes » la concernent.
- Sur 03, le titre du résultat dit « Your income is enough », suivi aussitôt de « Enter your own details to see the answer. » Les deux phrases se contredisent.

2. « TOUT LE MONDE PEUT-IL COMPRENDRE ? »

Oui pour le principe et pour le verdict brut. Ça décroche à quatre endroits :
- Le vocabulaire : « non-lucrative », « IPREM », « D7 », « O-A », « DE Rantau », « telework », « Beckham law », « TIE », « IFICI », « SMI ». La page méthode affiche même « `src/data/params-2026.json` » : c'est du jargon de développeur visible par le public.
- Les deux seuils espagnols : « paid 14 times » d'un côté, « If the consulate spreads the wage over 12 months » de l'autre. Claire ne sait pas lequel s'applique à elle, au consulat de Londres. La FAQ parle de Canberra, ce qui ne l'aide pas.
- Le décompte du foyer change d'une page à l'autre. Espagne : « People moving, you included ». Portugal : « Other adults coming with you » + « Children under 18 ». Un parent peut compter deux fois.
- Les vraies conditions d'accès (« a degree or 3 years of experience… employer or client active for at least 1 year ») sont enfouies dans « Read the rest of this answer ». Claire ne lit pas les longs paragraphes : elle ne les verra pas.

3. PARCOURS ÉCRAN PAR ÉCRAN

- 01-accueil-1 : compris. Le titre, la promesse et les deux boutons sont clairs. Le calculateur commence dès le premier écran.
- 01-accueil-suite1 et suite2 : coince. L'exemple « married couple aged 56 and 54… €250,000 saved » ne lui ressemble pas. La liste de « Yes » apparaît avant sa saisie. Le message « Enter your own details » est noyé dans la liste. Les centimes (« €2,261.38 », « €810.93 ») font sérieux mais fatiguent.
- 01-accueil-suite3 et suite4 : un long paragraphe chiffré, sept replis « Open », puis une liste de liens. Elle ne lit pas. Les liens sont utiles mais nombreux. « Spain digital nomad visa » est repérable.
- 01-accueil-suite5 à suite7 : la FAQ est correcte. « Does a residence visa make me a tax resident? » l'intéresse.
- 01-accueil-replis : le menu « Where the money comes from » propose « Remote work / Pension or savings / Not sure: show both ». C'est clair. Le paragraphe déplié donne des montants en baht et en MX$ : elle décroche.
- 02-menu : compris. On y trouve « Remote work » puis « Spain digital nomad visa ». La liste est longue mais bien rangée.
- 03 (Spain nomad, exemple) : le titre « the income your household needs » est parfait pour elle. Le résultat-exemple coince : « Your income is enough / Enter your own details to see the answer. » Il affiche aussi deux nombres empilés (« Margin €642.25 », puis « €3,917.38 ») qui n'ont pas la même nature : une marge, puis un seuil total. Ce n'est pas dit.
- 04 (Portugal D7) : elle comprend vite que ce visa n'est pas pour elle (« retirees… rents, dividends »). Le repli le confirme : « The D7 does not suit income from work ». C'est utile, mais caché.
- 05 (Retire) : hors sujet pour elle. Elle y voit pourtant « Spain: Non-lucrative visa… no work allowed », une information clé qu'elle n'aura pas ailleurs.
- 06 (How to move to Spain) : c'est la page la mieux taillée pour elle (« A salary from a firm abroad »). Le tableau déplié donne « 3 people / Digital nomad visa €3,663 ». Sa réponse est là, mais il faut ouvrir le repli.
- 07 (Method) : elle n'irait pas. Si elle y va, « src/data/params-2026.json » et « 6. Tests » lui sont incompréhensibles.
- 08-…-3-3500-1 et suite1 (SON CAS) : les champs sont simples et se remplissent bien. Le résultat :
  - « Your income is below the threshold » en petit gris ;
  - « €3,663 a month » en très gros ;
  - « Missing €163 » ;
  - « If the consulate spreads the wage over 12 months €4,273.50 ».
  Elle comprend « non, il manque 163 € », mais après une hésitation : le gros chiffre est le seuil, pas sa réponse. Le « If… 12 months » sans verdict l'inquiète : il lui manquerait alors 773,50 €, mais le site ne le dit pas. Le détail « You / First family member / Each further member » lui permet de comprendre qui coûte quoi. C'est bien.
- 08-suite2 : « Your choice stays on this device only… Forget it » la rassure, même si « choice » est un mot étrange pour des chiffres tapés. Le lien « Or living from savings? Non-lucrative visa → » est un piège : ce visa interdit de travailler et demande 3 600 € pour trois personnes. Elle échouerait aussi, et pour une autre raison.
- 08-suite3 à suite6 : replis, FAQ, pages liées. Aucune piste du type « que faire s'il me manque 163 € ».
- 08-replis : la liste « 2026 / 2027 » se déroule. Nous sommes fin novembre 2026 : si elle dépose en 2027, le seuil monte (single 2 572 €). Rien ne l'en avertit près du résultat. Le texte déplié « You also need a degree or 3 years of experience… » est essentiel mais enfoui.
- 09 (cas tiers, accueil saisi) : le résultat « 2 of 6 » avec « Yes, €158 to spare / No, €133.49 short » est bien plus lisible que celui de la page Espagne. Les deux formats sont incohérents entre eux.
- 10 (cas tiers, D7 à 1 500 €) : même hiérarchie que sur son écran. Le gros « €1,380 a month » est le seuil, « Margin €120 » est la réponse.

4. FONCTIONS (trouvée / comprise / utile / évidence sur 5)

- Calculateur de l'accueil « Which visas does your income reach? » : trouvé, compris, utile (il compare les pays). Évidence 4/5. Point faible : l'exemple pré-rempli est trompeur.
- Boutons « Working remotely? » et « Retiring abroad? » : trouvés et compris. Elle ne sait pas où ils mènent. Évidence 4/5.
- Calculateur Spain digital nomad : trouvé, compris, très utile. Évidence 3/5 : le verdict n'est pas mis en avant.
- Sélecteur « Year you apply » : compris. Son effet est sous-estimé : rien ne l'invite à tester 2027. Évidence 3/5.
- Replis « Open » : compris (« tap « Open » on the topic you need »). Peu utilisés par elle. Évidence 3/5.
- Tableaux par taille de foyer (dans les replis) : très utiles, mais cachés. Évidence 2/5.
- FAQ : comprise, utilité moyenne pour elle (Canberra). Évidence 4/5.
- Menu ☰ : complet et lisible. Évidence 4/5.
- « Forget it » / mémoire locale : compris et rassurant. Évidence 4/5.
- Liens de rebond (« Or living from savings? ») : compris, mais trompeurs dans son cas. Évidence 2/5.
- Sources et méthode : rassurantes de loin. Illisibles pour elle. Évidence 2/5.

5. ENCHAÎNEMENT ET NAVIGATION

Accueil → « Working remotely? » ou le menu → page Espagne : c'est fluide, avec un fil d'Ariane « Home / Spain digital nomad visa ». Les pages ont toutes la même trame : héros, calculateur, résumé, replis, FAQ, pages liées, sources. C'est rassurant une fois compris.

Les problèmes :
- les champs changent d'une page à l'autre (personnes vs adultes + enfants) ;
- les formats de résultat changent (« Yes/No… short » à l'accueil, gros seuil + « Missing » sur les pages pays) ;
- aucune sortie après un « non » : pas de « voir les autres pays pour 3 personnes à 3 500 € ».

Pourtant, l'accueil sait faire cette comparaison et la saisie est mémorisée : le pont serait facile à poser.

6. DIFFICULTÉS CLASSÉES

1) 08-suite1 – Le verdict n'est pas le titre. Vécu : son œil tombe sur « €3,663 a month » et elle croit un instant que c'est bon, ou que c'est son revenu. Recommandation : mettre le verdict en gros et le seuil en dessous.
   Remplacement : « No – €163 a month short » en gros, puis « Needed for 3 people in 2026: €3,663 a month ».

2) 08-suite1 – Le second seuil n'a pas de verdict. Vécu : « €4,273.50 », est-ce pire pour moi ? Recommandation : en donner le verdict.
   Remplacement : « If your consulate counts the wage over 12 months: €4,273.50 needed – €773.50 short ».

3) 08-suite2 – Il n'y a pas d'étape suivante, et le seul lien est un mauvais conseil. Recommandation : supprimer ou conditionner le lien non-lucratif pour un revenu de travail, puis ajouter des pistes.
   Remplacement : « Not enough for Spain? See which countries your €3,500 reaches for 3 people → » et « Non-lucrative visa: no work allowed, so it does not fit a salary. »

4) 08 / 03 – Les autres conditions d'accès sont invisibles. Vécu : elle croit que seul l'argent compte. Recommandation : afficher sous le résultat trois puces courtes, toujours visibles.
   Remplacement : « Also needed: employer outside Spain active 1+ year · 3+ months with them · degree or 3 years' experience. »

5) 08-replis – Le piège de l'année. Vécu : elle laisse 2026 alors qu'elle déposera sans doute en 2027. Recommandation : ajouter une ligne sous le champ.
   Remplacement : « Applying from January 2027? The threshold rises – choose 2027. »

6) 01-accueil-suite1 / 03-suite1 – L'exemple pré-rempli se contredit (« Your income is enough » + « Enter your own details to see the answer », « Yes » affichés avant toute saisie). Recommandation : soit vider les champs, soit titrer franchement.
   Remplacement : « Example only (couple on €4,000) – type your own figures above ».

7) 08-1 – Le champ revenu est ambigu : brut ou net ? Mon salaire en livres ? Recommandation : préciser sous le champ.
   Remplacement : « Gross monthly pay, converted to euros ».

8) Tout le site – Jargon et incohérences de champs (« non-lucrative », « IPREM », « telework », « src/data/params-2026.json » ; « People moving » vs « Other adults » + « Children »). Recommandation : un seul modèle de foyer partout, retirer le chemin de fichier de la page méthode, et ajouter un sous-titre en clair.
   Remplacement : « Non-lucrative visa (living on savings or a pension, no work) ».

7. À GARDER
- La promesse de l'accueil et la phrase « Independent site: not a government, not a migration agent, no contact details asked. »
- Les boutons « Working remotely? » et « Retiring abroad? ».
- Le titre « Spain digital nomad visa: the income your household needs » : c'est exactement sa question.
- Le détail ligne par ligne « You (200%) / First family member (75%) / Each further member (25%) » : elle voit ce que coûte son mari et son enfant.
- « Missing €163 » : concret, chiffré, honnête.
- Le format de l'accueil « 2 of 6 » + « Yes, €X to spare / No, €X short ». C'est le meilleur format du site : à généraliser.
- La mémoire locale avec « Forget it ».
- Les tableaux par foyer (06 : « 3 people – Digital nomad visa €3,663 »).
- La page 06 et son choix « A salary from a firm abroad ».

8. NOTES
Clarté : 7/10
Facilité : 7/10
Utilité : 7/10

(Clarté : elle sait dès l'accueil ce que fait le site ; les « Yes » pré-affichés et le jargon brouillent. Facilité : elle trouve son résultat seule et vite, mais hésite sur le gros chiffre qui n'est pas le verdict. Utilité : la réponse à sa question est là, « non, 163 € de moins », mais sans suite ni conditions visibles, et avec un lien qui la mène vers un visa interdit aux salariés.)

Limites : je n'ai lu que les captures et parcours.txt. Les pages ont été coupées après 6 écrans (12 pour l'accueil), et le repli « 3 people » du tableau 2027 n'était pas visible dans ses captures.
