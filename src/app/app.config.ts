import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { UserRepository } from './domain/repositories/UserRepository';
import { UserImplementationRepository } from './data/repositories/springboot/user-implementation-repository';
import { GetAllUsersUseCase } from './domain/usecase/users/GetAllUsersUseCase';
import { SkillMockRepository } from './data/repositories/mock/SkillRepositoryMock';
import { UserMockRepository } from './data/repositories/mock/UserRepositoryMock';
import { ReviewMockRepository } from './data/repositories/mock/ReviewRepository';
import { ChatMockRepository } from './data/repositories/mock/ChatRepositoryMock';
import { CreditsMockRepository } from './data/repositories/mock/CreditsRepositoryMock';
import { MessageMockRepository } from './data/repositories/mock/MessageRepositoryMock';
import { SkillRepository } from './domain/repositories/SkillRepository';
import { ReviewRepository } from './domain/repositories/ReviewRepository';
import { MessageRepository } from './domain/repositories/MessageRepository';
import { CreditsRepository } from './domain/repositories/CreditsRepository';
import { ChatRepository } from './domain/repositories/ChatRepository';
import { SkillUseCase } from './domain/usecase/skill/SkillUseCase';
import { ChatUseCase } from './domain/usecase/chat/ChatUseCase';
import { MessageUseCase } from './domain/usecase/message/MessageUseCase';
import { CreditsUseCase } from './domain/usecase/credits/CreditsUseCase';
import { SkillRequestStateUseCase } from './domain/usecase/skill-request-state/SkillRequestStateUseCase';
import { SkillRequestStateRepository } from './domain/repositories/SkillRequestStateRepository';
import { SkillRequestStateMockRepository } from './data/repositories/mock/SkillRequestStateMock';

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
    { provide: UserRepository, useClass: UserMockRepository },
    { provide: SkillRepository, useClass: SkillMockRepository },
    //Review, Message, Credits, chat
    { provide: ReviewRepository, useClass: ReviewMockRepository },
    { provide: MessageRepository, useClass: MessageMockRepository },
    { provide: CreditsRepository, useClass: CreditsMockRepository },
    { provide: ChatRepository, useClass: ChatMockRepository },
    { provide: SkillRequestStateRepository, useClass: SkillRequestStateMockRepository },
    // --- CASOS DE USO ---
    // Si tus casos de uso no tienen @Injectable, puedes proveerlos así:
    {
      provide: GetAllUsersUseCase,
      useFactory: (repo: UserRepository) => new GetAllUsersUseCase(repo),
      deps: [UserRepository],
    },
    {
      provide: SkillUseCase,
      useFactory: (repo: SkillRepository) => new SkillUseCase(repo),
      deps: [SkillRepository],
    },
    {
      provide: ChatUseCase,
      useFactory: (repo: ChatRepository) => new ChatUseCase(repo),
      deps: [ChatRepository],
    },
    {
      provide: MessageUseCase,
      useFactory: (repo: MessageRepository) => new MessageUseCase(repo),
      deps: [MessageRepository],
    },
    {
      provide: CreditsUseCase,
      useFactory: (repo: CreditsRepository) => new CreditsUseCase(repo),
      deps: [CreditsRepository],
    },
    {
      provide: SkillRequestStateUseCase,
      useFactory: (repo: SkillRequestStateRepository) => new SkillRequestStateUseCase(repo),
      deps: [SkillRequestStateRepository],
    },
  ],
};
