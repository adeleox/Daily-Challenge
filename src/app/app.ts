import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ChallengeOfDayComponent } from './challenge-of-day/challenge-of-day.component';
import { ChallengeHistoryComponent } from './challenge-history/challenge-history.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ChallengeOfDayComponent,
    ChallengeHistoryComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Daily Challenge';
}
