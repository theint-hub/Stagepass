# Stagepass

A responsive one-page landing site for **Stagepass**, a fictional platform for fan meetups, concerts and fan club events. This is a practice project made to learn React and Tailwind CSS.

**Live demo:** https://stagepass-app.netlify.app

## Features

- Responsive, mobile-first layout for phone, tablet and desktop
- Navigation bar with a full-width mobile menu and smooth scrolling to each section
- **Events** section with filters: type buttons, city, month and search by name or venue, plus a live result count and an empty state
- **Pricing** section with a Monthly / Yearly toggle that changes the prices
- **FAQ** accordion where each question opens and closes on its own
- **Newsletter** form with email validation and an error message
- Hover and press effects on cards and buttons
- Sections: Hero, Events, Features, Fan voices, Pricing, FAQ, Newsletter and Footer
- Accessibility basics: labelled form fields, `aria-expanded`, `aria-pressed` and `aria-invalid`, and hidden decorative icons

## Built with

- [React](Vite)
- [Tailwind CSS]
- Font Awesome

## Run it locally

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

## What I learned

- Building a page from small components and passing data with props
- Managing state with `useState`: menu, FAQ items, pricing toggle, form and filters
- Rendering lists from data with `.map()` and narrowing them with `.filter()`
- Controlled inputs and form validation
- Mobile-first responsive design with Tailwind breakpoints
- Deploying a Vite app and fixing a wrong `base` path

## Author

[theint-hub](https://github.com/theint-hub)
