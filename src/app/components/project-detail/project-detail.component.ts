import {
  Component, Input, Output, EventEmitter,
  OnInit, OnDestroy, AfterViewInit, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project, ProjectDetailData } from '../../data/portfolio.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss'
})
export class ProjectDetailComponent implements OnInit, OnDestroy, AfterViewInit {
  @Input() project!: Project;
  @Output() closed = new EventEmitter<void>();

  isVisible = false;
  displayedValues: string[] = [];

  private keyHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') this.close();
  };

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    document.addEventListener('keydown', this.keyHandler);
    document.body.style.overflow = 'hidden';
    if (this.detail) {
      this.displayedValues = this.detail.metrics.map(() => '0');
    }
  }

  ngAfterViewInit() {
    requestAnimationFrame(() => {
      this.isVisible = true;
      this.cdr.detectChanges();
      setTimeout(() => this.animateCounters(), 300);
    });
  }

  ngOnDestroy() {
    document.removeEventListener('keydown', this.keyHandler);
    document.body.style.overflow = '';
  }

  close() {
    this.isVisible = false;
    this.cdr.detectChanges();
    setTimeout(() => this.closed.emit(), 350);
  }

  onBackdropClick(e: MouseEvent) {
    if ((e.target as HTMLElement).classList.contains('detail-backdrop')) {
      this.close();
    }
  }

  get detail(): ProjectDetailData | undefined {
    return this.project.detail;
  }

  private animateCounters() {
    if (!this.detail) return;

    this.detail.metrics.forEach((m, i) => {
      // Try to find a leading or trailing number to animate
      const match = m.value.match(/^(\D*)(\d+)(\D*)$/);
      if (!match) {
        // Non-numeric value (e.g. "Real-time") — just show it after a small delay
        setTimeout(() => {
          this.displayedValues[i] = m.value;
          this.cdr.detectChanges();
        }, 400 + i * 150);
        return;
      }

      const prefix = match[1];
      const target = parseInt(match[2], 10);
      const suffix = match[3];
      const delay = 150 + i * 150;
      const duration = 1200;

      setTimeout(() => {
        const startTime = performance.now();
        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
          const current = Math.round(eased * target);
          this.displayedValues[i] = prefix + current + suffix;
          this.cdr.detectChanges();
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, delay);
    });
  }
}
