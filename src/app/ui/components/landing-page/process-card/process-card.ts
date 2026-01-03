import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-process-card',
  imports: [],
  templateUrl: './process-card.html',
  styleUrl: './process-card.css',
})
export class ProcessCard {
  @Input() step = '1';
  @Input() title = 'Offer a Skill';
  @Input() description =
    'List what you can teach. Whether it’s guitar lessons, coding help, or gardening tips. For every hour you spend teaching, you earn one time credit.';
  @Input() icon = 'handshake';
}
