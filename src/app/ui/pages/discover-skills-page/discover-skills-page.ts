import { Component } from '@angular/core';
import { SearchHeroSection } from '../../components/discovery-skills-page/search-hero-section/search-hero-section';
import { FilterSearch } from '../../components/discovery-skills-page/filter-search/filter-search';
import { SkillsResultsSection } from '../../components/discovery-skills-page/skills-results-section/skills-results-section';

@Component({
  selector: 'app-discover-skills-page',
  imports: [SearchHeroSection, FilterSearch, SkillsResultsSection],
  templateUrl: './discover-skills-page.html',
  styleUrl: './discover-skills-page.css',
})
export class DiscoverSkillsPage {}
