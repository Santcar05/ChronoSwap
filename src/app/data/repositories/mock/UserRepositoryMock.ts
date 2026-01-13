import { Injectable } from '@angular/core';
import { USERS } from '../../mocks/user-mock';
import { UserRepository } from '../../../domain/repositories/UserRepository';
import { Observable } from 'rxjs';
import { UserModel } from '../../../domain/model/User';

@Injectable({ providedIn: 'root' })
export class UserMockRepository implements UserRepository {
  private users = [...USERS];
  getAll() {
    // Convert to Observable
    return new Observable<UserModel[]>((observer) => {
      observer.next(this.users);
      observer.complete();
    });
  }
  create(user: any) {
    this.users.push(user);
    return user;
  }
}
