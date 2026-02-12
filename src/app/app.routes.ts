import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AuthGuard } from './core/auth/auth.guard';
import { RoleGuard } from './core/auth/role.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },


  {
    path: 'etudiant/absences',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ETUDIANT'] },
    loadComponent: () =>
      import('./pages/etudiant-absences/etudiant-absences.component')
        .then(m => m.EtudiantAbsencesComponent),
  },

  {
    path: 'etudiant/absences/detail',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ETUDIANT'] },
    loadComponent: () =>
      import('./pages/etudiant-absences-detail/etudiant-absences-detail.component')
        .then(m => m.EtudiantAbsencesDetailComponent),
  },

 
  {
    path: 'etudiant',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ETUDIANT'] },
    loadComponent: () =>
      import('./pages/etudiant-home/etudiant-home.component')
        .then(m => m.EtudiantHomeComponent),
  },


  {
    path: 'professeur',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['PROFESSEUR'] },
    loadComponent: () =>
      import('./pages/professeur-home/professeur-home.component')
        .then(m => m.ProfesseurHomeComponent),
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
  path: 'professeur/planning',
  canActivate: [AuthGuard, RoleGuard],
  data: { roles: ['PROFESSEUR'] },
  loadComponent: () =>
    import('./pages/professeur-planning/professeur-planning.component')
      .then(m => m.ProfesseurPlanningComponent),
},
{
  path: 'professeur/appel/:seanceId',
  canActivate: [AuthGuard, RoleGuard],
  data: { roles: ['PROFESSEUR'] },
  loadComponent: () =>
    import('./pages/professeur-appel/professeur-appel.component')
      .then(m => m.ProfesseurAppelComponent),
},
{
  path: 'professeur/statistiques',
  canActivate: [AuthGuard, RoleGuard],
  data: { roles: ['PROFESSEUR'] },
  loadComponent: () =>
    import('./pages/professeur-statistiques/professeur-statistiques.component')
      .then(m => m.ProfesseurStatistiquesComponent),
},



 // wildcard TOUJOURS EN DERNIER
  { path: '**', redirectTo: 'login' },

  
];
