import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email = '';
  motDePasse = '';
  loading = false;
  errorMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.errorMsg = '';
    this.loading = true;

    this.auth.login({ email: this.email, motDePasse: this.motDePasse }).subscribe({
      next: (res) => {
        this.loading = false;

        if (res.role === 'ETUDIANT') this.router.navigateByUrl('/etudiant');
        else if (res.role === 'PROFESSEUR') this.router.navigateByUrl('/professeur');
        else this.router.navigateByUrl('/');
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Login échoué. Vérifie tes informations.';
      },
    });
  }
}
