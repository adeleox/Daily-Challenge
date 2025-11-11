import { Injectable } from '@angular/core';

export interface DailyTask {
  date: Date;
  text: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ChallengeService {
  private challenges: DailyTask[] = [];
  private dailyChallenges = [
    'Write 3 things you are grateful for',
    'Do 10 minutes of meditation',
    'Take a 15-minute walk',
    'Learn something new today',
    'Compliment someone',
    'Read for 20 minutes',
    'Do 20 push-ups',
  ];

  constructor() {
    this.initTodayChallenges();
  }

  /** יוצר משימות חדשות לתאריך הנוכחי אם לא קיימות כבר */
  private initTodayChallenges() {
    const today = new Date();

    const existing = this.challenges.filter((c) => this.isSameDay(c.date, today));
    if (existing.length > 0) return;

    this.dailyChallenges.forEach((task) => {
      this.challenges.push({
        date: today,
        text: task,
        completed: false,
      });
    });
  }

  private isSameDay(date1: Date, date2: Date): boolean {
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  }

  /** החזרת רשימת המשימות של היום */
  getTodayChallenges(): DailyTask[] {
    const today = new Date();
    return this.challenges.filter((c) => this.isSameDay(c.date, today));
  }

  /** סימון משימה כבוצעה */
  completeChallenge(taskText: string) {
    const today = new Date();
    const challenge = this.challenges.find(
      (c) => this.isSameDay(c.date, today) && c.text === taskText
    );
    if (challenge) {
      challenge.completed = true;
    }
  }

  /** ביטול ביצוע (לא חובה) */
  uncompleteChallenge(taskText: string) {
    const today = new Date();
    const challenge = this.challenges.find(
      (c) => this.isSameDay(c.date, today) && c.text === taskText
    );
    if (challenge) {
      challenge.completed = false;
    }
  }

  /** היסטוריית משימות קודמות */
  getChallengeHistory(): DailyTask[] {
    return [...this.challenges].sort((a, b) => b.date.getTime() - a.date.getTime());
  }
}
