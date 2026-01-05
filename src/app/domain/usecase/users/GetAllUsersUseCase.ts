import { Observable } from 'rxjs';
import { UserModel } from '../../model/User';
import { UserRepository } from '../../repositories/UserRepository';

export class GetAllUsersUseCase {
  constructor(private userRepository: UserRepository) {}

  execute(): Observable<UserModel[]> {
    return this.userRepository.getAll();
  }
}
