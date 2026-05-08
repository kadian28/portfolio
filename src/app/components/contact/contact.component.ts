import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contacts = [
    { icon: 'fas fa-envelope', label: 'Email', value: 'rohankadian28@gmail.com', href: 'mailto:rohankadian28@gmail.com' },
    { icon: 'fas fa-phone', label: 'Phone', value: '+91 70155 57377', href: 'tel:+917015557377' },
    { icon: 'fab fa-linkedin-in', label: 'LinkedIn', value: 'rohan-kadian', href: 'https://linkedin.com/in/rohan-kadian-78a69b159' },
    { icon: 'fas fa-map-marker-alt', label: 'Location', value: 'Noida, India', href: null },
  ];
}
