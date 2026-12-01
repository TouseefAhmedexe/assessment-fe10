# FE10 - React Events and Form Handling

## Task Overview

This project is part of the Bloomrix Software Engineering internship program under the React JS module. The task covers React event handling and form management using controlled components.

**Topics covered:**
- React event handling and synthetic events
- Handling click, change, and submit events
- Passing arguments to event handlers
- Preventing default browser behavior
- Controlled components and managing input fields using state
- Text inputs, textareas, select dropdowns, checkboxes, and radio buttons
- Form submission and form reset
- Basic client-side validation and displaying validation errors

---

## Assignment

Build a complete employee registration form using React with the following requirements:

- Fields for employee name, email, mobile, department, designation, and joining date
- Gender selection using radio buttons
- Skills selection using checkboxes
- Department selection using a dropdown
- All inputs managed as controlled components using React state
- Form validation with field-level error messages
- Email format validation and mobile number validation
- Success message displayed after a valid submission
- Form resets after successful submission
- Submitted records displayed in a table
- Edit and delete functionality for each record

---

## Technology Used

- **React** (v19) — UI library
- **Vite** (v6) — development build tool
- **JavaScript (ES6+)**
- **CSS** — custom styling, no external UI library

---

## Project Structure

```
assessment-fe10/
├── public/
├── src/
│   ├── components/
│   │   ├── EmployeeForm.jsx
│   │   └── EmployeeTable.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

- **App.jsx** — root component; holds the employees array in state and passes handlers down as props
- **EmployeeForm.jsx** — controlled form with all input fields, validation logic, and edit/add mode switching
- **EmployeeTable.jsx** — displays submitted employee records with Edit and Delete actions

---

## How to Run

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Commit History

| Commit | Description |
|--------|-------------|
| init | Scaffold React app with Vite |
| commit 1 | Clean project scaffold |
| commit 2 | EmployeeForm with all fields and controlled state |
| commit 3 | Form validation with field-level error messages |
| commit 4 | Form submission, success message, and form reset |
| commit 5 | EmployeeTable with delete functionality |
| commit 6 | Edit pre-fills form, Update replaces record in state |
