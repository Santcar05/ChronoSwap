import { Injectable, signal } from '@angular/core';
import { UserModel } from '../model/User';

const AUTH_STORAGE_KEY = 'auth_user';

@Injectable({
  providedIn: 'root',
})
export class AuthStateService {
  private _user = signal<UserModel | null>(this.loadFromStorage());

  // Read-only signal
  user = this._user.asReadonly();

  /* ---------- LOGIN ---------- */
  login(user: UserModel) {
    this._user.set(user);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  }

  /* ---------- LOGOUT ---------- */
  logout() {
    this._user.set(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  /* ---------- HELPERS ---------- */
  isLoggedIn(): boolean {
    return !!this._user();
  }

  getUser(): UserModel | null {
    return this._user();
  }

  /* ---------- PRIVATE ---------- */
  private loadFromStorage(): UserModel | null {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  }
}
