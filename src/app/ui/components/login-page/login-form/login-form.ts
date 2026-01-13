import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalInformation } from '../../../shared/modal-information/modal-information';
import { LanguageService } from '../../../../services/languages/language-service';
import { PostUserUseCase } from '../../../../domain/usecase/users/PostUserUseCase';
import { LoginUseCase } from '../../../../domain/usecase/users/LoginUseCase';

@Component({
  selector: 'app-login-form',
  imports: [CommonModule, FormsModule, ModalInformation],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm implements OnInit {
  constructor(
    private router: Router,
    public translateService: LanguageService,
    private postUserUseCase: PostUserUseCase,
    private loginUseCase: LoginUseCase
  ) {}
  email: string = '';
  password: string = '';
  fullName: string = '';

  isLogin = false;

  // Modal's management
  showModal = false;

  toggle(mode: 'login' | 'signup') {
    this.isLogin = mode === 'login';
  }

  login() {
    // Lógica de login aquí
    console.log('Logging in with', this.email, this.password);
    //this.showModal = true;
    this.loginUseCase.execute(this.email, this.password).subscribe({
      next: (user) => {
        if (user) {
          console.log('Login successful:', user);
          // Redirigir al usuario a la página de inicio después del login exitoso
          this.router.navigate(['/home']);
        } else {
          console.log('Invalid credentials');
        }
      },
      error: (error) => {
        console.error('Error logging in:', error);
        this.showModal = true;
      },
    });
  }
  signup() {
    // Lógica de signup aquí
    console.log('Signing up with', this.fullName, this.email, this.password);
    this.postUserUseCase
      .execute({
        id: null,
        fullName: this.fullName,
        email: this.email,
        password: this.password,
      })
      .subscribe({
        next: (user) => {
          console.log('User created:', user);
          this.showModal = true;
        },
        error: (error) => {
          console.error('Error creating user:', error);
        },
      });

    // Después de registrarse, redirigir al usuario a la página de inicio de sesión
    //this.router.navigate(['/home']);
    this.showModal = true;
  }

  googleLogin() {
    // Lógica de login con Google aquí
    console.log('Logging in with Google');
    this.showModal = true;
  }
  facebookLogin() {
    // Lógica de login con Facebook aquí
    console.log('Logging in with Facebook');
    this.showModal = true;
  }

  openModal() {
    this.showModal = true;
  }

  //

  ngOnInit() {
    this.translateService.loadTranslations('en');
  }

  toggleLanguage() {
    const nextLang = this.translateService.currentLanguage === 'en' ? 'es' : 'en';

    this.translateService.loadTranslations(nextLang);
  }
}
