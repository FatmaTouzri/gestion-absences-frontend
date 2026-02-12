export interface ModuleRisque {
  matiere: string;
  absences: number;
  absencesAutorisees: number;
}

export interface DashboardEtudiant {
  nomComplet: string;
  totalAbsences: number;
  tauxAbsence: number;
  alerteNiveau: 'OK' | 'ATTENTION' | 'CRITIQUE';
  alerteMessage: string;
  modulesARisque: ModuleRisque[];
}
export interface ModuleAbsence {
  anneeUniversitaire: string;

  filiere: string;
  niveau: string;
  classe: string;

  matiere: string;
  matiereId: number;

  totalSeancesPrevues: number;
  absencesAutorisees: number;
  absencesPassees: number;

  moduleARisque: boolean;
}

export interface SeanceAbsence {
  dateSeance: string;      // ou Date côté backend => string JSON
  heureDebut: string;
  heureFin: string;
}
