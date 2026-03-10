import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { User, UserRole } from './user.model';
import { Auth, GoogleAuthProvider, signInWithPopup } from '@angular/fire/auth';
import { RegisterResponse } from '../models/api-responses.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);
  private afAuth = inject(Auth);

  private platformId = inject(PLATFORM_ID);
  
  // State Signals (Rule 04)
  private currentUserSignal = signal<User | null>(null);
  private http = inject(HttpClient);
  
  // Computed Signals
  public currentUser = computed(() => this.currentUserSignal());
  public isAuthenticated = computed(() => !!this.currentUserSignal());
  public isArchitect = computed(() => this.currentUserSignal()?.role === 'architect');

  constructor() {
    this.restoreSession();
  }

  /**
   * Mocks a Google Login flow.
   * In a real app, this would trigger Firebase/OIDC popup.
   * @param roleForTesting - Force a specific role for development testing
   */
  async loginWithGoogle(roleForTesting: UserRole = 'client'): Promise<void> {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(this.afAuth, provider);
      const user = result.user;

      // Map Firebase User to App User
      const appUser: User = {
        id: user.uid,
        email: user.email!,
        name: user.displayName || 'Unnamed User',
        role: 'client', // Default role, could be fetched from DB later
        avatarUrl: user.photoURL || 'assets/avatars/client_default.png'
      };

      // Special case for Architect dev testing (optional override)
      if (roleForTesting === 'architect' && appUser.email === 'architect@skullrender.com') {
         appUser.role = 'architect';
      }

      this.setUser(appUser);
      this.redirectBasedOnRole(appUser.role);
    } catch (error) {
      console.error('Google Auth Failed', error);
      throw error;
    }
  }



  async register(data: {email: string, fullName: string, password: string}): Promise<void> {
    try {
      const response = await firstValueFrom(
        this.http.post<RegisterResponse>('http://localhost:4000/api/auth/register', data)
      );


      const newUser: User = {
        id: response.user.id,
        email: response.user.email,
        name: response.user.name,
        role: response.user.role,
        avatarUrl: 'assets/avatars/client_default.png'
      };

      this.setUser(newUser);
      this.redirectBasedOnRole(newUser.role);
    } catch (error) {
      console.error('Registration API Error:', error);
      throw error;
    }
  }

  logout(): void {

    this.currentUserSignal.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('skull_auth_user');
    }
    this.router.navigate(['/login']);
  }

  hasRole(role: UserRole): boolean {
    return this.currentUserSignal()?.role === role;
  }

  private setUser(user: User) {
    this.currentUserSignal.set(user);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('skull_auth_user', JSON.stringify(user));
    }
  }

  private restoreSession() {
    if (isPlatformBrowser(this.platformId)) {
      const stored = localStorage.getItem('skull_auth_user');
      if (stored) {
        try {
          const user = JSON.parse(stored);
          this.currentUserSignal.set(user);
        } catch (e) {
          localStorage.removeItem('skull_auth_user');
        }
      }
    }
  }

  private redirectBasedOnRole(role: UserRole) {
    if (role === 'architect') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/client/portal']);
    }
  }
}
