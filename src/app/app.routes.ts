import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./ui/pages/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    path: 'home',
    loadComponent: () => import('./ui/pages/home-page/home-page').then((m) => m.HomePage),
  },
  {
    path: 'discover-skills',
    loadComponent: () =>
      import('./ui/pages/discover-skills-page/discover-skills-page').then(
        (m) => m.DiscoverSkillsPage
      ),
  },
  {
    path: 'detail-skill/:id',
    loadComponent: () =>
      import('./ui/pages/detail-skill-page/detail-skill-page').then((m) => m.DetailSkillPage),
  },
  {
    path: 'create-skill',
    loadComponent: () =>
      import('./ui/pages/create-skill-page/create-skill-page').then((m) => m.CreateSkillPage),
  },
  {
    path: 'profile',
    loadComponent: () => import('./ui/pages/profile-page/profile-page').then((m) => m.ProfilePage),
  },
  {
    path: 'my-exchanges',
    loadComponent: () =>
      import('./ui/pages/my-exchanges-page/my-exchanges-page').then((m) => m.MyExchangesPage),
  },
  {
    path: '',
    loadComponent: () => import('./ui/pages/landing-page/landing-page').then((m) => m.LandingPage),
  },
];
