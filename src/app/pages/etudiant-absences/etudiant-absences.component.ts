import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { EtudiantService } from '../../core/etudiant/etudiant.service';
import { AuthService } from '../../core/auth/auth.service';
import { ModuleAbsence } from '../../core/etudiant/models';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './etudiant-absences.component.html',
})
export class EtudiantAbsencesComponent {
  annee = '';
  matiereFiltre = ''; 
  loading = false;
  errorMsg = '';

  modules: ModuleAbsence[] = [];

  constructor(
    private etudiantService: EtudiantService,
    private auth: AuthService
  ) {}

  rechercher() {
    this.errorMsg = '';
    this.modules = [];

    const user = this.auth.currentUser;
    if (!user) {
      this.errorMsg = 'Vous devez être connecté.';
      return;
    }
    if (!this.annee) {
      this.errorMsg = 'Veuillez sélectionner une année universitaire.';
      return;
    }

    this.loading = true;
    this.etudiantService.getAbsencesParAnnee(user.id, this.annee).subscribe({
      next: (data) => {
        this.modules = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Erreur lors du chargement.';
        console.error(err);
      },
    });
  }

  get modulesFiltres(): ModuleAbsence[] {
    if (!this.matiereFiltre) return this.modules;
    const f = this.matiereFiltre.toLowerCase().trim();
    return this.modules.filter(m => m.matiere.toLowerCase().includes(f));
  }
  get hasMissingMatiereId(): boolean {
  return this.modules.some(m => !m.matiereId);
 }

}
