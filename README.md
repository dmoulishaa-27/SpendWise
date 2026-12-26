# SpendWise – Personal Expense Tracker for Students

A clean, beginner-friendly web application built with **HTML, CSS, Basic JavaScript, and LocalStorage** to help college students track daily expenses, manage monthly budgets, and monitor spending habits.

> **Problem Statement:** *Students lack a simple way to track daily expenses, manage budgets, and monitor spending habits.*

---

## Key Features

- **Dashboard Overview**
  - Displays **Total Balance**, **Total Income**, **Total Spent**, and **Monthly Budget** remaining.
  - Shows recent expenses, budget usage progress bar, top spending insight, and top savings goal.
- **Expense Management (`Expenses` Tab)**
  - Add, edit, and delete daily expenses with title, amount, category (`Food`, `Transportation`, `Shopping`, `Education`, `Entertainment`, `Hostel/Rent`, `Other`), payment mode (`UPI`, `Cash`, `Card`), date, and notes.
  - Includes **1-click quick campus presets**, search by name, filter by category & date, sort by highest/lowest amount, and **Export CSV**.
- **Income Tracking (`Income` Tab)**
  - Log allowances, pocket money, scholarships, and other income sources with full income history.
- **Budget Management (`Budgets` Tab)**
  - Set and update a monthly budget limit.
  - Automatic **75% warning banner**, **over-budget alert**, category-wise spending bars, and a **50 / 30 / 20 Student Budget Rule** guide.
- **Spending Habits, Goals & Bills (`Goals & Bills` Tab)**
  - Automatic **Highest Spending Category** insight and **Payment Mode Split** (`UPI`, `Cash`, `Card`).
  - Create and track **Savings Goals** with progress bars and `+ ₹500` quick updates.
  - Add **Recurring Bill Reminders** (Hostel Wi-Fi, Bus Pass, Mess Fee) with 1-click **Mark Paid**.
- **Light & Dark Mode + Data Persistence**
  - All records stay saved in the browser using `localStorage`, with a Light/Dark theme toggle and a **Reset** button to restore starter sample data.

---

## Tech Stack

- **HTML5** — Semantic structure (`index.html`)
- **CSS3** — Responsive layout, Flexbox, CSS Grid, CSS variables for Light/Dark mode (`style.css`)
- **Basic Vanilla JavaScript** — Plain functions, `for` loops, `if/else`, DOM manipulation, and `localStorage` (`script.js`)

---

## Project Structure

```text
SpendWise/
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/dmoulishaa-27/SpendWise.git
   ```
2. Open the folder and double-click `index.html` in any browser, **or** run a local server:
   ```bash
   python3 -m http.server 4174
   ```
   Then open `http://127.0.0.1:4174/` in your browser.
