import { Component, AfterViewInit } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { AiWorkflowComponent } from './components/ai-workflow/ai-workflow.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { EducationComponent } from './components/education/education.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    AiWorkflowComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <app-navbar></app-navbar>
    <app-hero></app-hero>
    <app-projects></app-projects>
        <app-experience></app-experience>
    <app-skills></app-skills>
    <app-ai-workflow></app-ai-workflow>
    <app-about></app-about>
    <app-education></app-education>
    <app-contact></app-contact>
    <app-footer></app-footer>
  `,
  styles: [],
})
export class AppComponent implements AfterViewInit {
  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    // Observe all .reveal elements after a tick to let Angular render
    setTimeout(() => {
      document
        .querySelectorAll('.reveal')
        .forEach((el) => observer.observe(el));
    }, 100);

    // Re-observe on route/view changes using MutationObserver
    const mutObs = new MutationObserver(() => {
      document
        .querySelectorAll('.reveal:not(.visible)')
        .forEach((el) => observer.observe(el));
    });
    mutObs.observe(document.body, { childList: true, subtree: true });
  }
}
