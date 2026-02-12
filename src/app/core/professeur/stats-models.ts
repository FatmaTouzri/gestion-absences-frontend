export interface ClasseOption {
  id: number;
  nomClasse: string;
}

export interface StatAbsenceEtudiant {
  etudiantId: number;
  nom: string;
  prenom: string;
  totalSeances: number;
  absences: number;
  tauxAbsence: number;
}

export interface StatClasse {
  classeId: number;
  nomClasse: string;
  tauxAbsenceClasse: number;
  seancesPassees: number;
  seancesAvecAppel: number;
  tauxSuiviAppels: number;
  etudiants: StatAbsenceEtudiant[];
}
