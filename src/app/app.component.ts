import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { interval } from 'rxjs';

interface Reminder {
  text: string;
  time: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  liveTime = new Date();
  fastMode = false;

  reminderText = '';
  reminderTime = '';
  reminders: Reminder[] = [];

  ngOnInit() {
    interval(1000).subscribe(() => {
      if (this.fastMode) {
        this.liveTime = new Date(this.liveTime.getTime() + 60000);
      } else {
        this.liveTime = new Date();
      }
      this.checkReminders();
    });
  }

  toggleFastTime() {
    this.fastMode = !this.fastMode;
  }

  addReminder() {
    if (!this.reminderText || !this.reminderTime) return;

    this.reminders.push({
      text: this.reminderText,
      time: this.reminderTime,
      completed: false
    });

    this.reminderText = '';
    this.reminderTime = '';
  }

  checkReminders() {
    const now =
      this.liveTime.getHours().toString().padStart(2, '0') + ':' +
      this.liveTime.getMinutes().toString().padStart(2, '0');

    this.reminders.forEach(r => {
      if (now >= r.time) {
        r.completed = true;
      }
    });
  }
}
