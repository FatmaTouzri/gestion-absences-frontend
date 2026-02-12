import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProfDashboard } from './models';
import { SeancePlanningProf } from './models';
import { AppelSeance, AppelSave } from './models';
import { ClasseOption, StatClasse } from './stats-models';

@Injectable({ providedIn: 'root' })
export class ProfesseurService {
  private apiUrl = 'http://localhost:8081';

  constructor(private http: HttpClient) {}

  getDashboard(): Observable<ProfDashboard> {
    return this.http.get<ProfDashboard>(`${this.apiUrl}/api/professeur/dashboard`);
  }
  getPlanning(from?: string, to?: string): Observable<SeancePlanningProf[]> {
  const params: any = {};
  if (from) params.from = from;
  if (to) params.to = to;

  return this.http.get<SeancePlanningProf[]>(
    `${this.apiUrl}/api/professeur/planning`,
    { params }
  );
}

getAppelSeance(seanceId: number) {
  return this.http.get<AppelSeance>(`${this.apiUrl}/api/professeur/appel/seance/${seanceId}`);
}

saveAppel(seanceId: number, payload: AppelSave[]) {
  return this.http.post<void>(`${this.apiUrl}/api/professeur/appel/seance/${seanceId}`, payload);
}
getClasses(): Observable<ClasseOption[]> {
  return this.http.get<ClasseOption[]>(`${this.apiUrl}/api/professeur/classes`);
}

getStatsClasse(classeId: number): Observable<StatClasse> {
  return this.http.get<StatClasse>(`${this.apiUrl}/api/professeur/statistiques/classe/${classeId}`);
}
}
