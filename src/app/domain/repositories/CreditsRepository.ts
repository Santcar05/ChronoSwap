import { Credits } from '../model/Credits';

export abstract class CreditsRepository {
  abstract findByUser(userId: number): Credits[];
  abstract findById(id: number): Credits | undefined;
  abstract create(credit: Credits): void;
}
