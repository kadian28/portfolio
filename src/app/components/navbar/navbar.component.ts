import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  scrolled = false;
  menuOpen = false;
  activeSection = 'hero';
  isDark = true;

  navLinks = [
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#ai-workflow', label: 'AI Workflow' },
    { href: '#about', label: 'About' },
    // { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 50;
    this.updateActiveSection();
  }

  ngOnInit() {
    const saved = localStorage.getItem('theme');
    this.isDark = saved !== 'light';
    document.documentElement.setAttribute('data-theme', this.isDark ? '' : 'light');
    this.updateActiveSection();
  }

  updateActiveSection() {
    const sections = [
      'hero',
      'about',
      'skills',
      'experience',
      'ai-workflow',
      'projects',
      'education',
      'contact',
    ];
    for (const id of [...sections].reverse()) {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 100) {
        this.activeSection = id;
        break;
      }
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    document.documentElement.setAttribute('data-theme', this.isDark ? '' : 'light');
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
  }
  closeMenu() {
    this.menuOpen = false;
  }

  scrollTo(href: string) {
    document
      .getElementById(href.replace('#', ''))
      ?.scrollIntoView({ behavior: 'smooth' });
    this.closeMenu();
  }
}
