import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface TopNeighbor {
  avatar: string;
  name: string;
  skill: string;
  hours: number;
}

@Component({
  selector: 'app-top-neighbors-card',
  imports: [CommonModule],
  templateUrl: './top-neighbors-card.html',
  styleUrl: './top-neighbors-card.css',
})
export class TopNeighborsCard {
  @Input() neighbors: TopNeighbor[] = [];
}
