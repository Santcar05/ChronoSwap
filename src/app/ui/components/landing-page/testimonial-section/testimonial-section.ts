import { Component } from '@angular/core';
import { FreeAccountCard } from '../free-account-card/free-account-card';

@Component({
  selector: 'app-testimonial-section',
  imports: [FreeAccountCard],
  templateUrl: './testimonial-section.html',
  styleUrl: './testimonial-section.css',
})
export class TestimonialSection {}
