# Rapport de construction — site n° 27 « Visas de résidence sans investissement » (monde, EN) — 2026-11-26

## Domaine
- Préféré : **visabyincome.com** (libre, passé vierge, rien acheté). Autres : residencybyincome.com, residencevisacheck.com. Détail : `reports/DOMAINES.md`.

## État
- Dossier : `a-publier/Mottalib-10M/visabyincome.com`, port 6527. Préparation : `reports/niches-2026-11-25/agents/expatriation/prep-site-27/`.
- 25 pages de contenu (accueil + 24, chacune un outil propre) + 9 pages de service + 1 embed (`/embed/visa-income-checker/`) = 35 pages dans dist (27 indexables).
- `npm run build` : 0 erreur. `npx vitest run` : 100/100 (dont 14 tests moteur calculés à la main). `npm run check:statique` : sortie 0, chaque contrôle à 0 (check-sources : 27 sources, 0 morte). Seuls avertissements : check-simulateurs « liste courte réglée d'avance » sur 12 outils (non bloquant).
- Pas de testeurs, captures, check:navigateur, Playwright (consigne de la vague). Volumes page par page : non mesuré (pas de Keyword Planner).
- `git init` + commit local, aucun remote, aucun push, aucun déploiement, aucun DNS.

## Paramètres sourcés (texte officiel lu, URL dans `src/data/params-2026.json`)
- ES : SMI 2026 1 221 € ×14 (RD 126/2026) et 2027 1 286 € ×14 (RD 1013/2026) ; IPREM 600 €/mois (Ley 31/2022 prorogée) ; visa nomade 200 %/75 %/25 % SMI, frais 73,26 €, durées (Ley 14/2013, FAQ UGE) ; non lucratif 400 % + 100 % IPREM, 1 an puis 2 ans, fenêtre −2/+3 mois, 183 jours, silence = accord à 3 mois (RD 1155/2024) ; longue durée 5 ans, absences 6/10/18 mois ; Beckham 24 %/47 %, 600 000 €, année + 5 (LIRPF art. 93).
- PT : RMMG 2026 920 € (DL 139/2025) ; visa nomade 4 × RMMG moyenne 3 mois, frais 110 € (portail MNE) ; IFICI 20 %, 10 ans consécutifs, 5 ans de non-résidence, reprise après retour (EBF art. 58-A).
- IT : nomade 3 × 8 500 € (consulat Londres) ; résidence élective ≥ 31 000 €/an par demandeur, assurance 30 000 € (consulat Adelaide, 14.8.2026).
- HR : 3 622,50 €/mois, 43 470/65 205 €, +10 % du salaire net moyen par membre, 18 mois, attente 6 mois, frais police/ambassade (MUP).
- MY : DE Rantau 36 000/60 000 USD, RM 1 080 + 540, 3-12 mois + 3 renouvellements, 48 mois (FAQ MDEC v11.0).
- TH : DTV 500 000 THB (checklist KL) ; O-A 50 ans, 65 000 THB/mois ou 800 000 THB, assurance 3 M THB (ambassade Doha) ; Privilege Bronze → Reserve.
- MX : consulat de Washington 2026, temporaire 83 640 MXN nets/mois ou 1 394 000 MXN ; permanent retraité 139 400 MXN ou 5 576 000 MXN, 62 ans ; frais 56 USD.
- AE : télétravail 3 500 USD/mois, 1 an ; retraite 55 ans, 15 ans de travail, (bien 1 M AED **et** épargne 1 M AED) ou 180 000 AED/an (240 000 depuis Dubaï), 5 ans (u.ae).
- Change : taux de référence BCE du 26.11.2026. AED jamais converti (aucun taux lu).

## À relire — état AVANT la relecture du 2026-11-26 (voir « Relecture » en fin de fichier pour l'état à jour)
- PT D7 : Portaria 1563/2007 art. 2 (pourcentages demandeur/famille) non lisible sur le DRE → l'outil compare à 1 RMMG et le dit ; Portaria 760/2009 vue seulement en extrait de recherche.
- PT AIMA (renouvellements, résidence permanente, frais) : certificat TLS invalide, `curl -k` refusé → non couvert, dit sur les pages.
- ES : frais TIE (modèle 790-012) non trouvés → non affichés. RD 1155/2024 art. 63.5 (TIE dans le mois) lu en préparation, absent de l'extrait copié : à relire.
- IT : majorations conjoint/enfant et frais de visa vus seulement en extrait (non affichés) ; nomade : frais et durée du permis non indiqués.
- MX : base des montants (278,80 MXN/jour) = notre lecture, non affirmée comme salaire minimum ; autres consulats différents.
- TH : O-A Doha daté 12.4.2024 ; DTV checklist KL 2024 ; Privilege : type de visa et prix famille non lus.
- SERP : budget WebSearch partagé épuisé, SERP à refaire dans Chrome (US/UK).
- Réserve sans page (source officielle non lue) : Panama, Philippines (SRRV), Grèce, Costa Rica, MM2H, etc. (liste dans PLAN-PAGES.md).

## Reste à faire
- Volumes Keyword Planner par page ; SERP Chrome ; testeurs naïfs et check:navigateur (vague suivante) ; relectures ci-dessus ; achat du domaine (lot de 15) et déploiement par l'utilisateur.

## Défauts de fabrique rencontrés
1. `_trame/new-site.py` l. 174-178 : la ligne du registre `_trame/icones-drapeau.txt` n'est écrite que si `flag` est défini ; un site multi-pays sans drapeau n'y figure pas → **ligne visabyincome.com absente** (non ajoutée à la main). `gen-flag-icon.py` n'a pas de cas « monde ». Même constat que le n° 18.
2. Gabarit copié du pilote : `BaseLayout.astro` (l. 198) portait en dur la mention Open Government Licence (UK) → retirée ici, car le site ne réutilise aucune donnée OGL ; check-droits la réclamait sur l'embed.
3. `check-seo`/`check-snippets` refusent un titre ouvert par le pays alors que le pays fait partie du terme-clé (« spain digital nomad visa ») → `scripts/titres-exceptions.txt` justifié ajouté dans le site.
4. Outils de recherche : budget WebSearch partagé (200) épuisé ; `curl -k` refusé par le classifieur (AIMA illisible).
- Icône copiée dans `_trame/icones-propres/visabyincome.com.svg`. Disque : ~5 Go libres en fin de travail.

## Relecture du 2026-11-26 (avant la phase de test)

Méthode : chaque source rouverte ce jour (WebFetch, ou téléchargement du texte officiel et lecture du texte brut). Plan de test : `reports/PLAN-TEST.md`.
`npm run build` 0 erreur · `npx vitest run` 100/100 · `npm run check:statique` sortie 0 (30 sources, 0 morte, 1 injoignable ce soir : exteriores.gob.es Londres en 503, lue plus tôt dans la soirée).

### Corrigé selon la source
- **PT D7** : Portaria 1563/2007 LUE (Diário da República n.º 238 du 11.12.2007, https://files.diariodarepublica.pt/1s/2007/12/23800/0886608868.pdf). Art. 2.º n.º 2 : « a) Primeiro adulto 100 % ; b) Segundo ou mais adultos 50 % ; c) Crianças e jovens com idade inferior a 18 anos e filhos maiores a cargo 30 % » de la RMMG « líquida de quotizações para a segurança social ». Art. 5.º n.º 6 : « assegurados por período não inferior a 12 meses » (retraités ; revenus de biens mobiliers, immobiliers, propriété intellectuelle, placements). Le portail des visas (lu ce jour) renvoie toujours au « nº 2 of article 2 of Ordinance nº 1563/2007 ». → paramètres `pt.d7`, moteur `ptD7(revenu, adultes, enfants)`, outil à 3 champs, tableau par foyer, 2 tests ; la mention « could not read » est retirée. Limites dites sur la page : texte de 2007 tel que publié (version consolidée non lue), et nous comptons le salaire minimum entier (plus prudent que le « net de cotisations » du texte).
- **Accueil** : la FAQ citait la résidence temporaire du Mexique parmi les seuils « les plus bas » (3 874 € par mois : faux) → D7 puis O-A dès 50 ans ; la colonne « couple » du D7 passe de 920 à 1 380 €.
- **PT nomade** : « le portail ne donne pas de montant par personne » → le portail renvoie à la Portaria pour la famille ; le total n'est pas dit, c'est écrit.
- **ES non lucratif** : la scolarisation des enfants est une condition de RENOUVELLEMENT (art. 64.2 d), pas du visa. « IPREM prorogé faute de budget » n'a pu être confirmé sur une page officielle de 2026 → reformulé : « fixé par la loi de budget 2023, aucune loi postérieure trouvée ; à vérifier au consulat ».
- **IT résidence élective** : « les consulats ajoutent un montant pour le conjoint » (non lu) → retiré ; types de revenus admis repris de la page du consulat de Londres (« pensions, annuities, income from properties or investments funds » ; « Income deriving from subordinate work will not be taken into consideration »), source `itLondonErv` ajoutée.
- **MX** : « un écart de quelques pour cent entre consulats est courant » (non sourcé) → retiré ; permanent : « saldo mínimo promedio mensual » (solde moyen), temporaire : « balance mínimo » (libellés distingués) ; 278,80 calculé depuis les paramètres, présenté comme simple arithmétique (la fiche ne nomme aucune base).
- **MY** : enfants à charge « under the age of eighteen » ajouté.
- **Chiffres en dur** dans les outils et les pages (24 %, 47 %, 600 000 €, 4 × 920 €, 750 riyals, 65 000 MYR, 180 jours / 4 ans, AED, dates des pages u.ae) → tirés des paramètres.

### Confirmé mot pour mot (lu ce jour)
- ES : SMI 2026 « 40,70 euros/día o 1 221 euros/mes » (BOE-A-2026-3815) ; SMI 2027 « 42,87 euros/día o 1 286 euros/mes », en vigueur le 1.1.2027 (BOE-A-2026-24189) ; RD 1155/2024 art. 61.4 (1 an), 62 (400 % / 100 % IPREM), **63.5 « En el plazo de un mes desde la entrada en España, su titular deberá solicitar personalmente la correspondiente tarjeta de identidad de extranjero »**, 64 (2 mois avant, 3 mois après, 183 jours, 2 ans, silence positif à 3 mois, 64.9 carte dans le mois), 176 et 183 (5 ans ; 6 / 10 / 18 mois ; études à 50 %), 177.2 ; Ley 14/2013 art. 74 bis à quinquies (20 %, 3 ans d'expérience, 1 an d'activité, 3 mois de relation, visa 1 an, 60 jours, titre 3 ans, renouvellement 2 ans) : le visa de télétravail est en vigueur ; LIRPF art. 93 (5 périodes, 24 % jusqu'à 600 000 €, 47 % au-delà, visa de télétravail cité) ; IPREM 600 / 7 200 / 8 400 (Ley 31/2022 DA 90ª) ; FAQ UGE (200 % / 75 % / 25 %, taxe 73,26 €) ; ambassade à Canberra (2 762,66 € sur le SMI 2025 de 1 184 € ×14).
- PT : RMMG 920 € au 1.1.2026 (DL 139/2025) ; nomade « four monthly minimum guaranty remuneration », moyenne des 3 derniers mois ; frais 110 €, gratuit avant 6 ans ; visa de résidence « valid for two entries and for a period of four months », titre à demander à l'AIMA (https://vistos.mne.gov.pt/en/national-visas/general-information/type-of-visa, source ajoutée) ; EBF art. 58.º-A en vigueur (20 %, 10 ans consécutifs, 5 ans, reprise).
- IT : Londres, nomade « at least triple the prevailing minimum amount level (€8,500.00) », 6 mois, 120 jours ; Adelaide « almeno 31.000 EUR all'anno per richiedente », assurance 30 000 € (PDF créé le 18.8.2026).
- HR : 3 622,50 € ; 43 470 / 65 205 € ; +10 % ; 18 mois ; 6 mois ; tous les frais.
- MY : FAQ MDEC v11.0 (1.11.2026) : 36 000 / 60 000 USD, 3-12 mois + 3 renouvellements, 48 mois, RM 1 080 / 540, RM 90 / 360.
- TH : checklist DTV de Kuala Lumpur (500 000 THB ou 65 000 MYR, 3 mois, enfants de moins de 20 ans ; PDF du 1.8.2024) ; O-A Doha (50 ans, 65 000 / 800 000 THB, 3 000 000 THB, 1 an, 750 QAR, page du 12.4.2024) ; Privilege : 650 000 / 900 000 / 1 500 000 / 2 500 000 / 5 000 000 THB, Reserve « By invitation only ».
- MX : Washington, deux fiches (PDF du 24.7.2026) : 1 394 000 / 83 640 MXN ; 5 576 000 / 139 400 MXN, 62 ans ; 56 USD.
- AE : u.ae remote work (3 500 USD, 1 an, 7.8.2026) ; retraite (55 ans, 15 ans, 1 M + 1 M AED ou 180 000 AED, 240 000 depuis Dubaï, 5 ans, 28.7.2026).
- BCE : taux du 26.11.2026 (USD 1,0975 ; MXN 21,5893 ; MYR 4,5190 ; THB 37,386).

### Illisible → resté hors écran (dit sur la page)
- PT AIMA (renouvellements, résidence permanente, frais) : `aima.gov.pt` → « unable to verify the first certificate ».
- ES frais de la TIE (taxe 790-012) : sede.policia.gob.es ne liste aucun montant ; inclusion.gob.es et extranjeros.inclusion.gob.es → 403.
- IT : frais du visa national et majorations conjoint / enfant : absents des pages de Londres (visas, résidence élective, nomade) et de la fiche d'Adelaide.
- TH Privilege : prix famille et type de visa absents de la page d'accueil, de `/en/membership` et de `/en/membership/bronze`.

### Programmes ouverts aujourd'hui ?
Page officielle en ligne et présentée comme service courant, lue ce jour : ES télétravail (loi en vigueur + FAQ UGE), ES non lucratif (consulat de Londres, 6.7.2026), PT D7 et nomade (portail MNE), IT nomade (Londres), IT résidence élective (Londres, Adelaide 8.2026), HR, MY (FAQ du 1.11.2026), MX ×2 (fiches 2026), AE ×2 (été 2026), TH Privilege. Aucune source ne déclare un programme suspendu.
**Réserve Thaïlande** : DTV et O-A ne sont attestés que par des pages de 2024 toujours en ligne (thaievisa.go.th est illisible sans navigateur ; la page O de retraite de Kuala Lumpur, du 17.7.2026, donne ses montants en image) → les deux pages disent maintenant la date de la source et « check with your embassy ».

### Lecture du HTML (accueil + 24 pages) : défauts corrigés
- Choix décisifs réglés d'avance → boutons sans valeur (`choisir`) : source du revenu (Espagne, Portugal), type de titre (renouvellements), lieu de la demande (Croatie), tech ou non (Malaisie). Avertissements check-simulateurs : 12 → 8 ; les 8 restants sont des valeurs d'exemple neutres (année, mois ou durée, « Not sure: show both »), pas un statut.
- Libellés : « ECB » → « European Central Bank » ; « D7 or D8 » → « which visa » ; « 400% IPREM » → « of Spain's IPREM index » ; champs en dirhams dits en mots ; GDRFA et ICP expliqués ; « after tax » retiré de l'accueil et de la page retraite (le texte dit que les seuils sont bruts sauf Mexique) ; Croatie : « Money for 12 months, or that much income each month » → « Savings to show for 12 months » / « Or a monthly income of ».
- Aucun reste d'un autre site ; aucun lien vers goldenvisacosts.com ni vers le portefeuille ; ni Japon ni Israël ; liens sortants : sources officielles seulement.
- `scripts/titres-exceptions.txt` : justifiée (18 préfixes = 18 requêtes-cibles mesurées dans le CSV de préparation, une page chacune ; mécanisme prévu par check-seo, script identique au gabarit).

### Reste à relire par un humain
1. Version consolidée de la Portaria 1563/2007 (une modification postérieure de l'art. 2 nous échapperait) et pratique consulaire (RMMG entière ou nette de cotisations).
2. IPREM 2026 (existence d'une loi de budget postérieure à 2023) ; RMMG 2027 du Portugal (non publiée selon la construction, non revérifiée : le DRE ne se lit pas sans navigateur).
3. Thaïlande : exigences DTV et O-A sur une source de 2026.
4. AIMA, frais TIE, frais et famille du visa italien, prix famille de Privilege (voir « illisible »).
5. Phrases de procédure non chiffrées reprises de la préparation et non relues une à une ce soir (activités IFICI et organismes d'inscription, sécurité sociale du télétravailleur en Espagne).
6. Rendu en navigateur : jamais vu (téléphone, 1 024 px).

### Défauts de fabrique nouveaux
- `check-simulateurs.py` : l'avertissement « liste courte réglée d'avance » vise aussi les listes d'année ou de durée (valeur d'exemple légitime) et ignore un oui / non décisif réglé sur « Yes » (« Is your work in tech? » n'était pas signalé).
- Champ `choisir` : la valeur 0 sert de « vide », donc une liste oui / non codée 0 / 1 (`YESNO`) ne peut pas devenir un choix à boutons sans renuméroter ses options.
- `diariodarepublica.pt` : pages de détail vides sans JavaScript ; seul le PDF de `files.diariodarepublica.pt/1s/<année>/<mois>/<numéro>00/<pages>.pdf` se lit (le numéro du journal et les pages se trouvent par le sommaire du jour).

## Phase de test — tour 01 unique (2026-11-27, reprise après coupure)

**Validé** (`check-test-naif.py` : 0 défaut). Version testée : 66cd81d. Dossier : `reports/test-naif-2026-11-26-tour01/`.

| Testeur (opus) | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 cœur de cible, Espagne nomade, 3 pers., 3 500 € | 7 | 7 | 7 |
| 2 jeune impatient, accueil, 2 600 €, seul | 8 | 8 | 7 |
| 3 senior, Portugal D7, couple, 1 500 € | 7 | 6 | 7 |
| Moyenne | 7,3 | 7,0 | 7,0 |

Reprise : le passage 02 (nuit du 26/11) était bien sorti à 0 sur 41a22f7, mais ses captures montraient l'unité
« €/month » par-dessus le dernier chiffre tapé (marge `pr-14` fixe de la trame). Corrigé (66cd81d, NumberField et
MiniSimAutonome), passage 03 sorti à 1 (gestes `ad=1` et `ch=0` égaux aux valeurs par défaut → « écran inchangé »),
passage 04 sans ces deux gestes : sortie 0, 93 images, 0 erreur JS. Résultats des 3 cas conformes au PLAN-TEST.

Trois reproches principaux (non corrigés, consigne de l'éditeur : un seul tour) : (1) pages pays : seuil en gros,
verdict en petit ; (2) exemple pré-rempli qui affiche des « Yes » sous « Enter your own details » ; (3) conditions
hors revenu, seuil 2027 et seuil « 12 mois » de l'Espagne cachés dans les replis ; aussi foyer compté de deux façons.
Détail et décisions : `synthese.md`.

### Défauts de factory vus au test
- `_trame/_template/src/components/ui/NumberField.tsx` l. 36 : `pr-14` fixe, l'unité recouvre le nombre (contourné ici).
- `_trame/test-naif/captures.mjs` l. 133 : taper une valeur égale au défaut = anomalie « écran inchangé », sortie 1.
- Composant de résultat des mini-outils : le seuil est le gros chiffre, le verdict une ligne grise (les 3 testeurs).

## Portage des correctifs D, D3 et D4 de la factory, puis tour 02 (2026-11-27)

- **Fusion à trois voies** (base : `banc-D/_trame` au commit 6bc88c2 ; trame : `_trame` HEAD d85355f) : 30 fichiers de `_template`
  (lib, composants, tests 27, 27b, 27c, scripts de contrôle). Conflits : NumberField (version trame), MiniSimAutonome
  (marge d'unité de la trame, même formule que 66cd81d), PageLayout (celui du site gardé, il a déjà `hero`).
  `check:statique` complété (check-charte, check-reste-autre-site, relever-statique). Pas de `<Exemple>` : aucune page
  n'a de texte d'exemple chiffré sous l'outil.
- **Specs** (25 outils) : `reponse` en gros (« No, €163 short », « Yes, €120 to spare »), seuil en ligne secondaire ;
  une étape suivante par issue (consulat, UGE, MDEC, portail u.ae… tirées des sources déjà lues dans
  params-2026.json ; « compare » sinon) ; `memeEnsuite` sur es_dnv, es_nlv, my_dr (l'option ne change que le montant) ;
  `decisif` sur l'année (es_dnv), la période (es_nlv), « Away for work? » (es_lt), activité IFICI, « retired? » (MX) ;
  `dateExemple` sur les dates (TIE −10 j, renouvellement −300 j, longue durée −1 400 j) ; barèmes passés dans Details.
- **Reproches du tour 01 traités** : réponse en gros (1) ; exemple sans « Yes » (2, verdict tu de la trame) ; Espagne :
  verdict sur la ligne 12 mois, ligne 2027, conditions hors revenu sous le résultat (3) ; foyer compté d'une seule façon
  (« People moving, you included », clé `vbi-foyer`, D7 « Of whom children under 18 ») (4) ; accueil « 2 of the 6
  remote-work visas » + « 6 more visas are for pensions » ; lien « Not working? … (no work allowed) » ; chemin de
  fichier retiré de /en/method/.
- Contrôles : build, tsc 0, vitest 157/157, check:statique sortie 0 ; check-puis-captures sortie 0 (91 images, 0 erreur JS).
- **Tour 02** (`reports/test-naif-2026-11-27-tour02`, version 9e580da) : 7,33 / 8,00 / 7,00 (tour 01 : 7,33 / 7,00 / 7,00).
  Reproches restants : exemple pré-rempli sans réponse (« il manque un bouton », trame) ; Espagne : écart 2027 non chiffré,
  « Yes » de l'accueil sans réserve 2027 ; sigles (AIMA, IFICI, DTV…).
- **D6 non porté** (arrivé après les captures). Aucune correction après le tour (consigne).
