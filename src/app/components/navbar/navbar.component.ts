import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  scrolled = false;
  menuOpen = false;
  activeSection = 'hero';

  navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#ai-workflow', label: 'AI Workflow' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 50;
    this.updateActiveSection();
  }

  ngOnInit() { this.updateActiveSection(); }

  updateActiveSection() {
    const sections = ['hero','about','skills','experience','ai-workflow','projects','education','contact'];
    for (const id of [...sections].reverse()) {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 100) { this.activeSection = id; break; }
    }
  }

  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }

  scrollTo(href: string) {
    document.getElementById(href.replace('#',''))?.scrollIntoView({ behavior: 'smooth' });
    this.closeMenu();
  }
}
