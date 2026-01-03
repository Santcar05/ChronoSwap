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
    path: '',
    loadComponent: () => import('./ui/pages/landing-page/landing-page').then((m) => m.LandingPage),
  },
];
