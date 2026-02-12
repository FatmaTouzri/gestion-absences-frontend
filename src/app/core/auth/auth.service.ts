import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AuthRequest, AuthResponse, CurrentUser } from './models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = 'http://localhost:8081/api';
  private readonly STORAGE_KEY = 'ga_current_user';

  private userSubject = new BehaviorSubject<CurrentUser | null>(this.loadFromStorage());
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(payload: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API}/auth/login`, payload).pipe(
      tap((res) => {
        const user: CurrentUser = {
          token: res.token,
          role: res.role,
          id: res.id,
          nom: res.nom,
          prenom: res.prenom,
          email: payload.email,
        };
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
        this.userSubject.next(user);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.userSubject.next(null);
  }

  get currentUser(): CurrentUser | null {
    return this.userSubject.value;
  }

  get token(): string | null {
    return this.userSubject.value?.token ?? null;
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }

  hasRole(role: CurrentUser['role']): boolean {
    return this.userSubject.value?.role === role;
  }

  private loadFromStorage(): CurrentUser | null {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as CurrentUser;
    } catch {
      return null;
    }
  }
}
