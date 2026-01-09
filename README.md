* Angular Reminder Application
-> Description

This is a Reminder Application built using Angular (Standalone Components) and RxJS.
The app displays a live running clock, allows users to add reminders with a specific time, and automatically marks reminders as completed once the time is crossed.

The UI is inspired by the provided illustrative image, while maintaining the same required functionality.

-> Technologies Used

Angular (Standalone Components)

RxJS

HTML

CSS

TypeScript

-> Features

Live running time display

Fast time simulation (1 minute = 1 second on click)

Add reminders using a button

Set reminder time using time picker (clock icon)

Automatically strike-through reminders when time is crossed

Clean, mobile-style UI

 Installation & Run Instructions
Prerequisites

Node.js (v16+ recommended)

Angular CLI

Steps
npm install -g @angular/cli
ng new reminder-app
cd reminder-app
ng serve


Open in browser:

http://localhost:4200

 Project Structure
src/
 ├── app/
 │   ├── app.component.ts
 │   ├── app.component.html
 │   └── app.component.css
 ├── main.ts
 ├── index.html
 └── styles.css

 Notes
Server-Side Rendering (SSR) is intentionally disabled as the requirement is client-side real-time interaction.

RxJS interval() is used for time simulation and updates.

 Author

Saveri Gavvala

 This README is professional, simple, and assignment-safe.