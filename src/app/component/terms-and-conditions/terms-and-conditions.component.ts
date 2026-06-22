import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-terms-and-conditions',
  standalone: true,
  imports: [CommonModule], // Add CommonModule to use directives like *ngIf
  templateUrl: './terms-and-conditions.component.html',
  styleUrls: ['./terms-and-conditions.component.scss'],
})
export class TermsAndConditionsComponent {
  isChecked = false;

  constructor(private router: Router) {}

  onCheckboxChange(event: Event) {
    this.isChecked = (event.target as HTMLInputElement).checked;
  }

  nextPage() {
    if (this.isChecked) {
      this.router.navigate(['/register']); // Replace with actual route
    }
  }

  backPage() {
    this.router.navigate(['/login']); // Replace with actual route
  }
}
