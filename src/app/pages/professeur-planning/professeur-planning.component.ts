import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProfesseurService } from '../../core/professeur/professeur.service';
import { SeancePlanningProf } from '../../core/professeur/models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './professeur-planning.component.html',
})
export class ProfesseurPlanningComponent implements OnInit {
  loading = false;
  errorMsg = '';

  seances: SeancePlanningProf[] = [];

  filtreTexte = '';     // classe ou matière (filtre local)
  dateDebut = '';       // "yyyy-MM-dd"
  dateFin = '';         // "yyyy-MM-dd"

  constructor(private profService: ProfesseurService) {}

  ngOnInit(): void {
    // ✅ tu peux charger tout au départ
    this.charger();
  }

  charger(from?: string, to?: string) {
    this.loading = true;
    this.errorMsg = '';

    this.profService.getPlanning(from, to).subscribe({
      next: (data) => {
        this.seances = data ?? [];
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = err?.error?.message || 'Erreur lors du chargement du planning.';
        this.loading = false;
      },
    });
  }

  rechercher() {
    // ✅ validation simple
    if ((this.dateDebut && !this.dateFin) || (!this.dateDebut && this.dateFin)) {
      this.errorMsg = 'Veuillez sélectionner une date de début ET une date de fin.';
      return;
    }
    if (this.dateDebut && this.dateFin && this.dateDebut > this.dateFin) {
      this.errorMsg = 'La date de début doit être avant la date de fin.';
      return;
    }

    this.charger(this.dateDebut || undefined, this.dateFin || undefined);
  }

  resetFiltres() {
    this.filtreTexte = '';
    this.dateDebut = '';
    this.dateFin = '';
    this.charger(); // reload sans filtre
  }

  get seancesFiltrees(): SeancePlanningProf[] {
    const t = this.filtreTexte.trim().toLowerCase();

    return this.seances.filter(s => {
      if (!t) return true;
      return (
        s.nomClasse.toLowerCase().includes(t) ||
        s.nomMatiere.toLowerCase().includes(t)
      );
    });
  }
}
