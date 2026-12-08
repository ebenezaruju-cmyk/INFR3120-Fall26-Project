# IT Incident Tracker - Angular Front End

Front end for the Group 50 IT Incident Tracker (INFR3120 Project Part 2).
Back end API (Express, MongoDB Atlas, JWT) by Ebenezar Uju.
Front end (Angular) by Mohammad Bilal Sikandar.

Live site: https://incident-tracker-group50.netlify.app
API: https://incident-tracker-api-2eti.onrender.com

## Features
- Register and login pages (token saved in the browser after login)
- Nav bar shows Login when logged out and Logout when logged in
- Route guard: creating and editing incidents redirects to login if not logged in
- HTTP interceptor adds the login token to every API request
- Pages to list, create, edit and delete incidents
- Styled with Bootstrap and the project logo

## Run locally
1. `npm install`
2. Set `API_URL` in `src/app/api.config.ts`
3. `npx ng serve` and open http://localhost:4200

## Deployment
The Angular build (`npx ng build`) is deployed as a static site on Netlify,
separate from the API. `public/_redirects` makes page refreshes work.

## Code sources
- Angular framework and CLI project template (angular.dev)
- Bootstrap 5 (getbootstrap.com) for styling
- Structure was from coursework, slides, lecture videos
- The project logo came from the team's Part 1 project
- Claude was used for guidance and help with intial ideas for parts of the Angular code. 