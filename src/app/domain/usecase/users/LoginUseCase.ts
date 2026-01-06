import { Injectable } from '@angular/core';
import { UserRepository } from '../../repositories/UserRepository';
import { Observable } from 'rxjs';
import { UserModel } from '../../model/User';
import { AuthStateService } from '../../auth/auth-state-service';

@Injectable({
  providedIn: 'root', // <--- Esto hace que Angular lo encuentre solo
})
export class LoginUseCase {
  constructor(private userRepository: UserRepository, private authState: AuthStateService) {}
  execute(email: string, password: string): Observable<UserModel | null> {
    return new Observable<UserModel | null>((observer) => {
      this.userRepository.getAll().subscribe({
        next: (users: UserModel[]) => {
          const user = users.find((u) => u.email === email && u.password === password) || null;
          observer.next(user);
          //Asignar ese usuario al usuario global
          this.authState.login(user!);
          observer.complete();
        },
        error: (err) => {
          observer.error(err);
        },
      });
    });
  }
}
