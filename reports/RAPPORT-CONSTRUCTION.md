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

## À relire (lu en extrait ou non lu — signalé sur les pages)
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
