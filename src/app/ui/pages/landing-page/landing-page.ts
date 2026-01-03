import { Component } from '@angular/core';
import { HeroSection } from '../../components/landing-page/hero-section/hero-section';
import { HowWorks } from '../../components/landing-page/how-works/how-works';
import { PopularSkillsSection } from '../../components/landing-page/popular-skills-section/popular-skills-section';
import { TestimonialSection } from '../../components/landing-page/testimonial-section/testimonial-section';

@Component({
  selector: 'app-landing-page',
  imports: [HeroSection, HowWorks, PopularSkillsSection, TestimonialSection],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {}
