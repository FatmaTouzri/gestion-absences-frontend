import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProfesseurService } from '../../core/professeur/professeur.service';
import { ProfDashboard } from '../../core/professeur/models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './professeur-home.component.html',
})
export class ProfesseurHomeComponent implements OnInit {
  loading = false;
  errorMsg = '';
  dashboard: ProfDashboard | null = null;

  constructor(private profService: ProfesseurService) {}

  ngOnInit(): void {
    this.loading = true;
    this.profService.getDashboard().subscribe({
      next: (data) => {
        this.dashboard = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = err?.error?.message || 'Erreur lors du chargement du dashboard.';
        this.loading = false;
      },
    });
  }
}
