export interface AuthRequest {
  email: string;
  motDePasse: string;
}

export interface AuthResponse {
  token: string;
  role: 'ETUDIANT' | 'PROFESSEUR' | 'ADMIN';
  id: number;
  nom: string;
  prenom: string;
}

export interface CurrentUser {
  token: string;
  role: AuthResponse['role'];
  id: number;
  nom: string;
  prenom: string;
  email?: string;
}
