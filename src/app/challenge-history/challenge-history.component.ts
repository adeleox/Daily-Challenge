import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChallengeService } from '../challenge.service';

@Component({
  selector: 'app-challenge-history',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="history-container">
      <h2>Challenge History</h2>
      <div class="history-list">
        <div *ngFor="let challenge of history" class="history-item">
          <div class="date">{{ challenge.date | date:'mediumDate' }}</div>
          <div class="text">{{ challenge.text }}</div>
          <div class="status" [class.completed]="challenge.completed">
            {{ challenge.completed ? 'Completed' : 'Not completed' }}
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .history-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    .history-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .history-item {
      display: grid;
      grid-template-columns: 150px 1fr 120px;
      padding: 15px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .completed {
      color: #4CAF50;
    }
    .status {
      text-align: right;
    }
    h2 {
      color: #333;
    }
  `]
})
export class ChallengeHistoryComponent {
  history: any[] = [];

  constructor(private challengeService: ChallengeService) {
        this.history = this.challengeService.getChallengeHistory();
  }

}
