import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { EtudiantService } from '../../core/etudiant/etudiant.service';
import { AuthService } from '../../core/auth/auth.service';
import { SeanceAbsence } from '../../core/etudiant/models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './etudiant-absences-detail.component.html',
})
export class EtudiantAbsencesDetailComponent implements OnInit {
  annee = '';
  matiereId = 0;

  loading = true;
  errorMsg = '';
  seances: SeanceAbsence[] = [];

  constructor(
    private route: ActivatedRoute,
    private etudiantService: EtudiantService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.auth.currentUser;
    if (!user) {
      this.errorMsg = 'Vous devez être connecté.';
      this.loading = false;
      return;
    }

    this.annee = this.route.snapshot.queryParamMap.get('annee') || '';
    this.matiereId = Number(this.route.snapshot.queryParamMap.get('matiereId') || 0);

    if (!this.annee || !this.matiereId) {
      this.errorMsg = 'Paramètres manquants (annee, matiereId).';
      this.loading = false;
      return;
    }

    this.etudiantService.getDetailAbsences(user.id, this.annee, this.matiereId).subscribe({
      next: (data) => {
        this.seances = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Erreur lors du chargement.';
        console.error(err);
      },
    });
  }
}
