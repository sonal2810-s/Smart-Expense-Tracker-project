# Capstone Project Report

## Title Page

**Title:** SMART EXPENSE TRACKER

**Student Name:** Sonal

**Roll No:** 171

**Group No:** 39

**Institute Name:** IIT Patna

**Date:** October 30, 2023

---

## Declaration

I hereby declare that this submission is my own work and that, to the best of our knowledge and belief, it contains no material previously published or written by another person nor material which to a substantial extent has been accepted for the award of any other degree or diploma of the university or other institute of higher learning, except where due acknowledgment has been made in the text.

**Sonal**  
Roll No: 171  
Date: October 30, 2023

---

## Summary of the Project

Building the Smart Expense Tracker was an exciting journey for me. It's a responsive web app I created to help people keep track of their daily and monthly expenses in a simple, visual way. For now, this is just the frontend built with HTML, CSS, JavaScript, and Bootstrap, featuring sections for the Dashboard, adding expenses, viewing expenses, reports, and settings. I even got some help from Blackbox AI to generate code, fix bugs, and make things run smoother. The app lets users log expenses, set budgets, see charts of their spending, and switch between light and dark modes for better usability. My goal was to make personal finance easier and more insightful, so users can spot patterns and make smarter decisions. Soon, we'll integrate a backend with Python and a database to make it a full functional website. In this report, I'll walk you through what I aimed to achieve, how I designed and built it, the hurdles I faced, and what I think could come next.

---

## Chapter 1: Introduction

### 1.1 Purpose and Objectives

When I started this project, I wanted to create something that could really help people take charge of their money. The Smart Expense Tracker is all about giving users an easy way to track and understand their spending. In today's world, where everything is digital, having a simple tool for managing finances feels essential. My main goals were to make it straightforward for folks to log their expenses, see them in charts, and get some smart tips on budgeting. Specifically, I aimed to:

- Help users easily add, sort, and keep an eye on their daily and monthly costs.
- Show spending data visually with charts and reports to make decisions clearer.
- Add features like budget alerts and insights to encourage better money habits.
- Make sure the app works great on any device, with options like light and dark modes for comfort.

### 1.2 Scope of the Project

I kept things focused on the frontend since that's where the user interaction happens. This is a web app built with just the basics—no backend needed for now. Users can add expenses, view lists, generate reports, and tweak settings. Everything saves locally in the browser, so it's perfect for personal use without worrying about servers. Soon, we'll integrate a Python backend with a database to make it a full functional website. I concentrated on making it responsive, interactive, and polished, using AI to help refine the code and make it run smoothly.

### 1.3 Significance

This project shows how web tech can make personal finance tools more approachable. It was a great way for me to explore how AI can speed up coding and fix issues quickly. By focusing on user-friendly design and accessibility, I hope it inspires other similar apps. Plus, it was a fun learning experience in blending creativity with tech.

---

## Chapter 2: Project Details

### 2.1 Design

Designing the Smart Expense Tracker was one of my favorite parts. I started by sketching out wireframes for the main pages: the Dashboard, Add Expense, Expenses List, Reports, and Settings. I added a sidebar for easy navigation and a header with the app title and a toggle for dark mode. To make it look modern, I used glassmorphism effects in CSS, paired with Bootstrap's grid for responsiveness. I picked colors carefully to ensure good contrast for accessibility, with separate themes for light and dark modes. Font Awesome icons added that extra polish.

The app is built with multiple HTML files connected by navigation, sharing CSS and JS files for consistency. The Dashboard is the heart of it, showing stats, charts, and tips. I made sure forms for expenses and budgets had validation to avoid mistakes.

### 2.2 Tools and Technologies

I chose tools that fit the job perfectly:

- **HTML5:** To structure the pages cleanly.
- **CSS3:** For styling, themes, and making it responsive.
- **JavaScript (ES6+):** To handle all the dynamic stuff, like events and data.
- **Bootstrap 5:** For grids, components, and keeping things mobile-friendly.
- **Chart.js:** To create those interactive charts on the Dashboard and Reports.
- **Font Awesome:** For nice, scalable icons.
- **Google Fonts (Poppins):** To make the text easy to read.
- **Blackbox AI:** My go-to for quick code ideas, fixing bugs, and performance tweaks.

### 2.3 Implementation

I built this step by step, starting with HTML, then adding styles and scripts. Data saves locally in the browser using localStorage—no need for a server. The key JS files are:

- `app.js`: Manages themes and the sidebar.
- `dashboard.js`: Handles stats, charts, and insights.
- `expenses.js`: For listing, editing, and deleting expenses.
- `reports.js`: Creates reports and filters.
- `settings.js`: For user prefs and exporting data.

Blackbox AI was a lifesaver here. It helped me write initial code, optimize for different screens, and debug JS issues. For example, it fine-tuned the charts and made sure they worked across browsers.

### 2.4 Challenges

Not everything went smoothly. Making sure the app looked good on all devices was tricky, and getting the charts just right took some effort. Handling data without a backend meant careful syncing with local storage, which led to a lot of testing. I also had to balance pretty design with fast performance, tweaking CSS and scripts. AI gave me quick fixes, but I always double-checked manually to make sure it was solid.

---

## Chapter 3: Conclusion and Future Work

### 3.1 Conclusion

I'm really proud of what I built with the Smart Expense Tracker. It shows how web technologies can create something useful and user-focused for managing money. By mixing responsive design, cool charts, and AI help, I hit my goals of making finance tracking easier and more visual. The app highlights how frontend tools can build scalable apps quickly, with a focus on accessibility and modern looks. This whole project was a fantastic learning curve for me in coding and design, and I think it adds something valuable to the world of personal finance apps.

### 3.2 Future Work

The app works well as it is, but there's always room to grow. Soon, we'll add a database and use Python for the backend to make it a full functional website. I'd love to add multi-user features and cloud syncing. Imagine pulling in expenses automatically from bank APIs or using machine learning for smart budget suggestions. A mobile version with React Native could make it even handier. Better security with encryption and real user feedback would polish it further. I'm excited to see where this could go next.(This is just an idea. We do not have enough knowledge to make it work but maybe in future we can.)


---

## References

1. Bootstrap Documentation. (2024). *Bootstrap 5*. Retrieved from https://getbootstrap.com/docs/5.3/
2. Chart.js Documentation. (2024). *Chart.js*. Retrieved from https://www.chartjs.org/docs/latest/
3. Font Awesome. (2024). *Font Awesome Icons*. Retrieved from https://fontawesome.com/
4. Google Fonts. (2024). *Poppins Font*. Retrieved from https://fonts.google.com/specimen/Poppins
5. MDN Web Docs. (2024). *Web Technologies*. Retrieved from https://developer.mozilla.org/
6. Blackbox AI. (2024). *AI-Assisted Coding Tool*. Retrieved from https://www.blackbox.ai/

---

*End of Report*
