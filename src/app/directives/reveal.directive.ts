import { Directive, ElementRef, OnInit, OnDestroy, Input } from '@angular/core';

@Directive({ selector: '[reveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() revealDelay = 0;
  private observer!: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.el.nativeElement.classList.add('reveal');
    this.observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), this.revealDelay);
          this.observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() { this.observer.disconnect(); }
}

