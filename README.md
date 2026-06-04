# RIFT01

RIFT01 is a concept website for an underground night club. The project is built as a portfolio piece with a full-screen interactive atmosphere, route-based pages, and a minimal club-style interface.

## Features

- Interactive canvas background with concentric dot waves.
- Desktop mouse response and mobile focus locked around the `0` in the logo.
- Custom `RIFT01` logo with outlined typography and a translucent sunset-gradient zero.
- Burger navigation that turns into a CSS close icon.
- Responsive menu: links slide horizontally on desktop and expand in one row on mobile.
- Fixed footer that stays visible at the bottom of the browser window.
- No page scroll: each route is designed as a fixed viewport scene.
- React Router pages for Events, Lineup, Bar, Location, and Reserve.
- Gradient accent typography for featured items on secondary pages.

## Pages

- `/` - main club hero with the animated RIFT01 identity.
- `/events` - upcoming club nights.
- `/lineup` - resident and guest DJs.
- `/bar` - signature drinks.
- `/location` - entrance and venue details.
- `/reserve` - guest list and table reservation concept.

## Tech Stack

- React
- React Router DOM
- Canvas 2D API
- CSS animations and responsive layout
- Create React App

## Project Structure

```txt
src/
  CanvasBackground.js
  Footer.js
  Navbar.js
  pages/
    BarPage.js
    EventsPage.js
    HomePage.js
    LineupPage.js
    LocationPage.js
    ReservePage.js
```

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:3000` in the browser.

## Build

```bash
npm run build
```

The production build is created in the `build/` folder.
