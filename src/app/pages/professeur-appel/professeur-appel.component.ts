import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProfesseurService } from '../../core/professeur/professeur.service';
import { AppelSeance, AppelEtudiant, AppelSave, StatutAbsence } from '../../core/professeur/models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './professeur-appel.component.html',
})
export class ProfesseurAppelComponent implements OnInit {
  loading = false;
  saving = false;
  errorMsg = '';
  successMsg = '';

  seanceId!: number;
  data: AppelSeance | null = null;

  // ✅ nouveau
  appelDejaEnregistre = false;     // 1er enregistrement déjà fait ?
  modeEdition = false;             // on est en mode modification ?

  // on garde une copie des statuts initiaux pour détecter les changements
  private initialStatut = new Map<number, StatutAbsence | null>();

  constructor(
    private route: ActivatedRoute,
    private profService: ProfesseurService
  ) {}

  ngOnInit(): void {
    this.seanceId = Number(this.route.snapshot.paramMap.get('seanceId'));
    this.charger();
  }

  charger() {
    this.loading = true;
    this.errorMsg = '';
    this.successMsg = '';

    this.profService.getAppelSeance(this.seanceId).subscribe({
      next: (res) => {
        this.data = res;

        // ✅ si au moins un statut existe => appel déjà enregistré
        this.appelDejaEnregistre = (res?.etudiants ?? []).some(e => e.statut !== null && e.statut !== undefined);

        // ✅ si déjà enregistré => mode lecture (édition OFF)
        this.modeEdition = !this.appelDejaEnregistre;

        // snapshot statuts initiaux
        this.initialStatut.clear();
        (res?.etudiants ?? []).forEach(e => {
          this.initialStatut.set(e.etudiantId, (e.statut as any) ?? null);
        });

        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = err?.error?.message || "Erreur lors du chargement de l'appel.";
        this.loading = false;
      }
    });
  }

  activerModification() {
    this.modeEdition = true;
    this.successMsg = '';
    this.errorMsg = '';
  }

  setStatut(e: AppelEtudiant, statut: StatutAbsence) {
    if (!this.modeEdition) return; // ✅ si verrouillé, on empêche de modifier
    e.statut = statut;
  }

  private buildPayload(): AppelSave[] {
    if (!this.data) return [];

    return this.data.etudiants.map(e => ({
      etudiantId: e.etudiantId,
      // si pas choisi => ABSENT (comme avant)
      statut: ((e.statut ?? 'ABSENT') as any),
      commentaire: e.commentaire?.trim() ? e.commentaire.trim() : null
    }));
  }

  // ✅ validation front (en plus du back)
  private validateBeforeSave(): boolean {
    if (!this.data) return false;

    // si c'est une modification (appel déjà enregistré)
    // et statut changé pour un étudiant => commentaire obligatoire
    if (this.appelDejaEnregistre) {
      for (const e of this.data.etudiants) {
        const oldStatut = this.initialStatut.get(e.etudiantId) ?? null;
        const newStatut = ((e.statut ?? 'ABSENT') as any) as StatutAbsence;

        const changed = oldStatut !== null && oldStatut !== newStatut;
        if (changed) {
          const c = (e.commentaire ?? '').trim();
          if (!c) {
            this.errorMsg = `Commentaire obligatoire pour modifier le statut de ${e.nom} ${e.prenom}.`;
            return false;
          }
        }
      }
    }

    return true;
  }

  enregistrer() {
    if (!this.data) return;
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.validateBeforeSave()) return;

    this.saving = true;
    const payload = this.buildPayload();

    this.profService.saveAppel(this.seanceId, payload).subscribe({
      next: () => {
        this.saving = false;

        if (!this.appelDejaEnregistre) {
          this.successMsg = "Appel enregistré ✅";
        } else {
          this.successMsg = "Modification enregistrée ✅";
        }

        // ✅ après sauvegarde : on verrouille
        this.appelDejaEnregistre = true;
        this.modeEdition = false;

        // ✅ recharger pour refléter base + reset snapshot
        this.charger();
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = err?.error?.message || "Erreur lors de l'enregistrement.";
        this.saving = false;
      }
    });
  }

  // badges
  get totalEtudiants(): number {
    return this.data?.etudiants?.length ?? 0;
  }

  get nbAbsents(): number {
    if (!this.data) return 0;
    return this.data.etudiants.filter(e => ((e.statut ?? 'ABSENT') as any) === 'ABSENT').length;
  }

  get nbPresents(): number {
    return this.totalEtudiants - this.nbAbsents;
  }
}
