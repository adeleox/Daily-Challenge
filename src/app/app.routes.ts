import { Routes } from '@angular/router';
import { ChallengeOfDayComponent } from './challenge-of-day/challenge-of-day.component';
import { ChallengeHistoryComponent } from './challenge-history/challenge-history.component';



export const routes: Routes = [
  { path: '', redirectTo: '/today', pathMatch: 'full' },
  { path: 'today', component: ChallengeOfDayComponent },
  { path: 'history', component: ChallengeHistoryComponent }
];
