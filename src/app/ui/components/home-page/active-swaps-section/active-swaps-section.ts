import { Component } from '@angular/core';
import { ExchangeSessionCard } from '../../../shared/exchange-session-card/exchange-session-card';

@Component({
  selector: 'app-active-swaps-section',
  imports: [ExchangeSessionCard],
  templateUrl: './active-swaps-section.html',
  styleUrl: './active-swaps-section.css',
})
export class ActiveSwapsSection {
  sessions = [
    {
      avatar: 'assets/avatars/avatar1.png',
      title: 'Swap with Alice',
      subtitle: 'June 10, 2024 - 3:00 PM',
      status: 'scheduled' as const,
    },
    {
      avatar: 'assets/avatars/avatar2.png',
      title: 'Swap with Bob',
      subtitle: 'June 12, 2024 - 5:00 PM',
      status: 'pending' as const,
    },
  ];

  openChat() {
    console.log('Opening chat...');
  }

  startVideoCall() {
    console.log('Starting video call...');
  }

  acceptSwap() {
    console.log('Swap accepted.');
  }

  rejectSwap() {
    console.log('Swap rejected.');
  }

  approveRequest() {
    console.log('Request approved.');
  }

  rejectRequest() {
    console.log('Request rejected.');
  }
}
