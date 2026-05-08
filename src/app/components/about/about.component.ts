import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {
  stats = [
    { count: 3, suffix: '+', label: 'Years Experience' },
    { count: 40, suffix: '%', label: 'Performance Boost' },
    { count: 25, suffix: '%', label: 'Faster APIs' },
    { count: 3, suffix: '', label: 'Angular Portals Built' },
  ];
  displayCounts = [0, 0, 0, 0];

  ngOnInit() {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        this.animateCounters();
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    setTimeout(() => {
      const el = document.querySelector('.about-stats');
      if (el) observer.observe(el);
    }, 500);
  }

  animateCounters() {
    this.stats.forEach((stat, i) => {
      const start = performance.now();
      const update = (now: number) => {
        const progress = Math.min((now - start) / 2000, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        this.displayCounts[i] = Math.floor(eased * stat.count);
        if (progress < 1) requestAnimationFrame(update);
        else this.displayCounts[i] = stat.count;
      };
      requestAnimationFrame(update);
    });
  }
}
