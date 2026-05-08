import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../data/portfolio.service';

@Component({
  selector: 'app-ai-workflow',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-workflow.component.html',
  styleUrl: './ai-workflow.component.scss'
})
export class AiWorkflowComponent {
  cards: any[];
  constructor(private data: PortfolioService) {
    this.cards = data.aiCards;
  }
}
