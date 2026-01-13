import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  editMode = false;

  user = {
    username: 'santiago.dev',
    email: 'santiago@email.com',
    credits: 24,
    skillsOffered: ['Angular', 'Spring Boot', 'UI/UX'],
    skillsLearned: ['Docker', 'Kubernetes'],
  };

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  saveChanges() {
    // 🔗 aquí luego conectas con backend
    this.editMode = false;
  }
}
