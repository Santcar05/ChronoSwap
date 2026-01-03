import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-disabled-special-button',
  imports: [],
  templateUrl: './disabled-special-button.html',
  styleUrl: './disabled-special-button.css',
})
export class DisabledSpecialButton {
  @Input() route: string = '/';
  @Input() content: string = 'Start Swapping';

  constructor(private router: Router) {}

  navigate() {
    this.router.navigate([this.route]);
  }
}
