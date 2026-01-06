import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pending-requests-card',
  imports: [CommonModule],
  templateUrl: './pending-requests-card.html',
  styleUrl: './pending-requests-card.css',
})
export class PendingRequestsCard {
  @Input() count!: number;
  @Input() subtitle: string = 'Awaiting your approval';
}
