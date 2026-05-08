import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  typedText = '';
  showCursor = true;
  private titles = [
    'MEAN Stack Developer',
    'Angular 19 Specialist',
    'Node.js Architect',
    'AI-Augmented Developer',
    'Full Stack Engineer',
    'Software Innovator',
  ];

  private titleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typeTimer: any;
  private particles: any[] = [];
  private animFrame: any;
  private mouse = { x: null as number | null, y: null as number | null };

  ngOnInit() {
    this.type();
  }

  ngAfterViewInit() {
    this.initParticles();
  }

  ngOnDestroy() {
    clearTimeout(this.typeTimer);
    cancelAnimationFrame(this.animFrame);
  }

  private type() {
    const current = this.titles[this.titleIndex];
    this.typedText = this.isDeleting
      ? current.substring(0, this.charIndex - 1)
      : current.substring(0, this.charIndex + 1);
    this.isDeleting ? this.charIndex-- : this.charIndex++;

    let speed = this.isDeleting ? 40 : 80;
    if (!this.isDeleting && this.charIndex === current.length) {
      speed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.titleIndex = (this.titleIndex + 1) % this.titles.length;
      speed = 400;
    }
    this.typeTimer = setTimeout(() => this.type(), speed);
  }

  private initParticles() {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d')!;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    canvas.addEventListener('mousemove', (e) => {
      this.mouse.x = e.x;
      this.mouse.y = e.y;
    });
    canvas.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });

    const createParticles = () => {
      this.particles = [];
      const count = Math.min(
        Math.floor((canvas.width * canvas.height) / 11000),
        130,
      );
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.7,
          speedY: (Math.random() - 0.5) * 0.7,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
    };
    createParticles();
    window.addEventListener('resize', createParticles);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (this.mouse.x !== null && this.mouse.y !== null) {
          const dx = p.x - this.mouse.x,
            dy = p.y - this.mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const f = (150 - dist) / 150;
            p.x += dx * f * 0.02;
            p.y += dy * f * 0.02;
          }
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,102,241,${p.opacity})`;
        ctx.fill();
      });
      for (let i = 0; i < this.particles.length; i++) {
        for (let j = i + 1; j < this.particles.length; j++) {
          const dx = this.particles[i].x - this.particles[j].x;
          const dy = this.particles[i].y - this.particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99,102,241,${(1 - dist / 120) * 0.12})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(this.particles[i].x, this.particles[i].y);
            ctx.lineTo(this.particles[j].x, this.particles[j].y);
            ctx.stroke();
          }
        }
      }
      this.animFrame = requestAnimationFrame(animate);
    };
    animate();
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
