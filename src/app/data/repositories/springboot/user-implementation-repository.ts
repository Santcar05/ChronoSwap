// infrastructure/repositories/user-implementation.repository.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserModel } from '../../../domain/model/User';
import { UserRepository } from '../../../domain/repositories/UserRepository';
import { UserDTO } from '../../dtos/UserDTO';

@Injectable({
  providedIn: 'root',
})
export class UserImplementationRepository extends UserRepository {
  private readonly URL = 'http://localhost:8080/api/users'; //'https://chronoswapb.onrender.com/api/users';

  constructor(private http: HttpClient) {
    super();
  }

  getAll(): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(`${this.URL}/all`);
  }

  create(user: UserDTO): Observable<UserDTO> {
    return this.http.post<UserDTO>(`${this.URL}`, user);
  }
}
