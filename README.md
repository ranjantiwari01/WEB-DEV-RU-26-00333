<div align="center">
  <img src="assets/cover.svg" alt="Web Development Practical Record · Ranjan Kumar" width="100%">
</div>

# Web Development Practical Record

A first-semester collection by **Ranjan Kumar**, B.Tech Computer Science & Engineering (AI & ML), Rungta International Skills University.

Five practicals trace the course from a personal introduction to a complete student portfolio.

[Practical index](#practical-index) · [Portfolio](#the-portfolio) · [Getting started](#getting-started) · [File guide](#file-guide)

## Practical index

| Unit | Practical | Main topics | View |
| :--- | :--- | :--- | :--- |
| 01 | My Introduction Page | HTML headings, lists, images and links | [Page](Unit-1/index.html) · [Output](Unit-1/Output_Screenshot.png) |
| 02 | Student Registration | Form controls, validation and tables | [Page](Unit-2/registration.html) · [Output](Unit-2/Output_Screenshot.png) |
| 03 | My College Webpage | CSS layout, navigation and course boxes | [Page](Unit-3/index.html) · [Output](Unit-3/Output_Screenshot.png) |
| 04 | Simple Calculator | JavaScript events and arithmetic | [Page](Unit-4/index.html) · [Output](Unit-4/Output_Screenshot.png) |
| 05 | Personal Portfolio | Responsive sections, project notes and JSON | [Page](portfolio/index.html) · [Output](portfolio/Output_Screenshot.png) |

## The portfolio

The final page brings together education, skills, interests and semester practicals. Its sidebar follows the same burgundy and ivory palette as the cover.

- Navigation links move between sections.
- Project notes open and close with JavaScript.
- The profile data is also available in `student.json`.
- The layout adapts to smaller screens.

[Open the portfolio source](portfolio/index.html) · [View the full output](portfolio/Output_Screenshot.png)

## Getting started

1. Download the repository and open its folder in VS Code.
2. Open a practical's HTML file in your browser.
3. To load the portfolio's JSON file, serve the repository using VS Code Live Server or run this command from the repository root.

   ~~~bash
   python -m http.server 8000
   ~~~

   Visit [localhost:8000/portfolio/](http://localhost:8000/portfolio/). The HTML also contains a fallback profile for direct opening.

The registration form is a classroom demonstration. It uses browser validation and does not save registrations.

## File guide

~~~text
.
├── README.md
├── assets/
│   └── cover.svg
├── Unit-1/
│   ├── index.html
│   ├── profile.jpeg
│   └── Output_Screenshot.png
├── Unit-2/
│   ├── registration.html
│   └── Output_Screenshot.png
├── Unit-3/
│   ├── index.html
│   ├── style.css
│   ├── college-logo.png
│   └── Output_Screenshot.png
├── Unit-4/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Output_Screenshot.png
└── portfolio/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── student.json
    ├── profile.jpeg
    └── Output_Screenshot.png
~~~

## Tools used

HTML5 · CSS3 · JavaScript · JSON · VS Code

---

**Ranjan Kumar**  
B.Tech CSE (AI & ML) 
