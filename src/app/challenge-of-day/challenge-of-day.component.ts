import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChallengeService, DailyTask } from '../challenge.service';

@Component({
  selector: 'app-challenge-of-day',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="challenge-container">
      <h2>Today's Daily Checklist</h2>
      <p>Mark each task as completed as you go!</p>

      <ul>
        <li *ngFor="let task of challenges">
          <label>
            <input type="checkbox" [checked]="task.completed" (change)="toggleTask(task)" />
            <span [class.completed]="task.completed">{{ task.text }}</span>
          </label>
        </li>
      </ul>

      <div class="summary">Completed  : {{ completedCount }} / {{ challenges.length }}</div>
    </div>
  `,
  styles: [
    `
      .challenge-container {
        padding: 20px;
        max-width: 600px;
        margin: 0 auto;
        background: #fafafa;
        border-radius: 8px;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
      }
      ul {
        list-style: none;
        padding: 0;
      }
      li {
        margin: 10px 0;
        background: white;
        padding: 10px;
        border-radius: 6px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        display: flex;
        align-items: center;
      }
      label {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        cursor: pointer;
      }
      input[type='checkbox'] {
        transform: scale(1.3);
        accent-color: #4caf50;
      }
      .completed {
        text-decoration: line-through;
        color: gray;
      }
      .summary {
        margin-top: 15px;
        font-weight: bold;
        color: #2c3e50;
        text-align: center;
      }
      h2 {
        color: #333;
        text-align: center;
      }
    `,
  ],
})
export class ChallengeOfDayComponent implements OnInit {
  challenges: DailyTask[] = [];

  constructor(private challengeService: ChallengeService) {}

  ngOnInit() {
    this.loadChallenges();
  }

  loadChallenges() {
    this.challenges = this.challengeService.getTodayChallenges();
  }

  toggleTask(task: DailyTask) {
    if (task.completed) {
      this.challengeService.uncompleteChallenge(task.text);
    } else {
      this.challengeService.completeChallenge(task.text);
    }
    this.loadChallenges();
  }

  get completedCount(): number {
    return this.challenges.filter((t) => t.completed).length;
  }
}
