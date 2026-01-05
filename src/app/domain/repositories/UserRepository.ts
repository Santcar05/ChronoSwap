import { Observable } from 'rxjs';
import { UserModel } from '../model/User';
import { UserDTO } from '../../data/dtos/UserDTO';

export abstract class UserRepository {
  abstract getAll(): Observable<UserModel[]>;
  abstract create(user: UserDTO): Observable<UserDTO>;
}
