import { Injectable, signal } from '@angular/core';
import { UserModel } from '../model/User';

@Injectable({
  providedIn: 'root',
})
export class AuthStateService {
  private _user = signal<UserModel | null>(null);

  // Read-only signal
  user = this._user.asReadonly();

  login(user: UserModel) {
    this._user.set(user);
  }

  logout() {
    this._user.set(null);
  }

  isLoggedIn() {
    return !!this._user();
  }
}
