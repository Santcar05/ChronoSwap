import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { UserRepository } from './domain/repositories/UserRepository';
import { UserImplementationRepository } from './data/repositories/user-implementation-repository';
import { GetAllUsersUseCase } from './domain/usecase/users/GetAllUsersUseCase';

export const appConfig: ApplicationConfig = {
  providers: [
    // HTTPCLIENT MALDITO PROVIDEEEER
    provideHttpClient(),

    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

    // Casos de uso
    // --- REPOSITORIOS ---
    // "Cuando alguien pida UserRepository, dale UserImplementationRepository"
    { provide: UserRepository, useClass: UserImplementationRepository },

    // --- CASOS DE USO ---
    // Si tus casos de uso no tienen @Injectable, puedes proveerlos así:
    {
      provide: GetAllUsersUseCase,
      useFactory: (repo: UserRepository) => new GetAllUsersUseCase(repo),
      deps: [UserRepository],
    },
  ],
};
