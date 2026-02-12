import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ModuleAbsence, SeanceAbsence,DashboardEtudiant } from './models';


@Injectable({ providedIn: 'root' })
export class EtudiantService {
  private readonly apiUrl = 'http://localhost:8081/api/etudiant';

  constructor(private http: HttpClient) {}

  getDashboard(): Observable<DashboardEtudiant> {
    return this.http.get<DashboardEtudiant>(`${this.apiUrl}/dashboard`);
  }
  getAbsencesParAnnee(etudiantId: number, annee: string) {
  return this.http.get<ModuleAbsence[]>(
    `${this.apiUrl}/${etudiantId}/absences`,
    { params: { annee } }
  );
}

getDetailAbsences(etudiantId: number, annee: string, matiereId: number) {
  return this.http.get<SeanceAbsence[]>(
    `${this.apiUrl}/${etudiantId}/absences/detail`,
    { params: { annee, matiereId } }
  );
}
}
