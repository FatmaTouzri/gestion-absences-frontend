import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ProfesseurService } from '../../core/professeur/professeur.service';
import { ClasseOption, StatClasse } from '../../core/professeur/stats-models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './professeur-statistiques.component.html',
})
export class ProfesseurStatistiquesComponent implements OnInit {
  loading = false;
  errorMsg = '';

  classes: ClasseOption[] = [];
  classeId: number | null = null;

  stats: StatClasse | null = null;

  constructor(private profService: ProfesseurService) {}

  ngOnInit(): void {
    this.chargerClasses();
  }

  private chargerClasses() {
    this.errorMsg = '';

    this.profService.getClasses().subscribe({
      next: (data) => {
        this.classes = data ?? [];
      },
      error: (err) => {
        console.error(err);
        this.errorMsg =
          err?.error?.message || 'Erreur lors du chargement des classes.';
      },
    });
  }

  chargerStats() {
    if (!this.classeId) {
      this.errorMsg = 'Veuillez choisir une classe.';
      this.stats = null;
      return;
    }

    this.loading = true;
    this.errorMsg = '';
    this.stats = null;

    this.profService.getStatsClasse(this.classeId).subscribe({
      next: (data) => {
        // data contient: { classeId, nomClasse, tauxAbsenceClasse, etudiants: [...] }
        this.stats = data ?? null;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMsg =
          err?.error?.message || 'Erreur lors du chargement des statistiques.';
        this.loading = false;
        this.stats = null;
      },
    });
  }
}
