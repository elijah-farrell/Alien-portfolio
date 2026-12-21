<div align="center">
  <h1>Alien Portfolio Template</h1>
  <img src="./assets/alien.png" style="width: 25vw;" alt="alien"/><br />
  <img src="./assets/logo.png" style="width: 25vw;" alt="logo"/>
</div>

## Description
A retro, sci-fi themed portfolio website template for freelancers and small businesses: a home page, services, projects, and a contact page with a step-by-step message form and a short intro about you. All personal content lives in a few JSON files, so you can make it your own without touching the components.

## Style
The scanlines and flickering provide the illusion that the website is being displayed on a retro cathode-ray tube monitor. The royal purple, violet, black, and white palette is influenced by the appearances of many command lines. The font, transitions, and animations are meant to convey a style akin to that of a video game; the background particles liven the video game style by achieving an outer space effect. Visitors can switch between color themes (violet, phosphor green, amber, ice blue, rose) from the swatches in the top right of the navbar; their choice is remembered.

## Running locally
Requires [Node.js](https://nodejs.org/) (LTS recommended).

```bash
npm install     # first time only
npm start       # runs the linter, then starts the dev server
# or
npm run dev     # starts the dev server without linting
```

The site opens at http://localhost:3000. Stop the server with `Ctrl + C`.

To create a production build in `build/`, run `npm run build`.

## Making it yours
| What | Where |
| --- | --- |
| Name, tagline, bio, contact intro, booking link, contact links | `src/db/about.json` (set `booking` to `""` to hide the "Book a call" link) |
| Services | `src/db/services.json` (their titles also feed the typing line on the home page and the contact form's topic options) |
| Projects | `src/db/projects.json` |
| Navbar logo | `src/assets/images/logo.png` |
| Profile picture (Contact page) | `src/assets/images/alien.png` |
| Browser tab title & description | `public/index.html`, `public/manifest.json` |
| Navigation links | `src/components/Navbar/routes.json` |
| Color themes | `src/theme/palettes.ts` (the first palette is the default; keep only one to hide the switcher) |

Available service icons for `services.json`: `web`, `support`, `network`, `cloud`, `security`, `code`, `devices`, `data`, `design`, `repair`, `settings`.

Available link icons for `about.json`: `mail`, `github`, `gitlab`, `linkedin`, `instagram`, `soundcloud` (in `src/assets/icons/`).

## Deploying
- **Vercel / Netlify:** import the repo; build command `npm run build`, output directory `build`.
- **GitHub Pages:** run `npm run deploy`. To use a custom domain, add a `public/CNAME` file containing your domain.

## Tools & Technologies
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![JSON](https://img.shields.io/badge/json-5E5C5C?style=for-the-badge&logo=json&logoColor=white)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![ESLint](https://img.shields.io/badge/eslint-3A33D1?style=for-the-badge&logo=eslint&logoColor=white)

## Usage
This project is based on [react-portfolio](https://github.com/thoresonjd/react-portfolio) by Justin Thoreson. Permission is granted, to any that seek usage of this software, to fork and modify it under the condition that the original creator shall be recognized through proper attribution. Please cite Justin Thoreson and provide a reference to the original copy of this software in the formal documentation. See the [license](LICENSE) for further details.
