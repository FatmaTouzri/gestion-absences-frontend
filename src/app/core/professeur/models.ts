export interface SeanceJourProf {
  seanceId: number;
  date: string;        // ex: "2026-01-31"
  heureDebut: string;  // ex: "08:00"
  heureFin: string;    // ex: "10:00"
  nomClasse: string;
  nomMatiere: string;
}

export interface ProfDashboard {
  nom: string;
  prenom: string;
  dateJour: string; // ex: "2026-01-31"
  seancesDuJour: SeanceJourProf[];
}
export interface SeancePlanningProf {
  seanceId: number;
  date: string;        // "21/01/2026"
  heureDebut: string;  // "08:00"
  heureFin: string;    // "10:00"
  nomClasse: string;
  nomMatiere: string;
}
export type StatutAbsence = 'PRESENT' | 'ABSENT';

export interface AppelEtudiant {
  etudiantId: number;
  nom: string;
  prenom: string;
  statut: StatutAbsence | null;
  commentaire: string | null;
}

export interface AppelSeance {
  seanceId: number;
  date: string;        // "2026-01-21"
  heureDebut: string;  // "08:00"
  heureFin: string;    // "10:00"
  nomClasse: string;
  nomMatiere: string;
  etudiants: AppelEtudiant[];
}

export interface AppelSave {
  etudiantId: number;
  statut: StatutAbsence; // on force non-null au moment d’envoyer
  commentaire?: string | null;
}


