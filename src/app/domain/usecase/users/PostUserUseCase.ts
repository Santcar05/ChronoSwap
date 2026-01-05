import { Observable } from 'rxjs';
import { UserDTO } from '../../../data/dtos/UserDTO';
import { UserRepository } from '../../repositories/UserRepository';
import { UserModel } from '../../model/User';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root', // <--- Esto hace que Angular lo encuentre solo
})
export class PostUserUseCase {
  constructor(private userRepository: UserRepository) {}
  execute(user: UserModel): Observable<UserDTO> {
    //Convertir UserModel a UserDTO si es necesario

    const userDTO: UserDTO = {
      id: null,
      full_name: user.fullName,
      email: user.email,
      password: user.password,
    };
    return this.userRepository.create(userDTO);
  }
}
