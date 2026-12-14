# Tech Quiz – Core CS Practice Platform

A front-end web app for practising Data Structures & Algorithms, DBMS and Operating Systems through timed quizzes.

## Features

- 570 questions across 38 topics (DSA: 14, DBMS: 12, OS: 12), with Easy, Medium and Hard levels
- Topic quizzes of 15 questions, shuffled on every attempt
- 25-question subject final quiz (8 Easy, 9 Medium, 8 Hard) covering every topic
- One minute per question, question palette, mark for review and auto-submit
- Result page with score, accuracy and answer explanations
- Dashboard with score trend, subject and difficulty charts
- Quiz history with search and CSV export
- Question bookmarks, local leaderboard and user profile
- Sign up and log in with salted PBKDF2 password hashing

## Tech Stack

- HTML, CSS, JavaScript
- Chart.js (via CDN)
- Web Storage (`localStorage`) and Web Crypto API

## Getting Started

1. Clone or download the project.
2. Open the folder in VS Code.
3. Start `index.html` with the Live Server extension.
4. Create an account and pick a subject.

An internet connection is needed for the dashboard charts.

## Project Structure

```
Quiz Project/
├── index.html          # Home page and subject selection
├── level.html          # Topic selection
├── quiz.html           # Quiz screen
├── logic.js            # Timer, scoring and result
├── question-bank.js    # Questions and explanations
├── signup.html         # Sign-up page
├── login.html          # Login page
├── auth.js             # Sign-up and login form handling
├── account.js          # Accounts and browser storage
├── dashboard.html      # Performance dashboard
├── dashboard.js        # Chart logic
├── history.html        # Attempt history and CSV export
├── progress.html       # Redirects to the dashboard
├── bookmarks.html      # Saved questions page
├── bookmarks.js
├── leaderboard.html    # Local leaderboard page
├── leaderboard.js
├── profile.html        # User profile page
├── profile.js
├── rulespage.html      # Rules and instructions
├── nav.js              # Sidebar navigation
├── style.css           # Styling
└── README.md
```

## Limitations

This is a front-end-only learning project. All data is stored in the browser, so it does not sync across devices and can be edited or deleted by the user. The login is not suitable for real-world authentication. The leaderboard only includes accounts created in the same browser.

## Future Improvements

- Backend with a database and server-side authentication
- Global leaderboard

## Checkout the website
TECH QUIZ WEBSITE : https://asthatapriya.github.io/Tech-Quiz-Website/
