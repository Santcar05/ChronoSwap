import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './ui/components/header/header';
import { UserHeader } from './ui/components/home-page/user-header/user-header';
import { CommonModule } from '@angular/common';
import { AuthStateService } from './domain/auth/auth-state-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, UserHeader, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor(public authState: AuthStateService) {}
  protected readonly title = signal('frontend');
}
