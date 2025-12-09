# Frontend Mentor - Conference ticket generator solution

This is a solution to the [Conference ticket generator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/conference-ticket-generator-oq5gFIU12w). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Overview

### The challenge

Users should be able to:

- Complete the form with their details
- Receive form validation messages if:
  - Any field is missed
  - The email address is not formatted correctly
  - The avatar upload is too big or the wrong image format
- Complete the form only using their keyboard
- Have inputs, form field hints, and error messages announced on their screen reader
- See the generated conference ticket when they successfully submit the form
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Links

[![FrontendMentor](https://img.shields.io/badge/-Frontend%20Mentor-05122A?style=flat&logo=FrontEndMentor&logoColor=63D9F9)](https://www.frontendmentor.io/solutions/responsive-conference-ticket-generator-with-javascript-v4CMB1wZmt) [![Netlify](https://img.shields.io/badge/Netlify-%23000000.svg?style=flat&logo=netlify&logoColor=#00C7B7)](https://conference-ticket-generator-vm.netlify.app/)

## My process

### Built with

- [x] Semantic HTML5 markup
- [x] Flexbox
- [x] CSS Grid
- [x] [Sass](https://sass-lang.com/)
- [x] Mobile-first workflow
- [x] JavaScript
- [x] [Vite](https://vitejs.dev/)
- [x] [pnpm](https://pnpm.io/)

### What I learned

This project taught me several crucial frontend development concepts that significantly improved my coding skills:

**File handling:** I learned how to properly handle file uploads using `URL.createObjectURL()` and the importance of memory management with `URL.revokeObjectURL()` to prevent memory leaks.

**Form validation:** Building a flexible validation system with reusable functions was a game-changer for code organization.

**Regular expressions:** Creating robust regex patterns for email and GitHub username validation taught me the importance of comprehensive input validation.

```js
const isEmailValid = (email) => {
  const emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return email && emailRegExp.test(email);
};

const isGitHubUsernameValid = (username) => {
  const githubUsernameRegExp =
    /^(?!.*--)[a-zA-Z0-9_]([a-zA-Z0-9_-]{0,37}[a-zA-Z0-9_])?$/;
  return username && githubUsernameRegExp.test(username);
};
```

**ES6 modules and asset management:** Using ES6 modules for better code organization and importing SVG assets directly in JavaScript streamlined the development process.

```js
import uploadIcon from './assets/icons/icon-upload.svg';
```

## Author

- Frontend Mentor - [@ValeriaMontoya](https://www.frontendmentor.io/profile/ValeriaMontoya)
- Twitter - [@val_smf](https://twitter.com/val_smf)
