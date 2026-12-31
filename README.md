# Student Registration Form

A registration form built with React as a course assignment. It collects a student's details, checks them, and shows a summary once everything is valid.

![The registration form filled in](docs/form.png)

## Features

- Text, email, phone and date fields, plus radio buttons, a dropdown and checkboxes
- An error message under each field that is missing or invalid, cleared as soon as the user edits it
- Checks for email format, a phone number of 7 to 15 digits, and a date of birth that isn't in the future
- A summary of the submitted details below the form

The form runs entirely in the browser. Nothing is saved or sent to a server.

## Built with

React 19, Vite and plain CSS.

## Getting started

You need a recent version of [Node.js](https://nodejs.org).

```bash
git clone https://github.com/AryanThapa7/react.git
cd react
npm install
npm run dev
```

Vite prints a local address to open in your browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production into `dist` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Where things are

- `src/App.jsx` holds the form, its state and the validation rules
- `src/index.css` holds the styles
