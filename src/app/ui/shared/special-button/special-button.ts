import { Component, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-special-button',
  imports: [RouterLink],
  templateUrl: './special-button.html',
  styleUrl: './special-button.css',
})
export class SpecialButton {
  @Input() route: string = '/';
  @Input() content: string = 'Start Swapping';

  constructor(private router: Router) {}

  navigate() {
    this.router.navigate([this.route]);
  }
}
