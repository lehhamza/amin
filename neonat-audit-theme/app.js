        const { useState, useMemo, useRef, useEffect, Fragment } = React;

        const SECTIONS = {
            general: ['Structure', 'Équipement', 'Ressource Humaine'],
            biberonnerie: ['Structure', 'Équipement', 'Consommable', 'Ressource Humaine', 'Organisation']
        };

        const INITIAL_QUESTIONS = [
    { id: "Q1", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q1 Lait maternel exprimé (MEBM - Mother's Expressed Breast Milk) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 2 - OMBREL, Recueil de lait et entretien des tire-lait en néonatologie, Nov. 2013 ; Doc. 11 - BDA Guidelines (Expressed & Donor Breast Milk)" },
    { id: "Q2", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q2 Lait de donneuse pasteurisé (PDBM - Pasteurized Donor Breast Milk) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines (Expressed & Donor Breast Milk) ; Doc. 12 - Understanding Current Guidelines for Preparing Pediatric and Newborn Feedings (Steele, CHOC)" },
    { id: "Q3", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q3 Préparation pour nourrissons en poudre (PIF - Powdered Infant Formula) 1er âge - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 7 - CLIN Paris-Nord, Alimentation du nourrisson en collectivité pédiatrique, Juin 1999 ; Doc. 12 - Understanding Current Guidelines (Steele, CHOC)" },
    { id: "Q4", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q4 Préparation liquide prête à l'emploi (RTF - Ready-To-Feed) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 12 - Understanding Current Guidelines (Steele, CHOC) ; Doc. 11 - BDA Guidelines" },
    { id: "Q5", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q5 Eau en bouteille - eau minérale naturelle peu minéralisée - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 7 - CLIN Paris-Nord, Alimentation du nourrisson en collectivité pédiatrique, Juin 1999 ; Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4)" },
    { id: "Q6", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q6 Fortifiants pour lait maternel (BMF - Breast Milk Fortifier) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines" },
    { id: "Q7", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q7 Épaississants / farines - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines" },
    { id: "Q8", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q8 Solutions d'électrolytes - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines" },
    { id: "Q9", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q9 Probiotiques - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines" },
    { id: "Q10", tab: "biberonnerie", cat: "Consommable", group: "Matière Première", text: "Q10 Eau filtrée bactériologiquement pure ou eau du robinet bouillie (? 70 °C) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 7 - CLIN Paris-Nord, Juin 1999 ; Doc. 12 - Understanding Current Guidelines (Steele, CHOC)" },
    { id: "Q11", tab: "biberonnerie", cat: "Consommable", group: "Tenue du Personnel", text: "Q11 Gants non stériles à usage unique - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 26 (Hygiène en Néonatologie), p. 145 ; Doc. 7 - CLIN Paris-Nord, Juin 1999" },
    { id: "Q12", tab: "biberonnerie", cat: "Consommable", group: "Tenue du Personnel", text: "Q12 Masque de soins à usage unique - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21 (Hygiène dans les Biberonneries), p. 113-114 ; Directives Nationales - Fiche 26, p. 145" },
    { id: "Q13", tab: "biberonnerie", cat: "Consommable", group: "Tenue du Personnel", text: "Q13 Charlotte / coiffe à usage unique - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21 (Hygiène dans les Biberonneries), p. 113 ; Fiche 26, p. 145" },
    { id: "Q14", tab: "biberonnerie", cat: "Consommable", group: "Tenue du Personnel", text: "Q14 Surblouse / tablier à usage unique - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 26 (Tenue du personnel), p. 145 ; Doc. 7 - CLIN Paris-Nord, Juin 1999" },
    { id: "Q15", tab: "biberonnerie", cat: "Consommable", group: "Matériel de Préparation", text: "Q15 Biberons à usage unique ou autoclavables - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21 (Hygiène dans les Biberonneries), p. 113-114 ; Doc. 6 - NOSO-info vol. XV n°2, 2011 (Centralisation et optimisation de la biberonnerie)" },
    { id: "Q16", tab: "biberonnerie", cat: "Consommable", group: "Matériel de Préparation", text: "Q16 Tétines à usage unique - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 7 - CLIN Paris-Nord, Alimentation du nourrisson en collectivité pédiatrique, Juin 1999 ; Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4)" },
    { id: "Q17", tab: "biberonnerie", cat: "Consommable", group: "Matériel de Préparation", text: "Q17 Seringues stériles (préparation et alimentation) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines ; Doc. 12 - Understanding Current Guidelines (Steele, CHOC)" },
    { id: "Q18", tab: "biberonnerie", cat: "Consommable", group: "Matériel de Préparation", text: "Q18 Bouchons (bungs) stériles - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines" },
    { id: "Q19", tab: "biberonnerie", cat: "Consommable", group: "Matériel de Préparation", text: "Q19 Sacs en plastique propres pour le stockage - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 2 - OMBREL, Nov. 2013" },
    { id: "Q20", tab: "biberonnerie", cat: "Consommable", group: "Matériel de Préparation", text: "Q20 Coupelles de pesée en papier (paper weigh boats) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 12 - Understanding Current Guidelines (Steele, CHOC)" },
    { id: "Q21", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q21 Grattoirs en nylon adaptés au nettoyage du matériel - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21 (Hygiène dans les Biberonneries), p. 114 ; Doc. 6 - NOSO-info vol. XV n°2, 2011" },
    { id: "Q22", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q22 Savon liquide antiseptique avec distributeur mural - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 26 (Hygiène des mains), p. 145 ; Doc. 7 - CLIN Paris-Nord, Juin 1999" },
    { id: "Q23", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q23 Solution hydro-alcoolique (SHA) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 26 (Hygiène des mains), p. 145 ; Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4)" },
    { id: "Q24", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q24 Essuie-mains à usage unique - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 26, p. 145 ; Doc. 7 - CLIN Paris-Nord, Juin 1999" },
    { id: "Q25", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q25 Chiffonnettes à usage unique - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21 (Hygiène dans les Biberonneries), p. 114 ; Doc. 6 - NOSO-info vol. XV n°2, 2011" },
    { id: "Q26", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q26 Produit détergent-désinfectant homologué à contact alimentaire - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 6 - NOSO-info vol. XV n°2, 2011 (Plan HACCP biberonnerie) ; Doc. 7 - CLIN Paris-Nord, Juin 1999" },
    { id: "Q27", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q27 Produit vaisselle pour plonge manuelle - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21 (Hygiène dans les Biberonneries), p. 114" },
    { id: "Q28", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q28 Poubelles ou collecteurs de déchets avec couvercle et système d'ouverture non manuelle - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21 (Hygiène dans les Biberonneries), p. 113-114" },
    { id: "Q29", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q29 Eau de Javel à 12° pour les opérations de désinfection (1 litre pour 10 litres d'eau) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21 (Hygiène dans les Biberonneries), p. 114" },
    { id: "Q30", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q30 Lingettes désinfectantes imprégnées d'alcool pour le nettoyage des plans de travail - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 6 - NOSO-info vol. XV n°2, 2011 ; Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4)" },
    { id: "Q31", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q31 Gazes à usage unique pour l'entretien des sols - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Directives Nationales Hygiène ES - Fiche 21, p. 113-114 (entretien des sols)" },
    { id: "Q32", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q32 Papier absorbant pour le séchage du matériel - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 7 - CLIN Paris-Nord, Juin 1999 ; Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4)" },
    { id: "Q33", tab: "biberonnerie", cat: "Consommable", group: "Nettoyage et Hygiène", text: "Q33 Sacs poubelle pour déchets ménagers assimilés (DMA) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 6 - NOSO-info vol. XV n°2, 2011 ; Directives Nationales Hygiène ES - Fiche 21" },
    { id: "Q34", tab: "biberonnerie", cat: "Consommable", group: "Traçabilité", text: "Q34 Étiquettes autocollantes d'identification (nom, prénom, date de naissance, type de lait, date/heure de fabrication, date limite d'utilisation) - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines ; Doc. 6 - NOSO-info vol. XV n°2, 2011 (Traçage & identification biberons)" },
    { id: "Q35", tab: "biberonnerie", cat: "Consommable", group: "Traçabilité", text: "Q35 Registre ou fiche de traçabilité des préparations lactées - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "NOSO-info vol. XV n°2, 2011 (Traçage & identification biberons) ; Doc. 9 - Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 12 - Understanding Current Guidelines (Steele, CHOC)" },
    { id: "Q36", tab: "biberonnerie", cat: "Consommable", group: "Traçabilité", text: "Q36 Tubulures de nutrition entérale (giving sets) jetables - est-ce disponible en quantité suffisante et conforme aux exigences en vigueur ?", norme: "Best Practice Guideline EoE ODN (NEO-ODN-2024-4) ; Doc. 11 - BDA Guidelines ; Doc. 12 - Understanding Current Guidelines (Steele, CHOC)" },
    { id: "Q1", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "Les biberons sont-ils vidés, rincés et remplis d'eau immédiatement après chaque usage ?", norme: "Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q2", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "Le lavage est-il effectué dans de l'eau tiède avec détergent, à l'écouvillon, suivi d'un rinçage à l'eau chaude ?", norme: "Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q3", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "La désinfection chimique par trempage dans l'eau javellisée (1 L Javel 12° pour 10 L d'eau) est-elle appliquée pendant 30 minutes ?", norme: "Durée de trempage : 30 min - Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q4", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "La stérilisation à l'autoclave (121 °C, 20 min, 1 kg de pression) est-elle systématiquement réalisée pour les biberons, tétines et ustensiles ?", norme: "Paramètres obligatoires : 121 °C / 20 min / 1 kg.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q5", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "Le matériel non autoclavable est-il traité par trempage de 30 minutes dans l'eau javellisée, puis rincé et égoutté ?", norme: "Durée de trempage : 30 min - Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q6", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "Les biberons sont-ils fermés immédiatement avec leurs capsules désinfectées à la sortie de l'autoclave ?", norme: "Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q7", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "La désinfection quotidienne des paillasses, siphons et sols est-elle réalisée et tracée ?", norme: "Fréquence : quotidienne - Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q8", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "Un nettoyage approfondi hebdomadaire des murs, tiroirs et placards est-il planifié et effectivement réalisé ?", norme: "Fréquence : hebdomadaire - Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q9", tab: "biberonnerie", cat: "Organisation", group: "Nettoyage & Stérilisation", text: "Les équipements (réfrigérateurs, chauffe-biberons, stérilisateurs) font-ils l'objet d'une désinfection et d'une maintenance régulières enregistrées dans un carnet biomédical ?", norme: "Entretien régulier avec traçabilité obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q10", tab: "biberonnerie", cat: "Organisation", group: "Préparation", text: "La zone de préparation est-elle aseptique, isolée, à flux d'air contrôlé et organisée selon le principe de la marche en avant ?", norme: "Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q11", tab: "biberonnerie", cat: "Organisation", group: "Préparation", text: "Le personnel applique-t-il le lavage antiseptique des mains selon les 5 moments OMS et porte-t-il tenue, coiffe, masque, camisole et gants stériles ?", norme: "Respect des 5 moments OMS - Obligatoire.\n(Source : WHO - Hand Hygiene Guidelines, 2009 ; Protocole national MSPRH)" },
    { id: "Q12", tab: "biberonnerie", cat: "Organisation", group: "Préparation", text: "L'extérieur des boîtes de lait est-il désinfecté (eau + Javel) avant ouverture, et utilise-t-on exclusivement de l'eau stérile ou bouillie à une température ≥ 70 °C ?", norme: "Eau de reconstitution à ≥ 70 °C - Obligatoire.\n(Source : WHO PIF Care 2007, Sec. 5 ; Protocole national MSPRH)" },
    { id: "Q13", tab: "biberonnerie", cat: "Organisation", group: "Préparation", text: "Des ustensiles stériles sont-ils utilisés, les dosages sont-ils respectés et le lait est-il préparé immédiatement avant administration ?", norme: "Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q14", tab: "biberonnerie", cat: "Organisation", group: "Préparation", text: "Chaque biberon est-il obligatoirement étiqueté avec l'identité de l'enfant, la date et l'heure de préparation, le numéro de lot, la DLC et le nom du préparateur ?", norme: "5 éléments d'étiquetage obligatoires.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q15", tab: "biberonnerie", cat: "Organisation", group: "Stockage", text: "Les préparations lactées sont-elles conservées entre +2 °C et +4 °C dans un réfrigérateur propre et dédié ?", norme: "Température de conservation : +2 °C à +4 °C.\n(Source : WHO PIF Care 2007, Sec. 6 ; Protocole national MSPRH)" },
    { id: "Q16", tab: "biberonnerie", cat: "Organisation", group: "Stockage", text: "Les laits sains sont-ils strictement séparés des produits suspects ou mis en quarantaine dans le réfrigérateur ?", norme: "Séparation stricte - Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q17", tab: "biberonnerie", cat: "Organisation", group: "Stockage", text: "Les températures du réfrigérateur sont-elles contrôlées et enregistrées quotidiennement ?", norme: "Contrôle quotidien avec traçabilité obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q18", tab: "biberonnerie", cat: "Organisation", group: "Stockage", text: "La durée de conservation des biberons préparés est-elle limitée à 12 heures maximum après préparation ?", norme: "Durée maximale de conservation : ≤ 12 heures.\n(Source : WHO PIF Care 2007, Sec. 6 ; Protocole national MSPRH)" },
    { id: "Q19", tab: "biberonnerie", cat: "Organisation", group: "Transport & Distribution", text: "Le transport des biberons est-il effectué avec des chariots désinfectés et des conteneurs isothermes fermés ?", norme: "Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q20", tab: "biberonnerie", cat: "Organisation", group: "Transport & Distribution", text: "Le délai entre la préparation et la distribution des biberons est-il inférieur ou égal à 30 minutes ?", norme: "Délai maximal : ≤ 30 minutes.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q21", tab: "biberonnerie", cat: "Organisation", group: "Transport & Distribution", text: "L'identité du nouveau-né est-elle systématiquement vérifiée avant chaque administration de biberon ?", norme: "Vérification obligatoire à chaque biberon.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q22", tab: "biberonnerie", cat: "Organisation", group: "Contrôles & Gestion", text: "Des prélèvements microbiologiques réguliers sont-ils effectués sur les surfaces, le matériel, l'eau, l'air et les produits finis, selon une fréquence définie ?", norme: "Prélèvements réguliers à fréquence définie - Obligatoire.\n(Source : Protocole national de biberonnerie - MSPRH)" },
    { id: "Q23", tab: "biberonnerie", cat: "Organisation", group: "Contrôles & Gestion", text: "Les déchets DASRI sont-ils éliminés dans des contenants agréés, conformément au protocole de gestion des risques infectieux ?", norme: "Obligatoire.\n(Source : Décret 03-478 ; Loi 18-11, Art. 222)" },
    { id: "Q24", tab: "biberonnerie", cat: "Organisation", group: "Contrôles & Gestion", text: "Tout incident alimentaire ou cas d'infection nosocomiale est-il déclaré dans un délai maximal de 24 heures ?", norme: "Délai de déclaration : ≤ 24 heures.\n(Source : Loi 18-11, Art. 185 ; Protocole national MSPRH)" },
    { id: "Q25", tab: "biberonnerie", cat: "Organisation", group: "Contrôles & Gestion", text: "L'accès à la biberonnerie est-il strictement restreint au personnel autorisé, avec respect des mesures barrières pour les visiteurs ?", norme: "Obligatoire.\n(Source : Loi 18-11, Art. 88 ; Protocole national MSPRH)" },
    { id: "Q1", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 1 - Réception du lait - & des préparations", text: "Quelle est la catégorie professionnelle chargée de la réception du lait infantile, du lait maternel et des préparations lactées à l'entrée de la biberonnerie ?", norme: "AP / Aide-soignant.\n(Source : Décret 11-117, Art. 25-26) | Formula Room Technician.\n(Source : Hackensack NICU) | AP sous responsabilité IDE puéricultrice.\n(Source : AFSSA 2005)" },
    { id: "Q2", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 1 - Réception du lait - & des préparations", text: "Quel est l'effectif total du personnel affecté à la réception, et quel est le ratio personnel / nouveau-nés (jour, nuit, durée du shift) ?", norme: "Effectif non fixé légalement.\n(Source : Décret 11-117) | Effectif non fixé légalement (pratique variable).\n(Source : AWHONN 2022) | Effectif non fixé légalement.\n(Source : AFSSA 2005)" },
    { id: "Q3", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 2 - Stockage", text: "Quelle est la catégorie professionnelle responsable du stockage et de la gestion des stocks selon la méthode FIFO ?", norme: "AP / Aide-soignant.\n(Source : Décret 11-117, Art. 25-26) | Formula Room Technician - gestion FIFO.\n(Source : AWHONN 2022 ; AAP/ACOG 2022) | AP / IDE puéricultrice.\n(Source : AFSSA 2005, Section B3)" },
    { id: "Q4", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 2 - Stockage", text: "Quel est l'effectif total du personnel dédié au stockage, et quel est le ratio personnel / nouveau-nés (jour, nuit, durée du shift) ?", norme: "Effectif non fixé légalement.\n(Source : Décret 11-117) | 1 technicien par shift de 12 h (pratique, non légal).\n(Source : AWHONN 2022) | Effectif non fixé légalement.\n(Source : AFSSA 2005)" },
    { id: "Q5", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 3 - Nettoyage - & Stérilisation", text: "Quelle est la catégorie professionnelle chargée du nettoyage, de la stérilisation du matériel (biberons, tétines, ustensiles) et du bionettoyage des locaux de la biberonnerie ?", norme: "Aide-soignant / ASH.\n(Source : Décret 11-117, Art. 25) | Technicien + services techniques partagés.\n(Source : FDA ; Joint Commission) | AP / ASH - bionettoyage explicite.\n(Source : AFSSA 2005, Section B4)" },
    { id: "Q6", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 3 - Nettoyage - & Stérilisation", text: "Quel est l'effectif total du personnel affecté au nettoyage et à la stérilisation, et quel est le ratio personnel / nouveau-nés (jour, nuit, durée du shift) ?", norme: "Effectif non fixé légalement.\n(Source : Décret 11-117) | Effectif non fixé légalement.\n(Source : FDA ; Joint Commission) | Effectif non fixé légalement.\n(Source : AFSSA 2005)" },
    { id: "Q7", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 4 - Préparation - des biberons", text: "Quelle est la catégorie professionnelle chargée de la préparation des biberons (calcul des doses, reconstitution, mesure et mélange des préparations lactées) selon les prescriptions médicales ?", norme: "IDE puéricultrice (Art. 36) / AP (Art. 26).\n(Source : Décret 11-117) | Formula Room Technician sous supervision d'un diététicien.\n(Source : AWHONN 2022) | AP sous responsabilité IDE puéricultrice.\n(Source : AFSSA 2005 ; Arrêté 2006)" },
    { id: "Q8", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 4 - Préparation - des biberons", text: "Quel est l'effectif total du personnel affecté à la préparation des biberons, et quel est le ratio personnel / nouveau-nés (jour, nuit, durée du shift) ?", norme: "Effectif non fixé légalement (vide réglementaire).\n(Source : Décret 11-117) | 1 technicien par shift de 12 h (pratique, non légal).\n(Source : AWHONN 2022) | 1 IDE pour 6 nouveau-nés.\n(Source : Décret 98-900, Art. D712-96)" },
    { id: "Q9", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 5 - Traçabilité", text: "Quelle est la catégorie professionnelle responsable de la traçabilité des préparations (tenue du registre ou système informatisé : identité du nouveau-né, type de lait, volume, date/heure, nom du préparateur) ?", norme: "IDE / AP.\n(Source : Loi 18-11, Art. 176 ; Manuel DGSS 2023) | Formula Room Technician - traçabilité numérique par code-barres.\n(Source : Pediatrics 2017) | AP / IDE - registre papier obligatoire.\n(Source : AFSSA 2005, Section C)" },
    { id: "Q10", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 5 - Traçabilité", text: "Quel est l'effectif total du personnel dédié à la traçabilité, et quel est le ratio personnel / nouveau-nés (jour, nuit, durée du shift) ?", norme: "Effectif non fixé légalement.\n(Source : Loi 18-11 ; Manuel DGSS 2023) | Effectif non fixé légalement.\n(Source : Pediatrics 2017) | Effectif non fixé légalement.\n(Source : AFSSA 2005)" },
    { id: "Q11", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 6 - Transport - & Distribution", text: "Quelle est la catégorie professionnelle chargée du transport et de la distribution des biberons préparés aux nouveau-nés dans le service de néonatologie ?", norme: "AP / Aide-soignant.\n(Source : Manuel DGSS 2023 ; Loi 18-11, Art. 158) | Formula Room Technician - distribution toutes les 12 h.\n(Source : Orlando Health) | AP / IDE puéricultrice selon le planning du service.\n(Source : AFSSA 2005)" },
    { id: "Q12", tab: "biberonnerie", cat: "Ressource Humaine", group: "Tâche 6 - Transport - & Distribution", text: "Quel est l'effectif total du personnel affecté au transport et à la distribution, et quel est le ratio personnel / nouveau-nés (jour, nuit, durée du shift) ?", norme: "Effectif non fixé légalement.\n(Source : Manuel DGSS 2023 ; Loi 18-11) | Effectif non fixé légalement.\n(Source : Orlando Health) | Effectif non fixé légalement.\n(Source : AFSSA 2005)" },
    { id: "Q1", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Un local dédié et exclusif est-il réservé à la préparation des biberons ?", norme: "Local exclusif, clairement identifié, réservé à la préparation des biberons.\n(Source : WHO PIF Care 2007, Sec. 3 § 3.1)" },
    { id: "Q2", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Le local est-il organisé en deux zones séparées (zone propre et zone souillée) avec des accès indépendants et des surfaces suffisantes ?", norme: "2 zones séparées avec accès indépendant : Zone propre ≥ 10 - 14 m² | Zone souillée ≥ 7 - 9 m².\n(Source : NHS HBN 09-03, Ch. 11, SoA, 2013)" },
    { id: "Q3", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "La surface nette du local est-elle conforme aux exigences minimales réglementaires ?", norme: "Surface nette ≥ 10 m².\n(Source : iHFG form-i RDS, Net Room Area Briefed, 2023)" },
    { id: "Q4", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "La largeur nette de la porte d'accès est-elle suffisante pour permettre la circulation du matériel ?", norme: "Largeur nette d'ouverture ≥ 920 mm.\n(Source : iHFG form-i RDS, Door ID 9007, 2023)" },
    { id: "Q5", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "La hauteur de plafond est-elle conforme aux exigences minimales ?", norme: "Hauteur de plafond ≥ 2 700 mm.\n(Source : iHFG form-i Reflected Ceiling Plan, 2022)" },
    { id: "Q6", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Les matériaux utilisés pour les murs, sols et plafonds sont-ils lisses, imperméables, résistants aux détergents et dotés d'angles arrondis ?", norme: "Surfaces lisses, imperméables, résistantes aux détergents, avec angles arrondis.\n(Source : CXC 1-1969 Rev.5-2020, Sec. 9.2)" },
    { id: "Q7", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Les plans de travail sont-ils en inox, sans joints, résistants aux produits désinfectants et faciles à nettoyer ?", norme: "Plans de travail en inox, sans joints, résistants aux désinfectants et faciles à nettoyer.\n(Source : CXC 1-1969 Rev.5-2020, Sec. 9.3)" },
    { id: "Q8", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Les portes et fenêtres sont-elles fabriquées en matériaux non absorbants, lavables et résistants aux produits désinfectants ?", norme: "Matériaux non absorbants, lavables et résistants aux produits désinfectants.\n(Source : CXC 1-1969 Rev.5-2020, Sec. 9.2 ; NHS HBN 09-03)" },
    { id: "Q9", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Les jonctions mur/sol et mur/plan de travail sont-elles dotées de congés arrondis d'au moins 25 mm pour faciliter le nettoyage ?", norme: "Congé arrondi ≥ 25 mm aux jonctions mur/sol et mur/plan de travail.\n(Source : CXC 1-1969 Rev.5-2020, Sec. 9.2 ; AFSSA 2005)" },
    { id: "Q10", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Le système de ventilation permet-il de maintenir une humidité relative comprise entre 35 % et 60 % en contrôlant la condensation ?", norme: "Humidité relative maintenue entre 35 % et 60 % ; système de ventilation contrôlant la condensation.\n(Source : NHS HTM 03-01, Part A, Table 1, 2021)" },
    { id: "Q11", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "La température ambiante du local est-elle maintenue entre 18 °C et 24 °C ?", norme: "Température ambiante maintenue entre 18 °C et 24 °C.\n(Source : ASHRAE Standard 170, Table 7.1, 2013)" },
    { id: "Q12", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "L'éclairement au niveau du plan de travail dans la zone de préparation est-il d'au moins 500 lux ?", norme: "Éclairement ≥ 500 lux au plan de travail.\n(Source : EN 12464-1, Éd. 2021)" },
    { id: "Q13", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Des dispositifs de protection contre les insectes et les rongeurs (grilles, joints de portes) sont-ils installés et maintenus en bon état ?", norme: "Dispositifs de protection contre insectes et rongeurs en bon état (grilles, joints de portes).\n(Source : CXC 1-1969 Rev.5-2020, Sec. 11)" },
    { id: "Q14", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "L'accès à la biberonnerie est-il strictement réservé au personnel soignant autorisé, avec un sas de protection et un principe de marche en avant ?", norme: "Accès réservé au personnel soignant autorisé.\n(Source : Loi 18-11, Art. 88) | Sas de protection obligatoire, principe de marche en avant.\n(Source : WHO PIF Care 2007, Sec. 3 § 3.1)" },
    { id: "Q15", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Un dispositif de verrouillage ou de badge est-il installé pour limiter l'accès au seul personnel habilité ?", norme: "Accès limité au seul personnel habilité.\n(Source : Loi 18-11, Art. 88) | Dispositif de verrouillage ou badge pour restreindre l'accès au seul personnel habilité.\n(Source : NHS HBN 09-03, Ch. 11)" },
    { id: "Q16", tab: "biberonnerie", cat: "Structure", group: "Structure", text: "Une signalétique claire est-elle affichée à l'entrée de la biberonnerie (accès interdit, tenue obligatoire, hygiène des mains) ?", norme: "Signalétique obligatoire à l'entrée.\n(Source : DGSS 2023) | Signalétique claire à l'entrée (accès interdit, tenue obligatoire, hygiène des mains).\n(Source : WHO PIF Care 2007, § 3.1)" },
    { id: "Q17", tab: "biberonnerie", cat: "Structure", group: "Structure - Gestion des déchets", text: "Un espace dédié au stockage des DASRI, distinct, hermétique et éloigné de la zone lait, est-il prévu et utilisé ?", norme: "Espace DASRI distinct, hermétique et éloigné de la zone lait.\n(Source : Décret 03-478 ; Loi 18-11, Art. 222)" },
    { id: "Q18", tab: "biberonnerie", cat: "Structure", group: "Structure - Gestion des déchets", text: "Les poubelles sont-elles couvertes, à commande pédale, et vidées quotidiennement (ou dès qu'elles atteignent les deux tiers de leur capacité) ?", norme: "Poubelles couvertes à pédale.\n(Source : Loi 18-11, Art. 222) | Poubelles couvertes, à pédale, vidées quotidiennement ou dès les 2/3 de remplissage.\n(Source : CXC 1-1969 Rev.5-2020, Sec. 10 ; NHS HTM 07-01)" },
    { id: "Q19", tab: "biberonnerie", cat: "Structure", group: "Structure - Gestion des déchets", text: "Le tri sélectif DAOM/DASRI est-il effectivement pratiqué avec des contenants correctement étiquetés ?", norme: "Tri sélectif DAOM/DASRI pratiqué, contenants étiquetés.\n(Source : Décret 03-478 ; Loi 18-11, Art. 222) | Tri sélectif DAOM/DASRI effectivement réalisé, contenants correctement étiquetés.\n(Source : Arrêté du 07/09/1999, France)" },
    { id: "Q20", tab: "biberonnerie", cat: "Structure", group: "Structure - Gestion des déchets", text: "Un registre de traçabilité des déchets est-il tenu à jour (enlèvement, prestataire, fréquence) ?", norme: "Registre de traçabilité tenu à jour (enlèvement, prestataire, fréquence).\n(Source : Décret 03-478 ; Manuel DGSS/MSPRH 2023)" },
    { id: "Q1", tab: "biberonnerie", cat: "Équipement", group: "Bacs de Lavage", text: "Q1.1 Combien de bacs de lavage distincts sont disponibles ?", norme: "\"Le secteur de nettoyage et de désinfection doit comporter trois bacs distincts...\"\n(Fiche 21, Section 1.2.1)\nMin 3 bacs distincts recommandés\n(DGSS 2023) | - " },
    { id: "Q2", tab: "biberonnerie", cat: "Équipement", group: "Bacs de Lavage", text: "Q1.2 Les bacs sont-ils résistants, lavables et détartrables ?", norme: "\"Les bacs doivent être en matériau résistant, facilement lavable et détartrable.\"\n(Fiche 21, Section 1.3) | - " },
    { id: "Q3", tab: "biberonnerie", cat: "Équipement", group: "Bacs de Lavage", text: "Q1.3 Des paniers métalliques grillagés sont-ils disponibles ?", norme: "\"Utiliser des paniers métalliques grillagés permettant le maintien vertical des biberons.\"\n(Fiche 21, Section 1.2.1) | - " },
    { id: "Q4", tab: "biberonnerie", cat: "Équipement", group: "Bacs de Lavage", text: "Q1.4 Combien d'écouvillons propres et désinfectés sont disponibles ?", norme: "\"Des écouvillons propres doivent être utilisés pour le nettoyage mécanique...\"\n(Fiche 21, Section 1.2.1) | \"Des écouvillons propres doivent être utilisés... et doivent être eux-mêmes désinfectés régulièrement.\"\n(OMS, Directives 2012)" },
    { id: "Q5", tab: "biberonnerie", cat: "Équipement", group: "Bacs de Lavage", text: "Q1.5 Un lave-vaisselle commercial est-il disponible ?", norme: " - | \"In a SFU, a commercial dishwasher is recommended.\"\n(UK BDA, Section 3.1.2, p. 9)" },
    { id: "Q6", tab: "biberonnerie", cat: "Équipement", group: "Bacs de Lavage", text: "Q1.6 Le lave-vaisselle atteint-il les températures requises (66-74 °C lavage / 82-91 °C rinçage) ?", norme: " - | \"This should reach a temperature of 66-74°C and a rinse temperature of 82-91°C.\"\n(UK BDA, Section 3.1.2, p. 9)" },
    { id: "Q7", tab: "biberonnerie", cat: "Équipement", group: "Autoclave / Stérilisation", text: "Q2.1 Combien d'autoclaves sont disponibles ?", norme: "1 unité minimum\n(Fiche 21, Section 1.2.2)\n? 1 autoclave fonctionnel par biberonnerie\n(DGSS 2023)" },
    { id: "Q8", tab: "biberonnerie", cat: "Équipement", group: "Autoclave / Stérilisation", text: "Q2.2 L'autoclave atteint-il les paramètres requis (121 °C, 20 min, 1 kg de pression) ?", norme: "\"La stérilisation doit être effectuée à l'autoclave à une température de 121°C pendant 20 minutes sous une pression de 1 kg.\"\n(Fiche 21, Section 1.2.2) | 121 °C / 15-20 min (gravité) ou 134 °C / 4 min (flash)\n(AWHONN 2022)" },
    { id: "Q9", tab: "biberonnerie", cat: "Équipement", group: "Autoclave / Stérilisation", text: "Q2.3 Le matériel (biberons, capsules) est-il autoclavable et résistant aux chocs thermiques ?", norme: "\"Le matériel (biberons, capsules) doit être en matériau autoclavable et résistant aux chocs thermiques.\"\n(Fiche 21, Section 3) | - " },
    { id: "Q10", tab: "biberonnerie", cat: "Équipement", group: "Autoclave / Stérilisation", text: "Q2.4 Les ustensiles (cuillères, louches, fouets) sont-ils métalliques et stérilisés après chaque usage ?", norme: "\"Les ustensiles utilisés... doivent être en métal et soigneusement nettoyés et stérilisés après chaque usage.\"\n(Fiche 21, Section 1.2.2) | - " },
    { id: "Q11", tab: "biberonnerie", cat: "Équipement", group: "Matériel de Préparation", text: "Q3.1 Une balance de précision est-elle disponible pour le pesage des poudres ?", norme: " - | 1 unité. \"Equipment and utensils... must be easily decontaminated...\"\n(UK BDA, Section 3.1.3, p. 9)\nIndispensable pour le pesage des poudres...\n(France SF2H, Section Matériel)" },
    { id: "Q12", tab: "biberonnerie", cat: "Équipement", group: "Matériel de Préparation", text: "Q3.2 La balance est-elle étalonnée et certifiée (précision ? 0,1 g) ?", norme: " - | Balance ± 0,1 g certifiée NIST\n(ASHP 2014)\nOui\n(France SF2H, Section Matériel)" },
    { id: "Q13", tab: "biberonnerie", cat: "Équipement", group: "Matériel de Préparation", text: "Q3.3 Un ordinateur / imprimante dédié(e) est-il/elle disponible pour générer les étiquettes ?", norme: " - | 1 unité (recommandé). \"For label generation to ensure each feed is clearly labeled...\"\n(USA Academy of Nutrition and Dietetics)" },
    { id: "Q14", tab: "biberonnerie", cat: "Équipement", group: "Matériel de Préparation", text: "Q3.4 Une hotte à flux laminaire est-elle disponible ?", norme: "Hotte recommandée dans unités > 20 NN\n(DGSS 2023) | 1 unité (pour zones à haut volume/risque).\n(USA Academy of Nutrition and Dietetics)" },
    { id: "Q15", tab: "biberonnerie", cat: "Équipement", group: "Matériel de Préparation", text: "Q3.5 La hotte fournit-elle un environnement ISO Classe 5 (? 3 520 particules/m³ ? 0,5 µm) ?", norme: " - | Fournit un environnement ISO Classe 5.\n(USA Academy of Nutrition and Dietetics)" },
    { id: "Q16", tab: "biberonnerie", cat: "Équipement", group: "Matériel de Préparation", text: "Q3.6 Combien de cuvettes de préparation sont disponibles ?", norme: "\"Deux cuvettes doivent être disponibles pour la préparation.\"\n(Fiche 21, Section 3) | - " },
    { id: "Q17", tab: "biberonnerie", cat: "Équipement", group: "Zone de Préparation", text: "Q4.1 Le plan de travail est-il propre, lisse et non poreux ?", norme: "\"Le plan de travail doit être propre, lisse et non poreux.\"\n(Fiche 21, Section 2) | - " },
    { id: "Q18", tab: "biberonnerie", cat: "Équipement", group: "Zone de Préparation", text: "Q4.2 Combien de lave-mains à commande non manuelle sont disponibles ?", norme: "1 lave-mains non manuel par zone de préparation\n(DGSS 2023) | 1 unité minimum. \"...a hand wash sink with hand free taps...\"\n(UK BDA, Section 2.1.3, p. 8)" },
    { id: "Q19", tab: "biberonnerie", cat: "Équipement", group: "Zone de Préparation", text: "Q4.3 Un poste de conditionnement dédié est-il disponible ?", norme: " - | 1 zone dédiée. \"Poste de Conditionnement: Zone propre dédiée avec des surfaces lisses...\"\n(France SF2H, Zone de préparation)" },
    { id: "Q20", tab: "biberonnerie", cat: "Équipement", group: "Zone de Préparation", text: "Q4.4 Le poste de conditionnement présente-t-il des surfaces lisses, lavables et résistantes aux désinfectants ?", norme: "\"Surfaces lisses et lavables\"\n(Décret 11-117, Art. 25 ; Loi 18-11) | \"Surfaces non poreuses et lavables\"\n(FDA Food Code 2022, §4-101)" },
    { id: "Q21", tab: "biberonnerie", cat: "Équipement", group: "Stockage et Conservation", text: "Q5.1 Combien de réfrigérateurs dédiés sont disponibles ?", norme: "1 réfrigérateur dédié minimum par biberonnerie\n(DGSS 2023)\n\"Les biberons préparés doivent être conservés dans un réfrigérateur dédié...\"\n(Fiche 21, Section 2) | - " },
    { id: "Q22", tab: "biberonnerie", cat: "Équipement", group: "Stockage et Conservation", text: "Q5.2 Les réfrigérateurs maintiennent-ils une température constante de +4°C ?", norme: "\"Maintenu à une température constante de +4°C.\"\n(Fiche 21, Section 2) | \"Un thermomètre précis (précision de +/- 1°C) doit être utilisé pour surveiller la température...\"\n(OMS, Directives 2012)" },
    { id: "Q23", tab: "biberonnerie", cat: "Équipement", group: "Stockage et Conservation", text: "Q5.3 Un thermomètre de précision (± 1°C) est-il disponible par réfrigérateur ?", norme: "\"Un thermomètre précis (précision de +/- 1°C) doit être utilisé...\"\n(Fiche 21, Section 2) | \"Thermomètre encapsuleur obligatoire (FDA Food Code 2022)\"\n(OMS, Directives 2012)" },
    { id: "Q24", tab: "biberonnerie", cat: "Équipement", group: "Stockage et Conservation", text: "Q5.4 Un refroidisseur rapide (blast-chiller) est-il disponible ?", norme: "\"Refroidissement rapide des préparations à 2-4°C recommandé pour grandes unités.\"\n(DGSS 2023) | \"The most efficient way of cooling feeds is by the use of a blast-chiller; this is advised in larger units.\"\n(UK BDA, Section 3.1.1, p. 9)" },
    { id: "Q25", tab: "biberonnerie", cat: "Équipement", group: "Stockage et Conservation", text: "Q5.5 L'équipement de transport maintient-il les préparations à 4°C ?", norme: "\"L'équipement de transport maintient-il les préparations à 4°C ?\"\n(DGSS 2023) | - " },
    { id: "Q26", tab: "biberonnerie", cat: "Équipement", group: "Stockage et Conservation", text: "Q5.6 Un système de traçabilité (codes-barres ou registres informatisés) est-il en place ?", norme: "\"Système de traçabilité obligatoire pour chaque biberon préparé.\"\n(DGSS 2023) | \"Dedicated Computer/Printer: For label generation to ensure each feed is clearly labeled with patient identifiers, expiration date/time, and preparer's initials.\"\n(USA Academy of Nutrition and Dietetics, Standard practice)" },
    { id: "Q27", tab: "biberonnerie", cat: "Équipement", group: "Hygiène et Environnement", text: "Q6.1 Les poubelles sont-elles couvertes, à pédale et vidées quotidiennement ?", norme: " - | \"All waste bins must be covered, foot operated and emptied daily.\"\n(UK BDA, Section 2.1.3, p. 8)" },
    { id: "Q28", tab: "biberonnerie", cat: "Équipement", group: "Hygiène et Environnement", text: "Q6.2 Un système de ventilation avec filtration HEPA est-il disponible ?", norme: "\"Ventilation naturelle ou mécanique\"\n(Décret 11-117, Art. 25,DGSS 2023) | \"Air Filtration (HEPA): Recommended for the preparation environment...\"\n(USA Academy of Nutrition and Dietetics)" },
    { id: "Q29", tab: "biberonnerie", cat: "Équipement", group: "Hygiène et Environnement", text: "Q6.3 Un système de chauffage d'eau permettant d'atteindre > 70 °C est-il disponible ?", norme: "Eau chaude ? 70 °C recommandée\n(MSPRH/DGSS 2023) | \"Pour reconstituer les préparations en poudre... il convient d'utiliser de l'eau dont la température n'est pas inférieure à 70°C...\"\n(OMS, Directives 2012)" },
    { id: "Q1", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.1 Le service dispose-t-il d'un chef de service néonatologiste qualifié, assurant une disponibilité H24 ?", norme: "Décret exécutif n°05-438 | OMS 2020" },
    { id: "Q2", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.2 Un pédiatre néonatologiste est-il physiquement présent H24/7 en réanimation et en soins intensifs ?", norme: " - | OMS 2020" },
    { id: "Q3", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.3 Un pédiatre est-il disponible H24 pour assurer les soins intensifs néonataux ?", norme: "Décret n°05-438 | OMS" },
    { id: "Q4", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.4 L'accès aux médecins spécialistes est-il assuré H24 pour toutes les unités ?", norme: " - | OMS - Soins spécialisés" },
    { id: "Q5", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.5 Les résidents sont-ils supervisés et formés à la réanimation néonatale (NRP) ?", norme: " - | OMS - Réanimation néonatale" },
    { id: "Q6", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.6 Une présence médicale permanente 24h/24 est-elle garantie dans toutes les unités ?", norme: "Décret exécutif n°05-438 | - " },
    { id: "Q7", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.7 Les médecins exerçant dans le service sont-ils qualifiés en néonatalogie ?", norme: "Loi n°18-11 | OMS" },
    { id: "Q8", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.8 Le personnel médical est-il formé à la réanimation néonatale ?", norme: " - | OMS" },
    { id: "Q9", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.9 Une supervision médicale continue est-elle assurée en réanimation et soins intensifs ?", norme: " - | OMS" },
    { id: "Q10", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.10 Le ratio médecin/nouveau-né est-il de 1 pour 4 à 6 nouveau-nés critiques en réanimation ?", norme: " - | Standards NICU + OMS" },
    { id: "Q11", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.11 Le ratio médecin/nouveau-né est-il de 1 pour 8 à 12 nouveau-nés intermédiaires en soins intensifs ?", norme: " - | Standards NICU + OMS" },
    { id: "Q12", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.12 Le service comprend-il un professeur chef de service en néonatalogie ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q13", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.13 Le service comprend-il cinq maîtres assistants ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q14", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.14 Le service comprend-il cinq praticiens hospitaliers ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q15", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.15 Le service comprend-il deux praticiens du service civil ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q16", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.16 Le service dispose-t-il de 11 résidents de première année affectés par le comité pédagogique ?", norme: "OMS | - " },
    { id: "Q17", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Médicales", text: "Q1.17 Un médecin généraliste est-il disponible pour les consultations de soins généraux ?", norme: "Organisation hospitalière | - " },
    { id: "Q18", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.1 Le personnel infirmier est-il affecté exclusivement au service de néonatalogie ?", norme: " - | OMS" },
    { id: "Q19", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.2 Un cadre infirmier dédié est-il désigné pour l'unité de néonatalogie ?", norme: "Décret exécutif n°05-438 | - " },
    { id: "Q20", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.3 La présence infirmière est-elle permanente dans toutes les unités ?", norme: " - | OMS" },
    { id: "Q21", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.4 Les infirmiers sont-ils qualifiés en soins néonataux spécialisés ?", norme: "Loi n°18-11 | OMS" },
    { id: "Q22", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.5 Une formation continue en néonatalogie est-elle organisée pour le personnel infirmier ?", norme: "Loi n°18-11 | OMS" },
    { id: "Q23", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.6 La surveillance continue des nouveau-nés à risque est-elle assurée en réanimation et soins intensifs ?", norme: " - | OMS" },
    { id: "Q24", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.7 Le ratio infirmier/nouveau-né est-il de 1 pour 1 en réanimation ?", norme: " - | OMS" },
    { id: "Q25", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.8 Le ratio infirmier/nouveau-né est-il de 1 pour 2 en soins intermédiaires ?", norme: " - | OMS" },
    { id: "Q26", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.9 Le ratio infirmier/nouveau-né est-il de 1 pour 4 en soins standards ?", norme: " - | OMS" },
    { id: "Q27", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.10 En réanimation, le ratio est-il d'un(e) infirmier(e) diplômé(e) d'État expérimenté(e) pour 3 nouveau-nés hospitalisés ?", norme: "Décret exécutif n°05-438 | - " },
    { id: "Q28", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.11 En soins intensifs, le ratio est-il d'un(e) infirmier(e) diplômé(e) d'État expérimenté(e) pour 3 nouveau-nés hospitalisés ?", norme: "Décret exécutif n°05-438 | - " },
    { id: "Q29", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.12 En soins généraux, le ratio est-il d'un(e) infirmier(e) diplômé(e) d'État expérimenté(e) pour 8 nouveau-nés hospitalisés ?", norme: "Décret exécutif n°05-438 | - " },
    { id: "Q30", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.13 Le service comprend-il trente-deux puéricultrices de santé publique ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q31", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.14 Le service comprend-il trois infirmiers de santé publique ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q32", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.15 Le service comprend-il neuf aides-soignantes ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q33", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.16 Le service dispose-t-il de deux radiologues ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q34", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.17 Une kinésithérapeute est-elle affectée à l'unité de réanimation ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q35", tab: "general", cat: "Ressource Humaine", group: "Ressources Humaines Infirmières", text: "Q2.18 Une psychologue est-elle disponible pour accompagner les familles dans toutes les unités ?", norme: "Néonatalogie - CHU Mustapha | - " },
    { id: "Q36", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.1 Le personnel ASH bénéficie-t-il d'une formation spécifique au nettoyage des surfaces à haut risque ?", norme: "Guide d'hygiène hospitalière Algérie 2015 | - " },
    { id: "Q37", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.2 Les protocoles de bionettoyage sont-ils appliqués de façon régulière et rigoureuse ?", norme: "Guide IAS Algérie | - " },
    { id: "Q38", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.3 La désinfection des surfaces fréquemment touchées est-elle réalisée selon les protocoles en vigueur ?", norme: "Guide d'hygiène hospitalière | - " },
    { id: "Q39", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.4 L'hygiène antiseptique des mains est-elle appliquée après tout contact à risque ?", norme: "Guide IAS Algérie | OMS" },
    { id: "Q40", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.5 Les recommandations OMS sur l'hygiène des mains sont-elles respectées par l'ensemble du personnel ?", norme: " - | OMS" },
    { id: "Q41", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.6 Le personnel ASH dispose-t-il d'une tenue professionnelle dédiée au service ?", norme: "Guide d'hygiène hospitalière | - " },
    { id: "Q42", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.7 Les vêtements et chaussures de ville sont-ils strictement interdits dans les zones de soins ?", norme: "Guide IAS | - " },
    { id: "Q43", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.8 Les règles d'hygiène personnelle sont-elles respectées en tout temps par le personnel ASH ?", norme: "Guide d'hygiène hospitalière Algérie | - " },
    { id: "Q44", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.9 La tenue professionnelle est-elle retirée systématiquement pendant les pauses hors du service ?", norme: "Guide IAS | - " },
    { id: "Q45", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.10 Le personnel ASH est-il affecté exclusivement au service de néonatalogie ?", norme: "Organisation hospitalière | - " },
    { id: "Q46", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.11 Le ratio ASH/lits est-il de 1 pour 8 à 10 lits en soins intensifs ?", norme: " - | Standards hospitaliers" },
    { id: "Q47", tab: "general", cat: "Ressource Humaine", group: "Personnel ASH, Hygiène et Bionettoyage", text: "Q3.12 Le ratio ASH/lits est-il de 1 pour 15 à 20 lits en soins standards ?", norme: " - | Standards hospitaliers" },
    { id: "Q48", tab: "general", cat: "Ressource Humaine", group: "Alimentation et Biberonnage", text: "Q4.1 L'alimentation des nouveau-nés est-elle assurée par du personnel qualifié dans toutes les unités ?", norme: "Organisation hospitalière | - " },
    { id: "Q49", tab: "general", cat: "Ressource Humaine", group: "Alimentation et Biberonnage", text: "Q4.2 Le personnel chargé du biberonnage a-t-il reçu une formation adaptée à cette activité ?", norme: "Organisation hospitalière | - " },
    { id: "Q50", tab: "general", cat: "Ressource Humaine", group: "Alimentation et Biberonnage", text: "Q4.3 Les règles d'hygiène sont-elles strictement respectées lors de la préparation des biberons ?", norme: "Guide IAS Algérie | OMS" },
    { id: "Q51", tab: "general", cat: "Ressource Humaine", group: "Sécurité et Protection du Patient", text: "Q5.1 Un dispositif de sécurité sanitaire est-il en place dans toutes les unités du service ?", norme: "Organisation hospitalière | - " },
    { id: "Q52", tab: "general", cat: "Ressource Humaine", group: "Sécurité et Protection du Patient", text: "Q5.2 Le contrôle des accès au service est-il assuré par des agents de sécurité ?", norme: "Règlement intérieur hospitalier | - " },
    { id: "Q53", tab: "general", cat: "Ressource Humaine", group: "Sécurité et Protection du Patient", text: "Q5.3 L'accès à l'unité de néonatalogie est-il réglementé et limité aux personnes autorisées ?", norme: "Organisation hospitalière | OMS" },
    { id: "Q54", tab: "general", cat: "Ressource Humaine", group: "Formation et Prévention des Infections", text: "Q6.1 Une formation annuelle sur l'hygiène des mains et la prévention des infections (IPC) est-elle dispensée à tout le personnel ?", norme: "Guide IAS Algérie | OMS" },
    { id: "Q55", tab: "general", cat: "Ressource Humaine", group: "Formation et Prévention des Infections", text: "Q6.2 Tout personnel présentant une infection est-il systématiquement écarté du contact avec les nouveau-nés ?", norme: "Guide IAS | - " },
    { id: "Q56", tab: "general", cat: "Ressource Humaine", group: "Formation et Prévention des Infections", text: "Q6.3 Une formation régulière en hygiène hospitalière est-elle organisée pour l'ensemble du personnel soignant ?", norme: "Guide d'hygiène hospitalière | - " },
    { id: "Q57", tab: "general", cat: "Ressource Humaine", group: "Formation et Prévention des Infections", text: "Q6.4 Les protocoles de prévention des infections associées aux soins (IAS) sont-ils appliqués dans toutes les unités ?", norme: "Guide IAS Algérie | - " },
    { id: "Q58", tab: "general", cat: "Ressource Humaine", group: "Formation et Prévention des Infections", text: "Q6.5 Les précautions standard sont-elles appliquées de manière systématique par l'ensemble du personnel ?", norme: "Guide IAS Algérie | OMS" },
    { id: "Q59", tab: "general", cat: "Ressource Humaine", group: "Formation et Prévention des Infections", text: "Q6.6 La désinfection du matériel médical est-elle réalisée correctement et de façon régulière ?", norme: "Guide d'hygiène hospitalière | - " },
    { id: "Q60", tab: "general", cat: "Ressource Humaine", group: "Formation et Prévention des Infections", text: "Q6.7 Les règles d'asepsie sont-elles respectées lors de tous les actes de soins ?", norme: "Guide IAS | - " },
    { id: "Q61", tab: "general", cat: "Ressource Humaine", group: "Formation et Prévention des Infections", text: "Q6.8 Le personnel participe-t-il activement à la surveillance des infections associées aux soins (IAS) ?", norme: "Guide IAS | - " },
    { id: "Q62", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.1 Des mesures médicales de protection mère-enfant sont-elles effectivement mises en œuvre dans le service ?", norme: "Loi n°18-11, Art.69 | - " },
    { id: "Q63", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.2 Des mesures psychologiques et sociales d'accompagnement sont-elles disponibles pour les mères et les familles ?", norme: "Loi n°18-11, Art.69 | - " },
    { id: "Q64", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.3 Les conditions d'accueil sont-elles favorables au développement optimal du nouveau-né ?", norme: "Loi n°18-11, Art.69 | - " },
    { id: "Q65", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.4 Le service participe-t-il aux programmes nationaux de réduction de la mortalité néonatale ?", norme: "Loi n°18-11, Art.70 | - " },
    { id: "Q66", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.5 Des actions de sensibilisation auprès des mères et des familles sont-elles organisées régulièrement ?", norme: "Loi n°18-11, Art.71 | - " },
    { id: "Q67", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.6 La planification familiale est-elle intégrée dans la prise en charge globale des mères ?", norme: "Loi n°18-11, Art.71 | - " },
    { id: "Q68", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.7 Des mesures de prévention spécifiques à la santé maternelle sont-elles mises en place dans le service ?", norme: "Loi n°18-11, Art.71 | - " },
    { id: "Q69", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.8 Les structures d'accueil sont-elles adaptées aux besoins spécifiques de la dyade mère-enfant ?", norme: "Loi n°18-11 | - " },
    { id: "Q70", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.9 Le personnel participe-t-il aux activités éducatives destinées aux mères et aux familles ?", norme: "Loi n°18-11, Art.71 | - " },
    { id: "Q71", tab: "general", cat: "Ressource Humaine", group: "Protection Santé Mère-Enfant", text: "Q7.10 Des programmes spécifiques de suivi de la dyade mère-enfant sont-ils en place dans le service ?", norme: "Loi n°18-11 | - " },
    { id: "Q1", tab: "general", cat: "Structure", group: "Unité de Réanimation - Séparation des zones", text: "Le service dispose-t-il d'une salle de réanimation séparée des soins généraux ?", norme: "Salle de réanimation séparée des soins généraux.\n(Source : UNICEF - Référentiels de soins néonataux)" },
    { id: "Q2", tab: "general", cat: "Structure", group: "Unité de Réanimation - Séparation des zones", text: "L'unité de réanimation néonatale est-elle implantée dans un CHU ou dans un service de pédiatrie adapté ?", norme: "Unité de réanimation implantée en CHU ou service de pédiatrie adapté.\n(Source : Décret 2005, Art. 7)" },
    { id: "Q3", tab: "general", cat: "Structure", group: "Unité de Réanimation - Éclairage", text: "Le système d'éclairage permet-il d'éviter l'exposition directe des nouveau-nés à la lumière ?", norme: "Éclairage ambiant conçu pour prévenir l'exposition directe des yeux du nourrisson.\n(Source : Journal of Perinatology - Recommended Standards for Newborn ICU Design)" },
    { id: "Q4", tab: "general", cat: "Structure", group: "Unité de Réanimation - Éclairage", text: "Chaque poste de soins dispose-t-il d'un éclairage dédié aux procédures médicales ?", norme: "Éclairage dédié aux procédures médicales disponible à chaque poste de soins.\n(Source : Journal of Perinatology - Recommended Standards for Newborn ICU Design)" },
    { id: "Q5", tab: "general", cat: "Structure", group: "Unité de Réanimation - Éclairage", text: "L'intensité de l'éclairage est-elle réglable selon les besoins cliniques ?", norme: "Intensité lumineuse réglable selon les besoins cliniques.\n(Source : Journal of Perinatology - Recommended Standards for Newborn ICU Design)" },
    { id: "Q6", tab: "general", cat: "Structure", group: "Unité de Réanimation - Éclairage", text: "L'éclairage est-il orienté de manière à limiter l'exposition oculaire directe du nourrisson ?", norme: "Orientation de l'éclairage limitant l'exposition oculaire directe.\n(Source : Journal of Perinatology - Recommended Standards for Newborn ICU Design)" },
    { id: "Q7", tab: "general", cat: "Structure", group: "Unité de Soins Intensifs - Espace et structure", text: "Chaque nouveau-né dispose-t-il d'un espace minimal suffisant (≥ 11 m²) ?", norme: "Espace minimal de 11 m² par nouveau-né.\n(Source : Journal of Perinatology 2006 - RD White, Standard 3)" },
    { id: "Q8", tab: "general", cat: "Structure", group: "Unité de Soins Intensifs - Espace et structure", text: "L'espacement entre les lits et incubateurs permet-il une circulation libre et sécurisée (≥ 2,4 m) ?", norme: "Espacement ≥ 2,4 m entre lits et incubateurs.\n(Source : Journal of Perinatology 2006 - RD White ; OMS)" },
    { id: "Q9", tab: "general", cat: "Structure", group: "Unité de Soins Intensifs - Espace et structure", text: "Le service dispose-t-il de chambres individuelles pour les nouveau-nés en soins intensifs ?", norme: "Chambres individuelles pour les soins intensifs (single-family rooms).\n(Source : Journal of Perinatology 2006 - RD White)" },
    { id: "Q10", tab: "general", cat: "Structure", group: "Unité de Soins Intensifs - Unités spécialisées", text: "L'unité de soins intensifs néonatals est-elle contiguë à la salle de naissance ?", norme: "Unité de soins intensifs contiguë à la salle de naissance.\n(Source : Décret 2005, Art. 7)" },
    { id: "Q11", tab: "general", cat: "Structure", group: "Unité de Soins Intensifs - Infrastructures techniques", text: "Chaque poste de soins dispose-t-il de prises électriques en nombre suffisant et accessibles ?", norme: "Prises électriques suffisantes et accessibles par poste de soins.\n(Source : NFPA 99)" },
    { id: "Q12", tab: "general", cat: "Structure", group: "Unité Prévention - Séparation des zones", text: "Le service est-il organisé avec une séparation entre les zones propres et les zones souillées ?", norme: "Séparation effective entre zones propres et zones souillées.\n(Source : OMS)" },
    { id: "Q13", tab: "general", cat: "Structure", group: "Unité Prévention - Séparation des zones", text: "Une chambre d'isolement est-elle disponible pour la prise en charge des cas infectieux ?", norme: "Chambre d'isolement disponible pour les cas infectieux.\n(Source : AAP ; Journal of Perinatology 2006 - RD White, Standard 5)" },
    { id: "Q14", tab: "general", cat: "Structure", group: "Unité Prévention - Séparation des zones", text: "Le service dispose-t-il d'une zone séparée dédiée au nettoyage et à la désinfection du matériel ?", norme: "Zone dédiée au nettoyage et à la désinfection du matériel.\n(Source : OMS - Prévention des infections associées aux soins)" },
    { id: "Q15", tab: "general", cat: "Structure", group: "Unité Prévention - Hygiène hospitalière", text: "Un point de lavage des mains est-il disponible à proximité de chaque zone de soins ?", norme: "Point de lavage des mains à proximité de chaque zone de soins.\n(Source : OMS - Hygiène des mains)" },
    { id: "Q16", tab: "general", cat: "Structure", group: "Unité Prévention - Hygiène hospitalière", text: "Les lavabos sont-ils conçus pour éviter tout contact manuel direct (commande à coude, genou ou capteur) ?", norme: "Lavabos sans contact manuel direct pour réduire la contamination croisée.\n(Source : OMS - Réduction de la contamination croisée)" },
    { id: "Q17", tab: "general", cat: "Structure", group: "Unité Prévention - Accès et sécurité", text: "Le service dispose-t-il d'un accès contrôlé et sécurisé ?", norme: "Accès contrôlé et sécurisé au service.\n(Source : Journal of Perinatology 2006 - RD White, Standard 24)" },
    { id: "Q18", tab: "general", cat: "Structure", group: "Unité Prévention - Accès et sécurité", text: "Les entrées et sorties du service sont-elles surveillées et limitées ?", norme: "Entrées et sorties surveillées et limitées.\n(Source : AIA - Contrôle des flux hospitaliers)" },
    { id: "Q19", tab: "general", cat: "Structure", group: "Unité Prévention - Revêtements de sol", text: "Les revêtements de sol sont-ils non poreux, lavables et compatibles avec la désinfection hospitalière ?", norme: "Sols non poreux, lavables et compatibles avec la désinfection hospitalière.\n(Source : CDC - Guidelines for Environmental Infection Control in Health-Care Facilities)" },
    { id: "Q20", tab: "general", cat: "Structure", group: "Unité Prévention - Revêtements de sol", text: "Les revêtements de sol sont-ils peu réfléchissants afin de limiter l'inconfort visuel ?", norme: "Surfaces de sol peu réfléchissantes pour réduire l'inconfort visuel.\n(Source : Journal of Perinatology - Recommended Standards for Newborn ICU Design)" },
    { id: "Q21", tab: "general", cat: "Structure", group: "Unité Prévention - Revêtements de sol", text: "Les matériaux de sol possèdent-ils des propriétés antibactériennes limitant la prolifération microbienne ?", norme: "Matériaux limitant la prolifération microbienne.\n(Source : WHO - Infection Prevention and Control Guidelines)" },
    { id: "Q22", tab: "general", cat: "Structure", group: "Unité Prévention - Revêtements de sol", text: "Les revêtements de sol sont-ils exempts de substances toxiques (PVC, formaldéhyde, composés organiques volatils) ?", norme: "Matériaux faibles en émissions toxiques, sans PVC, formaldéhyde ni COV.\n(Source : Journal of Perinatology - Recommended Standards for Newborn ICU Design)" },
    { id: "Q23", tab: "general", cat: "Structure", group: "Unité Prévention - Revêtements muraux et plafonds", text: "Les revêtements muraux sont-ils lavables et résistants à la désinfection hospitalière ?", norme: "Murs constitués de surfaces lavables et résistantes à la désinfection.\n(Source : CDC - Environmental Infection Control Guidelines)" },
    { id: "Q24", tab: "general", cat: "Structure", group: "Unité Prévention - Revêtements muraux et plafonds", text: "Les surfaces murales résistent-elles aux chocs et aux sollicitations liées aux activités hospitalières ?", norme: "Surfaces murales résistant aux impacts des équipements hospitaliers.\n(Source : FGI - Guidelines for Design and Construction of Hospitals)" },
    { id: "Q25", tab: "general", cat: "Structure", group: "Unité Prévention - Revêtements muraux et plafonds", text: "Les plafonds contribuent-ils à la réduction du bruit au sein de l'unité ?", norme: "Plafonds dotés de propriétés d'absorption acoustique.\n(Source : Journal of Perinatology - Recommended Standards for Newborn ICU Design)" },
    { id: "Q26", tab: "general", cat: "Structure", group: "Unité Prévention - Revêtements muraux et plafonds", text: "Les plafonds sont-ils accessibles, lavables et adaptés à l'entretien hospitalier ?", norme: "Plafonds accessibles, lavables et adaptés à l'entretien hospitalier.\n(Source : CDC - Environmental Infection Control Guidelines)" },
    { id: "Q27", tab: "general", cat: "Structure", group: "Service de néonatologie - Localisation et accessibilité", text: "Le service de néonatologie est-il situé dans une unité distincte et contrôlée de l'hôpital ?", norme: "Séparation des unités à haut risque.\n(Source : OMS ; AIA)" },
    { id: "Q28", tab: "general", cat: "Structure", group: "Service de néonatologie - Localisation et accessibilité", text: "Le service est-il contigu au service de gynécologie-obstétrique et à proximité immédiate de la salle de naissance ?", norme: "Continuité des soins périnataux.\n(Source : Décret 2005, Art. 7 & 8) | Continuité des soins périnataux.\n(Source : AAP)" },
    { id: "Q29", tab: "general", cat: "Structure", group: "Service de néonatologie - Localisation et accessibilité", text: "Le transport des nouveau-nés évite-t-il les couloirs publics de l'hôpital ?", norme: "Circulation sécurisée et contrôlée des nouveau-nés.\n(Source : AIA)" },
    { id: "Q30", tab: "general", cat: "Structure", group: "Service de néonatologie - Fenêtres, lumière & ventilation", text: "Les salles d'hospitalisation disposent-elles de fenêtres permettant un éclairage naturel suffisant ?", norme: "Éclairage naturel dans les salles d'hospitalisation.\n(Source : UNICEF - Standards environnementaux des unités néonatales)" },
    { id: "Q31", tab: "general", cat: "Structure", group: "Service de néonatologie - Fenêtres, lumière & ventilation", text: "Les fenêtres permettent-elles une ventilation naturelle adéquate des salles ?", norme: "Ventilation naturelle adéquate des salles.\n(Source : OMS - Essential Newborn Care Standards)" },
    { id: "Q32", tab: "general", cat: "Structure", group: "Service de néonatologie - Fenêtres, lumière & ventilation", text: "Les salles sont-elles protégées contre une exposition directe excessive à la lumière solaire ?", norme: "Protection contre l'exposition solaire directe excessive.\n(Source : OMS - Recommandations environnementales des unités néonatales)" },
    { id: "Q33", tab: "general", cat: "Structure", group: "Service de néonatologie - Température & environnement thermique", text: "La température ambiante des salles est-elle maintenue entre 22 °C et 26 °C ?", norme: "Température ambiante maintenue entre 22 °C et 26 °C.\n(Source : OMS - Thermal Protection of the Newborn)" },
    { id: "Q34", tab: "general", cat: "Structure", group: "Service de néonatologie - Température & environnement thermique", text: "Les salles disposent-elles d'un système de contrôle continu de la température ambiante ?", norme: "Système de contrôle continu de la température ambiante.\n(Source : OMS - Small and Sick Newborn Care Standards)" },
    { id: "Q35", tab: "general", cat: "Structure", group: "Service de néonatologie - Espaces pour familles", text: "Le service dispose-t-il d'un espace dédié aux familles (repos, attente, information) ?", norme: "Espace dédié aux familles (repos, attente, information).\n(Source : OMS - Soins centrés sur la famille)" },
    { id: "Q36", tab: "general", cat: "Structure", group: "Service de néonatologie - Espaces pour familles", text: "Le service permet-il la présence prolongée des parents auprès du nouveau-né ?", norme: "Présence prolongée des parents autorisée et facilitée.\n(Source : Journal of Perinatology 2006 - RD White, Standard 10)" },
    { id: "Q37", tab: "general", cat: "Structure", group: "Service de néonatologie - Espaces pour familles", text: "Le service dispose-t-il d'une salle dédiée à l'allaitement et à la pratique de la méthode kangourou ?", norme: "Salle dédiée à l'allaitement et à la méthode kangourou.\n(Source : UNICEF/OMS ; WHO - Kangaroo Mother Care)" },
    { id: "Q1", tab: "general", cat: "Équipement", group: "Secteur I - Unité de Réanimation Néonatale - (Appareils à Gaz & Électricité)", text: "Les respirateurs néonataux conventionnels et à haute fréquence (VHF) sont-ils disponibles et fonctionnels ? (Électrique : 220V/50Hz, autonomie batterie ? 120 min. Pneumatique : prises murales O? et air médical régulées à 4 bars.)", norme: "1 appareil fonctionnel par lit de réanimation (dotation cible : 10 unités).\n(Source : Directives Nationales du Ministère de la Santé) | 1 appareil fonctionnel par lit de réanimation.\n(Source : OMS - Biomedical Equipment Specifications, Standard 8.1)" },
    { id: "Q2", tab: "general", cat: "Équipement", group: "Secteur I - Unité de Réanimation Néonatale - (Appareils à Gaz & Électricité)", text: "Les systèmes de CPAP nasale avec mélangeurs d'oxygène (blenders) sont-ils disponibles et fonctionnels ? (Électrique : alimentation de l'humidificateur chauffant. Pneumatique : double alimentation Air/O? par prises murales.)", norme: "Ratio de 1 système pour 2 lits de soins intensifs (dotation cible : 5 unités).\n(Source : Directives Nationales du Ministère de la Santé) | 1 système pour 2 lits de soins intensifs.\n(Source : OMS - Standards for Improving Quality of Newborn Care, Standard 1.30)" },
    { id: "Q3", tab: "general", cat: "Équipement", group: "Secteur I - Unité de Réanimation Néonatale - (Appareils à Gaz & Électricité)", text: "Le système d'administration de monoxyde d'azote (NO) est-il disponible et opérationnel ? (Électrique : 220V + batterie d'urgence ? 4h. Pneumatique : raccordement aux bouteilles NO/N? médicaux avec détendeurs indexés.)", norme: "1 système complet centralisé pour le service.\n(Source : Directives Nationales du Ministère de la Santé) | 1 système complet par service de recours tertiaire (Niveau 3).\n(Source : OMS - Spécifications techniques pour la prise en charge des détresses respiratoires néonatales complexes)" },
    { id: "Q4", tab: "general", cat: "Équipement", group: "Secteur I - Unité de Réanimation Néonatale - (Appareils à Gaz & Électricité)", text: "Les aspirateurs de mucosités (dispositifs muraux et unités mobiles électriques) sont-ils disponibles et fonctionnels ? (Dispositif mural par vide central + unités mobiles autonomes sur batterie 220V.)", norme: "1 prise de vide murale avec vacuomètre par poste (10 unités) + 1 appareil mobile de secours pour le service.\n(Source : Directives Nationales du Ministère de la Santé) | 1 système fonctionnel par lit de réanimation + 1 mobile d'urgence.\n(Source : Standards cardiorespiratoires d'urgence néonataux)" },
    { id: "Q5", tab: "general", cat: "Équipement", group: "Secteur II - Unité de Soins Intensifs Néonataux (USIN) - (Appareils Exclusivement Électriques)", text: "Les incubateurs néonataux fermés (couveuses de soins intensifs) sont-ils disponibles et fonctionnels ? (Électrique : 220V, puissance de chauffe ~600W, batterie de sécurité pour alarmes de panne secteur.)", norme: "1 incubateur par poste de soin intensif + 2 incubateurs de réserve technique pour rotations de désinfection.\n(Source : Directives Nationales du Ministère de la Santé) | 1 incubateur fonctionnel par poste de soin.\n(Source : OMS - Technical Specifications for Neonatal Incubators)" },
    { id: "Q6", tab: "general", cat: "Équipement", group: "Secteur II - Unité de Soins Intensifs Néonataux (USIN) - (Appareils Exclusivement Électriques)", text: "Les tables radiantes de réanimation et d'accueil sont-elles disponibles et fonctionnelles ? (Électrique : 220V, élément chauffant infrarouge céramique ou quartz d'environ 800W.)", norme: "Minimum 2 tables radiantes fonctionnelles réparties dans le secteur de réanimation et d'accueil immédiat.\n(Source : Directives Nationales du Ministère de la Santé) | Minimum 2 unités fonctionnelles par service.\n(Source : OMS - Standards for Resuscitation and Essential Newborn Care)" },
    { id: "Q7", tab: "general", cat: "Équipement", group: "Secteur II - Unité de Soins Intensifs Néonataux (USIN) - (Appareils Exclusivement Électriques)", text: "Les moniteurs multiparamétriques de surveillance continue sont-ils disponibles et fonctionnels ? (Électrique : 220V, isolement électrique type CF, batterie interne ? 4h d'autonomie.)", norme: "1 moniteur dédié par lit de manière permanente (dotation cible : 10 unités).\n(Source : Directives Nationales du Ministère de la Santé) | 1 moniteur fonctionnel par poste de soin.\n(Source : OMS - Patient Monitoring Guidelines for Intensive Care Units)" },
    { id: "Q8", tab: "general", cat: "Équipement", group: "Secteur II - Unité de Soins Intensifs Néonataux (USIN) - (Appareils Exclusivement Électriques)", text: "Les pousse-seringues électriques (PSE) de haute précision sont-ils disponibles et fonctionnels ? (Électrique : 220V, racks centralisés sécurisés, batterie interne > 6h d'autonomie.)", norme: "Dotation minimale de 5 pousse-seringues par poste de réanimation (total requis : 50 unités).\n(Source : Directives Nationales du Ministère de la Santé) | Allocation standardisée de 5 injecteurs par lit de soins critiques.\n(Source : OMS - WHO Medical Devices Specification - Infusion Pumps)" },
    { id: "Q9", tab: "general", cat: "Équipement", group: "Secteur II - Unité de Soins Intensifs Néonataux (USIN) - (Appareils Exclusivement Électriques)", text: "Les rampes et tunnels de photothérapie intensive sont-ils disponibles et fonctionnels ? (Électrique : 220V, technologie LED pure sans émission de chaleur.)", norme: "Minimum 4 unités de photothérapie intensive de haute puissance pour le service.\n(Source : Directives Nationales du Ministère de la Santé) | Minimum 4 unités fonctionnelles par service.\n(Source : OMS - Management of Neonatal Hyperbilirubinemia Guidelines)" },
    { id: "Q10", tab: "general", cat: "Équipement", group: "Secteur II - Unité de Soins Intensifs Néonataux (USIN) - (Appareils Exclusivement Électriques)", text: "Le dispositif d'hypothermie thérapeutique induite est-il disponible et opérationnel ? (Électrique : 220V, unité centrale de refroidissement/réchauffement de fluide caloporteur, alarmes de dérives thermiques critiques.)", norme: "1 système complet fonctionnel pour le service.\n(Source : Directives Nationales du Ministère de la Santé) | 1 système complet par centre de référence de niveau 3.\n(Source : Standards internationaux de neuroprotection néonatale)" },
    { id: "Q11", tab: "general", cat: "Équipement", group: "Secteur III - Infrastructure & - Sécurité Sanitaire Électrique", text: "Le système de traitement et de filtration de l'air (CTA) est-il installé, centralisé et couplé au groupe électrogène de secours ? (Électrique : alimentation triphasée 380V, couplage prioritaire obligatoire sur le groupe de secours.)", norme: "Système centralisé obligatoire pour tout le service avec contrôle des pressions par manomètre externe.\n(Source : Guide d'Hygiène Hospitalière National Algérie 2015 - Zones ISO 7/8) | Installation technique globale centralisée, non optionnelle pour les zones à haut risque.\n(Source : Standards internationaux - Airborne Infection Isolation Guidelines)" },
    { id: "Q12", tab: "general", cat: "Équipement", group: "Secteur III - Infrastructure & - Sécurité Sanitaire Électrique", text: "Les réfrigérateurs médicaux sécurisés pour produits de santé sont-ils disponibles, distincts et raccordés à la ligne de secours ? (Électrique : 220V, ligne de secours obligatoire onduleur/groupe, alarme sonore de dérive thermique.)", norme: "Minimum 2 réfrigérateurs distincts et indépendants par service (1 pour le lait maternel, 1 pour la pharmacie).\n(Source : Journal Officiel n°75 - Décret Exécutif 05-438) | Minimum 2 réfrigérateurs distincts et indépendants.\n(Source : OMS - Storage and Transport of Time-and Temperature-Sensitive Pharmaceutical Products)" },
];

        const MedicalAuditApp = () => {
            const [activeTab, setActiveTab] = useState('general');
            const [activeSub, setActiveSub] = useState('Structure');
            const [metadata, setMetadata] = useState({ hospital: '', date: '', auditors: '' });
            const [responses, setResponses] = useState({});
            const [exportMenuOpen, setExportMenuOpen] = useState(false);
            const [exportStep, setExportStep] = useState('format');
            const [selectedFormat, setSelectedFormat] = useState(null);
            const [customSelections, setCustomSelections] = useState([]);
            const menuRef = useRef(null);

            const currentCategories = SECTIONS[activeTab];

            useEffect(() => {
                const handleClickOutside = (e) => {
                    if (menuRef.current && !menuRef.current.contains(e.target)) {
                        setExportMenuOpen(false);
                        setExportStep('format');
                    }
                };
                document.addEventListener('mousedown', handleClickOutside);
                return () => document.removeEventListener('mousedown', handleClickOutside);
            }, []);

            const handleScore = (id, score) => {
                setResponses(prev => ({ ...prev, [id]: { ...prev[id], score } }));
            };

            const handleRemark = (id, remark) => {
                setResponses(prev => ({ ...prev, [id]: { ...prev[id], remark } }));
            };

            const sanitize = (str) => {
                return str
                    .replace(/\u2265/g, '>=')
                    .replace(/\u2264/g, '<=')
                    .replace(/\u0153/g, 'oe');
            };

            const csvEscape = (str) => {
                if (!str) return '';
                const s = String(str);
                if (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes('\r')) {
                    return '"' + s.replace(/"/g, '""') + '"';
                }
                return s;
            };

            const generateCSV = (dataToExport, title) => {
                const groups = {};
                const catOrder = [];
                dataToExport.forEach(q => {
                    const key = `${q.cat}|${q.tab}`;
                    if (!groups[key]) {
                        groups[key] = { cat: q.cat, tab: q.tab, questions: [] };
                        catOrder.push(key);
                    }
                    groups[key].questions.push(q);
                });

                let csvContent = `GRILLE D'AUDIT,,,,,\n`;
                csvContent += `${title},,,,,,\n`;
                csvContent += `Établissement,${metadata.hospital},Date,${metadata.date},Auditeur(s),${metadata.auditors}\n`;

                catOrder.forEach((key) => {
                    const g = groups[key];
                    csvContent += `\n${g.cat} - ${g.tab},,,,,,\n`;
                    csvContent += `Question,NORME,Oui,Non,Partiel,Remarque\n`;

                    g.questions.forEach(q => {
                        const resp = responses[q.id] || {};
                        csvContent += `${csvEscape(sanitize(q.text))},${csvEscape(sanitize(q.norme))},${resp.score === 'Oui' ? 'X' : ''},${resp.score === 'Non' ? 'X' : ''},${resp.score === 'Partiel' ? 'X' : ''},${csvEscape(resp.remark || '')}\n`;
                    });
                });

                const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
                const link = document.createElement("a");
                link.href = URL.createObjectURL(blob);
                link.download = `audit_${title.toLowerCase().replace(/ /g, '_')}.csv`;
                link.click();
            };

            const generatePDF = (dataToExport, title) => {
                const doc = new jspdf.jsPDF();

                const groups = {};
                const catOrder = [];
                dataToExport.forEach(q => {
                    const key = `${q.cat}|${q.tab}`;
                    if (!groups[key]) {
                        groups[key] = { cat: q.cat, tab: q.tab, questions: [] };
                        catOrder.push(key);
                    }
                    groups[key].questions.push(q);
                });

                catOrder.forEach((key, idx) => {
                    const g = groups[key];
                    if (idx > 0) doc.addPage();

                    if (idx === 0) {
                        doc.setFontSize(16);
                        doc.text("Grille d'audit Service de néonatologie et unité de la biberonnerie", 14, 20);
                        doc.setFontSize(14);
                        doc.text(`${g.cat} - ${g.tab}`, 14, 30);
                        doc.setFontSize(10);
                        doc.autoTable({
                            startY: 35,
                            head: [['Établissement', 'Date', 'Auditeur(s)']],
                            body: [[metadata.hospital || '-', metadata.date || '-', metadata.auditors || '-']],
                            theme: 'grid',
                            headStyles: { fillColor: [240, 240, 240], textColor: [50, 50, 50] }
                        });
                    } else {
                        doc.setFontSize(14);
                        doc.text(`${g.cat} - ${g.tab}`, 14, 20);
                    }

                    const startY = idx === 0 ? (doc.lastAutoTable.finalY + 10) : 30;

                    const tableBody = g.questions.map(q => {
                        const resp = responses[q.id] || {};
                        return [
                            sanitize(q.text),
                            sanitize(q.norme),
                            resp.score === 'Oui' ? 'X' : '',
                            resp.score === 'Non' ? 'X' : '',
                            resp.score === 'Partiel' ? 'X' : '',
                            resp.remark || ''
                        ];
                    });

                    doc.autoTable({
                        startY,
                        head: [['Question', 'Norme', 'Oui', 'Non', 'Partiel', 'Remarque']],
                        body: tableBody,
                        theme: 'striped',
                        headStyles: { fillColor: [37, 99, 235] },
                        styles: { cellPadding: 3, fontSize: 8 }
                    });
                });

                doc.save(`audit_${title.toLowerCase().replace(/ /g, '_')}.pdf`);
            };

            const executeExport = (scope) => {
                let data = [];
                let title = "";

                if (scope === 'this') {
                    data = INITIAL_QUESTIONS.filter(q => q.tab === activeTab && q.cat === activeSub);
                    title = `${activeSub} : ${activeTab}`;
                } else if (scope === 'all') {
                    data = INITIAL_QUESTIONS;
                    title = "Rapport complet";
                } else {
                    data = INITIAL_QUESTIONS.filter(q => customSelections.includes(`${q.tab}:${q.cat}`));
                    title = "Sélection personnalisée";
                }

                if (data.length === 0) return;

                if (selectedFormat === 'pdf') generatePDF(data, title);
                else generateCSV(data, title);

                setExportMenuOpen(false);
                setExportStep('format');
            };

            const filteredQuestions = useMemo(() =>
                INITIAL_QUESTIONS.filter(q => q.tab === activeTab && q.cat === activeSub),
                [activeTab, activeSub]
            );

            const groupedQuestions = useMemo(() => {
                const groups = {};
                filteredQuestions.forEach(q => {
                    const g = q.group || 'Général';
                    if (!groups[g]) groups[g] = [];
                    groups[g].push(q);
                });
                return groups;
            }, [filteredQuestions]);

            return (
                <div className="min-h-screen bg-slate-50 text-slate-900 pb-32">
                    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                            <div className="flex flex-col items-center text-center gap-2">
                            <h1 className="text-xl font-bold text-slate-800 leading-tight">
                                Grille d'audit service de néonatologie <br />
                                <span className="text-blue-600 font-medium text-lg">& unité de la biberonnerie</span>
                            </h1>
                        </div>
                        </div>
                    </header>

                    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
                        {/* METADATA SECTION */}
                        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Établissement</label>
                                    <input type="text" placeholder="Nom de l'hôpital"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                        onChange={e => setMetadata({...metadata, hospital: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Date de l'audit</label>
                                    <input type="date"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                        onChange={e => setMetadata({...metadata, date: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Auditeur(s)</label>
                                    <input type="text" placeholder="Noms des auditeurs"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                        onChange={e => setMetadata({...metadata, auditors: e.target.value})} />
                                </div>
                            </div>
                        </section>

                        {/* LEGEND & NAVIGATION PANEL */}
                        <div className="flex flex-col lg:flex-row gap-6">
                            <div className="flex-1">
                                <nav className="flex space-x-1 bg-slate-200/50 p-1 rounded-xl">
                                    {['general', 'biberonnerie'].map(tab => (
                                        <button key={tab}
                                            onClick={() => { setActiveTab(tab); setActiveSub('Structure'); }}
                                            className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all text-center ${
                                                activeTab === tab ? 'bg-white shadow text-blue-600' : 'text-slate-600 hover:text-slate-900'
                                            }`}>
                                            <i className={`fas ${tab === 'general' ? 'fa-hospital-user' : 'fa-baby-bottle'} mr-2`}></i>
                                            {tab === 'general' ? 'General' : 'Biberonnerie'}
                                        </button>
                                    ))}
                                </nav>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-xl px-6 py-3 flex items-center justify-center md:justify-start gap-6 flex-wrap">
                                <span className="text-xs font-bold text-slate-400 uppercase mr-2">Légende :</span>
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                    <span className="text-sm font-medium">Oui</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                                    <span className="text-sm font-medium">Non</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                                    <span className="text-sm font-medium">Partiel</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <i className="far fa-comment-dots text-blue-500"></i>
                                    <span className="text-sm font-medium text-slate-600">Remarque</span>
                                </div>
                            </div>
                        </div>

                        {/* SUB-CATEGORY FILTER PILLS */}
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {currentCategories.map(sub => (
                                <button key={sub}
                                    onClick={() => setActiveSub(sub)}
                                    className={`px-5 py-2 rounded-full border text-sm font-semibold whitespace-nowrap transition-all shadow-sm ${
                                        activeSub === sub ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                                    }`}>
                                    {sub}
                                </button>
                            ))}
                        </div>

                        {/* AUDIT GRID */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 py-2">
                                <h2 className="text-lg font-bold text-slate-700">{activeSub}</h2>
                                <div className="h-[1px] flex-1 bg-slate-200"></div>
                            </div>

                            {filteredQuestions.length === 0 && (
                                <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                                    <i className="fas fa-clipboard-list text-slate-300 text-5xl mb-4"></i>
                                    <p className="text-slate-500 font-semibold">Aucune question dans cette catégorie</p>
                                </div>
                            )}

                            {Object.entries(groupedQuestions).map(([groupName, questions]) => (
                                <div key={groupName} className="bg-white rounded-2xl p-5 mb-8 border border-slate-300 shadow-md">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="bg-slate-200 text-slate-700 font-bold px-4 py-1.5 rounded-lg text-sm uppercase tracking-wider">{groupName}</div>
                                        <div className="h-[1px] flex-1 bg-slate-200"></div>
                                    </div>
                                    {questions.map(q => {
                                const resp = responses[q.id] || {};
                                return (
                                    <div key={q.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-blue-200 transition-colors mb-4">
                                        <div className="flex flex-col lg:flex-row">
                                            <div className="flex-1 p-6 border-b lg:border-b-0 lg:border-r border-slate-100">
                                                <div className="flex items-start gap-4">
                                                    <span className="flex-shrink-0 bg-blue-50 text-blue-600 font-bold px-3 py-1 rounded-md text-sm">{q.id}</span>
                                                    <div className="flex-1">
                                                        <h3 className="text-slate-800 font-semibold text-lg leading-snug">{q.text}</h3>
                                                        <div className="mt-2">
                                                            <button
                                                                onClick={() => {
                                                                    const key = `normeOpen_${q.id}`;
                                                                    setResponses(prev => ({ ...prev, [key]: !prev[key] }));
                                                                }}
                                                                className="font-bold text-slate-400 uppercase text-xs hover:text-blue-600 transition-colors flex items-center gap-1">
                                                                Norme:
                                                                <i className={`fas fa-chevron-down text-[10px] transition-transform ${responses[`normeOpen_${q.id}`] ? 'rotate-180' : ''}`}></i>
                                                            </button>
                                                            {responses[`normeOpen_${q.id}`] && (
                                                                <div className="mt-1.5 text-slate-500 text-sm italic animate-in">
                                                                    {(responses[q.id] && responses[q.id].norme) || q.norme}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="lg:w-2/5 p-6 bg-slate-50/50 space-y-4">
                                                <div className="flex items-center justify-between gap-4">
                                                    <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-inner w-full">
                                                        {['Oui', 'Non', 'Partiel'].map(score => (
                                                            <button key={score}
                                                                onClick={() => handleScore(q.id, score)}
                                                                className={`flex-1 text-center py-2 rounded-lg transition-all font-bold ${
                                                                    resp.score === score
                                                                        ? score === 'Oui' ? 'bg-green-500 text-white'
                                                                          : score === 'Non' ? 'bg-red-500 text-white'
                                                                          : 'bg-amber-500 text-white'
                                                                        : 'text-slate-400 hover:text-slate-600'
                                                                }`}>
                                                                {score.toUpperCase()}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="relative">
                                                    <i className="far fa-comment-dots absolute left-3 top-3 text-slate-400"></i>
                                                    <textarea placeholder="Ajouter une remarque..." rows="1"
                                                        className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all"
                                                        onChange={(e) => handleRemark(q.id, e.target.value)} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                                </div>
                            ))}
                        </div>
                    </main>

                    {/* FIXED BOTTOM EXPORT MENU */}
                    <div className="fixed bottom-0 left-0 right-0 flex justify-center z-50 pb-6">
                        <div className="relative" ref={menuRef}>
                            <button
                                onClick={() => setExportMenuOpen(!exportMenuOpen)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-bold shadow-2xl flex items-center gap-3 transition-all active:scale-95">
                                <i className="fas fa-download"></i>
                                Sauvegarder l'audit
                                <i className={`fas fa-chevron-up transition-transform ${exportMenuOpen ? 'rotate-180' : ''}`}></i>
                            </button>

                            {exportMenuOpen && (
                                <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                                    {exportStep === 'format' && (
                                        <div className="p-2 animate-in">
                                            <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Choisir le format</div>
                                            <button onClick={() => { setSelectedFormat('pdf'); setExportStep('scope'); }}
                                                className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl">
                                                <div className="flex items-center gap-3">
                                                    <i className="fas fa-file-pdf text-red-500 text-lg"></i>
                                                    <span className="font-semibold">Format PDF</span>
                                                </div>
                                                <i className="fas fa-chevron-right text-slate-300"></i>
                                            </button>
                                            <button onClick={() => { setSelectedFormat('csv'); setExportStep('scope'); }}
                                                className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl">
                                                <div className="flex items-center gap-3">
                                                    <i className="fas fa-file-excel text-green-600 text-lg"></i>
                                                    <span className="font-semibold">Format CSV (Excel)</span>
                                                </div>
                                                <i className="fas fa-chevron-right text-slate-300"></i>
                                            </button>
                                        </div>
                                    )}

                                    {exportStep === 'scope' && (
                                        <div className="p-2 animate-in">
                                            <button onClick={() => setExportStep('format')}
                                                className="text-xs text-blue-600 font-bold px-4 py-1 flex items-center gap-1">
                                                <i className="fas fa-chevron-left"></i> Retour
                                            </button>
                                            <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                                                Étendue de l'export ({selectedFormat?.toUpperCase()})
                                            </div>
                                            <button onClick={() => executeExport('this')}
                                                className="w-full text-left p-3 hover:bg-slate-50 rounded-xl font-semibold border-b border-slate-50">
                                                <i className="fas fa-file text-slate-400 mr-3 w-4"></i>
                                                Cette page uniquement
                                            </button>
                                            <button onClick={() => executeExport('all')}
                                                className="w-full text-left p-3 hover:bg-slate-50 rounded-xl font-semibold border-b border-slate-50">
                                                <i className="fas fa-folder-open text-slate-400 mr-3 w-4"></i>
                                                Tout l'audit (Complet)
                                            </button>
                                            <button onClick={() => setExportStep('custom')}
                                                className="w-full text-left p-3 hover:bg-slate-50 rounded-xl font-semibold">
                                                <i className="fas fa-check-square text-slate-400 mr-3 w-4"></i>
                                                Sélection personnalisée...
                                            </button>
                                        </div>
                                    )}

                                    {exportStep === 'custom' && (
                                        <div className="p-4 max-h-80 overflow-y-auto animate-in">
                                            <div className="flex justify-between items-center mb-4">
                                                <span className="font-bold text-sm">Sélectionner les sections</span>
                                                <i className="fas fa-times cursor-pointer text-slate-400 hover:text-slate-600" onClick={() => setExportStep('scope')}></i>
                                            </div>
                                            {Object.entries(SECTIONS).map(([tab, cats]) => (
                                                <div key={tab} className="mb-4">
                                                    <div className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">{tab}</div>
                                                    {cats.map(cat => (
                                                        <label key={cat} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded cursor-pointer">
                                                            <input type="checkbox"
                                                                checked={customSelections.includes(`${tab}:${cat}`)}
                                                                onChange={(e) => {
                                                                    const key = `${tab}:${cat}`;
                                                                    if (e.target.checked) setCustomSelections([...customSelections, key]);
                                                                    else setCustomSelections(customSelections.filter(i => i !== key));
                                                                }} />
                                                            <span className="text-sm">{cat}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            ))}
                                            <button
                                                onClick={() => executeExport('custom')}
                                                disabled={customSelections.length === 0}
                                                className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-bold mt-2 disabled:opacity-50 hover:bg-blue-700 transition-all">
                                                <i className="fas fa-download mr-2"></i>
                                                Télécharger ({customSelections.length})
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="h-24"></div>
                </div>
            );
        };

        ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(MedicalAuditApp));
