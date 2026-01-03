import { Component } from '@angular/core';
import { InfoSection } from '../../components/login-page/info-section/info-section';
import { LoginForm } from '../../components/login-page/login-form/login-form';

@Component({
  selector: 'app-login-page',
  imports: [InfoSection, LoginForm],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {}
