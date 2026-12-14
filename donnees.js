// =====================================================================
//  DONNÉES DU SITE — seul fichier à modifier pour mettre à jour le suivi
// =====================================================================
//
//  Ajouter une performance : copier une ligne de PERFORMANCES, la coller
//  à la fin de la liste et changer les valeurs. L'ordre n'a pas d'importance,
//  le site trie tout seul.
//
//  nageur  : identifiant du nageur (doit exister dans NAGEURS)
//  date    : "AAAA-MM-JJ"
//  epreuve : "50 NL", "100 Dos", "200 Brasse", "50 Papillon", "100 4 Nages"…
//            (distance + espace + NL / Dos / Brasse / Papillon / 4 Nages)
//  temps   : "36.64" (moins d'une minute) ou "1:21.67" (min:sec.centièmes)
//  points  : points FFN, ou null si inconnus
//  bassin  : 25 ou 50
//  lieu    : ville de la compétition
//  niveau  : "DEP", "REG", "NAT"… (libre)
//
//  Tout le reste (âge, catégorie, saison, records, progression) est calculé
//  automatiquement par le site.
//
//  Les courses des nageuses qui ont un numéro FFN (iuf) sont récupérées
//  automatiquement dans donnees-ffn.js (bouton en bas du site) : ne pas
//  modifier ce fichier-là.
// =====================================================================

const NAGEURS = [
  // suivi: true = nageuse affichée par défaut. iuf = numéro FFN (sert à la mise à jour automatique).
  { id: "lina", nom: "BISCEGLIE", prenom: "Lina", naissance: 2018, sexe: "F", club: "USB Longwy Natation", iuf: 3856111, suivi: true },
  // Concurrentes (filles 2018, Pont-à-Mousson, 13/12/2026)
  { id: "kiermeier", nom: "KIERMEIER", prenom: "Léna", naissance: 2018, sexe: "F", club: "ASPTT Nancy", iuf: 4355550 },
  { id: "dalmart", nom: "DALMART", prenom: "Carla", naissance: 2018, sexe: "F", club: "ASPTT Nancy", iuf: 4129973 },
  { id: "buffard", nom: "BUFFARD", prenom: "Louise", naissance: 2018, sexe: "F", club: "ASPTT Nancy", iuf: 4305532 },
  { id: "arena", nom: "ARENA", prenom: "Lydia", naissance: 2018, sexe: "F", club: "Villerupt Natation", iuf: 4345948 },
  { id: "schumaker", nom: "SCHUMAKER", prenom: "Rose", naissance: 2018, sexe: "F", club: "CA Orne Lorraine Confluences", iuf: 4124832 },
];

const PERFORMANCES = [
];

// =====================================================================
//  GRILLES DE QUALIFICATION — DÉPARTEMENTAUX (Dames)
// =====================================================================
//  Une épreuve est qualifiée si le meilleur temps est inférieur ou égal
//  au temps de la grille. Toutes les catégories s'affichent côte à côte.
//  sexe : "H" ou "F" — chaque nageur ne voit que les grilles de son sexe
//  (un nageur sans « sexe » dans NAGEURS est considéré comme "H").
//  Pour une nouvelle saison, remplacer les temps.
// =====================================================================

const GRILLES_DEPARTEMENTAUX = [
  // --- Dames ---
  { nom: "U10 et -", sexe: "F", temps: {
    "50 NL":        "44.25",
    "100 NL":       "1:33.62",
    "200 NL":       "3:27.36",
    "50 Dos":       "52.75",
    "100 Dos":      "1:50.58",
    "50 Brasse":    "56.87",
    "100 Brasse":   "2:06.48",
    "50 Papillon":  "48.07",
    "100 Papillon": "1:48.11",
    "100 4 Nages":  "1:50.33",
    "200 4 Nages":  "3:48.66",
  } },
  { nom: "U11", sexe: "F", temps: {
    "50 NL":        "42.82",
    "100 NL":       "1:30.72",
    "200 NL":       "3:20.80",
    "50 Dos":       "50.90",
    "100 Dos":      "1:46.81",
    "50 Brasse":    "54.96",
    "100 Brasse":   "2:02.12",
    "50 Papillon":  "46.48",
    "100 Papillon": "1:44.49",
    "100 4 Nages":  "1:46.73",
    "200 4 Nages":  "3:41.45",
  } },
  { nom: "U12-U13", sexe: "F", temps: {
    "50 NL":        "41.51",
    "100 NL":       "1:28.05",
    "200 NL":       "3:14.77",
    "400 NL":       "6:43.82",
    "800 NL":       "11:24.03",
    "1500 NL":      "22:04.97",
    "50 Dos":       "49.21",
    "100 Dos":      "1:43.34",
    "200 Dos":      "3:35.30",
    "50 Brasse":    "53.21",
    "100 Brasse":   "1:58.12",
    "200 Brasse":   "4:05.36",
    "50 Papillon":  "45.01",
    "100 Papillon": "1:41.15",
    "200 Papillon": "3:32.09",
    "100 4 Nages":  "1:43.42",
    "200 4 Nages":  "3:34.83",
    "400 4 Nages":  "7:24.82",
  } },
  { nom: "U14-U15", sexe: "F", temps: {
    "50 NL":        "38.05",
    "100 NL":       "1:21.03",
    "200 NL":       "2:58.89",
    "400 NL":       "6:11.72",
    "800 NL":       "11:24.03",
    "1500 NL":      "22:04.97",
    "50 Dos":       "44.76",
    "100 Dos":      "1:34.22",
    "200 Dos":      "3:17.18",
    "50 Brasse":    "48.60",
    "100 Brasse":   "1:47.59",
    "200 Brasse":   "3:44.52",
    "50 Papillon":  "41.15",
    "100 Papillon": "1:32.39",
    "200 Papillon": "3:14.91",
    "100 4 Nages":  "1:34.70",
    "200 4 Nages":  "3:17.39",
    "400 4 Nages":  "6:49.80",
  } },
  { nom: "U16 et +", sexe: "F", temps: {
    "50 NL":        "33.29",
    "100 NL":       "1:11.37",
    "200 NL":       "2:37.04",
    "400 NL":       "5:27.56",
    "800 NL":       "11:24.03",
    "1500 NL":      "22:04.97",
    "50 Dos":       "38.63",
    "100 Dos":      "1:21.67",
    "200 Dos":      "2:52.25",
    "50 Brasse":    "42.46",
    "100 Brasse":   "1:33.10",
    "200 Brasse":   "3:15.84",
    "50 Papillon":  "35.84",
    "100 Papillon": "1:20.32",
    "200 Papillon": "2:51.26",
    "100 4 Nages":  "1:22.71",
    "200 4 Nages":  "2:53.41",
    "400 4 Nages":  "6:01.61",
  } },
];

// =====================================================================
//  BOUTON DE MISE À JOUR (en bas du site)
// =====================================================================
//  Même bouton que le site natation-suivi : un clic met à jour les
//  sites de Luka et de Lina en même temps (relais Cloudflare).
// =====================================================================

const MISE_A_JOUR = [
  { libelle: "Mettre à jour les courses", relais: "https://natation-maj.audrey-amstuz.workers.dev" },
];
