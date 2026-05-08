import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, Project } from '../../data/portfolio.service';
import { ProjectDetailComponent } from '../project-detail/project-detail.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectDetailComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects: Project[];
  selectedProject: Project | null = null;

  constructor(private data: PortfolioService) {
    this.projects = data.projects;
  }

  openDetail(project: Project) {
    if (project.detail) {
      this.selectedProject = project;
    }
  }

  closeDetail() {
    this.selectedProject = null;
  }
}
