# No Gaps

Two private timelines: one for your past addresses and one for your past jobs and schools,
each with a check that flags the months you haven't recorded.

![The Addresses page shows its Gap check and a timeline of three addresses in Boston.](docs/final/addresses.png)

![Jobs & Schools page showing the 10-year timeline, the gap check and the list](docs/screenshot.gif)

## Authors

- **Alejandra Aimee Rivas Montes**: Jobs & Schools timeline (activities collection, page, routes,
  gap check, seed), registration and the users seed.
- **Suk Jin Mun**: Address timeline (addresses collection, page, routes, seed).

Each partner wrote the full stack of their own part. Before the code freeze of Project 3, Suk also
made a few small fixes in Alejandra's files in pull requests #6 and #7. In those fixes, Suk removed
two unused imports and a leftover `console.log`, and he added a `name` attribute to the form inputs
and alt text to the logo. Suk also gave the login form its own CSS rules and fixed the hover color
of the brand link.

The final project is the last project of the course, and it improves Project 3 in design,
accessibility and usability. For the final project, Suk also changed the login and registration
forms, the top bar, the footer and the colors.

## Class

[CS5610 Web Development](https://johnguerra.co/classes/webDevelopment_online_fall_2026/)

## Objective

Rental applications and green card forms ask for every address you lived at in the last few
years. Background checks ask for every job and school of the last 7 to 10 years, with no
unexplained gaps. No Gaps keeps both histories in one private place, so you never have to
rebuild them from old emails and leases again.

- Each user logs in and sees only their own entries.
- **Addresses** checks the last 5 years. Unrecorded months are listed as gaps and months with two
  addresses are listed as overlaps. A move inside one month is not an overlap.
- **Jobs & Schools** checks the last 10 years. Each month is covered (job or school),
  explained (an "other activity" such as caregiving or travel) or unrecorded. Unrecorded months
  are listed as gaps, and one click starts an entry that fills them.
- Working and studying at the same time is normal and is never flagged.

The app organizes what you enter; it doesn't verify it.

## Usability study

Project 3 is the version of No Gaps before the final project, and the final app is the version after
the final project. Suk Jin Mun tested the address pages of Project 3 with three participants who
each
did three tasks, and the study found nine issues. The final app changes eight of the nine issues,
while the ninth issue is that the app is in English only and gets no change. One of those eight
issues was that in Project 3 the app opened the Jobs & Schools page after login, so the final app
opens a Start page instead. [docs/USABILITY.md](docs/USABILITY.md) lists the nine issues, the eight
changes and seven pictures of the app before and after.

## Demo

The branch [`final-project`](https://github.com/SukjinMun/no-gaps/tree/final-project) holds the
final project. The branch [`project3`](https://github.com/SukjinMun/no-gaps/tree/project3) holds
Project 3 as it was submitted.

- Deployed app of the final project:
  [no-gaps-final.onrender.com](https://no-gaps-final.onrender.com). The first load can take about a
  minute because the free server sleeps when it is idle.
- Deployed app of Project 3: [no-gaps.onrender.com](https://no-gaps.onrender.com)
- Video of Project 3: [YouTube](https://youtu.be/9in8LgxNYj0)
- Design document: [docs/DESIGN.pdf](docs/DESIGN.pdf)
- Slides of Project 3: [Google Slides](https://docs.google.com/presentation/d/1r8hK2WlgtJ56rmtv6cy-PEECMXk2hrNlZG-sYHmKLh0/edit?usp=sharing)

The two deployed apps use the same database. An entry that you add in one app also shows in the
other app.

Demo accounts (password `nogaps-demo`):

| Account          | Jobs & Schools                                                                                                                             | Addresses                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| `demo.gaps`      | A 3-month gap at the start of the 10-year range (Dec 2016 to Feb 2017 as of November 2026), a 3-month gap and an 18-month explained period | A 3-month gap and a 2-month overlap |
| `demo.complete`  | No gaps; school and a part-time job overlap                                                                                                | No gaps and no overlaps             |
| `demo.explained` | A break covered by an explained period                                                                                                     | No gaps and a 3-month overlap       |
| `demo.empty`     | An empty history                                                                                                                           | An empty history                    |

## How to use

1. On the **Log in** page, select **Create an account**. Enter a username and a password of at least
   8 characters. Type the password again in **Confirm password** and press **Create account**.
2. The app returns to the **Log in** page and shows "Account created. Log in to start." Enter the
   same username and password and press **Log in**.
3. The **Start** page opens with one card for Addresses and one card for Jobs & Schools. Press
   **Open Addresses**.
4. Press **+ Add address** and fill each box marked required. For the address where you live now,
   check **I live here now**, so the form needs no end month. Press **Save address** to return to
   the Addresses page.
5. Read the **Gap check** at the top of the Addresses page. The Gap check counts how many months of
   the last 5 years have an address. A run of months with no address is a gap, and the Gap check
   shows each gap in a yellow row. A run of months that two addresses share is an overlap, and the
   Gap check shows each overlap in a red row.
6. To fill a gap, press **Add address for these months** in its yellow row. The form opens with
   **Start month** and **End month** already set to that gap. Enter the address and press
   **Save address**.
7. To correct an overlap, select a street name in the red row to open the form for that address.
   Change the month that the red row names and press **Save changes**.

The Addresses page and the Jobs & Schools page each have a short guide under
**How to use this page**.

## Design

### Fonts

Page titles, section titles and the name No Gaps use the serif font Merriweather, and all other
text uses the sans serif font Public Sans. A serif font looks formal and official, like a green
card form or a rental application. A plain sans serif font stays easy to read in the small labels,
hints and error messages of the forms. Merriweather and Public Sans differ in shape, so titles look
distinct from body text. Project 3 used the system font of the computer for all text, but the final
app loads both fonts from Google Fonts by a link in `frontend/index.html`.

### Colors

Two colors on opposite sides of the color wheel form a complementary scheme, and No Gaps uses this
scheme for its palette. The main color is the blue `#0b5ed7` at hue 216, and its complement is the
yellow `#ffd966` at hue 45. Those two hues lie 171 degrees apart on the color wheel, close to the
180 degrees of opposite sides.

The dark slate `#1e293b` of the top bar and the footer is a dark shade of the main blue. Green, red
and the grays come from Bootstrap 5, and all colors appear as variables at the top of
`frontend/src/index.css`.

| Color                    | Value                           | Meaning                                                                                 |
| ------------------------ | ------------------------------- | --------------------------------------------------------------------------------------- |
| Blue, the main color     | `#0b5ed7`                       | Approve, such as **Log in**, **Create account**, **+ Add address** and **Save address** |
| White with a gray border | `#ffffff` with border `#adb5bd` | Cancel                                                                                  |
| Red                      | `#b02a37`, light `#f8d7da`      | Delete, errors and the months that two addresses share                                  |
| Yellow, the complement   | `#ffd966`, light `#fff3cd`      | Months of a gap                                                                         |
| Green                    | `#198754`                       | Covered months                                                                          |

### Layout

The Addresses page puts its title at the top left and the Gap check above the list of addresses. On
the Start, Addresses and address form pages, the logo, the titles and the cards share one left edge.

## Accessibility

The focus mark is the outline that shows which control the keyboard will use. On light backgrounds
the final app draws the focus mark as a dark blue outline 3 pixels wide, and on the dark top bar
the outline is light blue. Every focus mark of the final app has a contrast ratio between 7.01 and
9.36 against its background, while the Web Content Accessibility Guidelines ask for at least 3. In
Project 3 focus marks on light backgrounds were a light blue outline and pale Bootstrap rings
around inputs and buttons, with a contrast ratio between 1.41 and 2.15. On the dark top bar,
Project 3 already had a light blue outline with a contrast ratio of 7.12.

The link **Skip to main content** comes first in the Tab order of every page. The skip link appears
when it has the focus and moves the focus past the top bar to the main heading. In Project 3 every
page had the browser tab title No Gaps, but in the final app each page has its own browser tab
title such as `Addresses | No Gaps`. After a link opens a new page, the keyboard focus moves to the
main heading of that page. The address form is the exception, and its cursor starts in
**Street address**.

Each page uses its main heading as its only `h1` element and skips no heading level. In the HTML of
each page, the `header` with the `nav` comes first, then the `main` and then the `footer`.

A script did every task of the final app with real key presses and no mouse. A step fails when the
script cannot do the step with the keyboard, and a fault is a problem that the script saw while the
step still worked. None of the 498 steps failed, but the script recorded two faults on the Jobs &
Schools page.

The timeline bar on Jobs & Schools has one button for each run of months with the same entries.
First, the timeline bar cuts off the focus mark of those buttons. Second, after **Save activity**
and **Yes, delete** on Jobs & Schools, the keyboard focus moves to the page body, so no control
shows the focus mark. In the script, the next press of Tab went to a control near the place of the
action.

A state is one page in one condition, such as a form that shows its error messages. The
accessibility checker axe-core 4.14.1 tested 27 states covering every page of the final app. Of
those 27 states, 19 ran in a browser window 1280 pixels wide and 8 ran in a browser window 390
pixels wide. An incomplete result is a check that axe-core cannot decide and leaves to a person.
The checker found 0 violations and 0 incomplete results in the 27 states, and Project 3 also had 0
violations in axe-core.

In Lighthouse 13.7.0 the highest accessibility score is 100, and the login, Create account, Start
and address pages got 100 on desktop and on mobile. Jobs & Schools is the only other page of the
app, and Lighthouse gave that page 96 because some buttons of its timeline bar are narrower than
24 pixels. The check for buttons narrower than 24 pixels is off by default in axe-core 4.14.1 and
on in Lighthouse. In Project 3 Lighthouse gave the same scores of 100 to the login, Create account
and address pages and 96 to Jobs & Schools. Because both versions got the same scores, Lighthouse
does not show the three accessibility changes in the focus mark, skip link and browser tab titles.

To repeat the axe test, log in as `demo.gaps` and scan each page with the browser extension axe
DevTools. The axe-core numbers above come from axe-core 4.14.1 on a local copy of the final app,
and the browser extension may run another version of axe-core.

## Tech stack

- Frontend: React 18 with hooks, React Router and Vite, using `fetch`. The address pages use
  React Bootstrap components.
- Backend: Node.js and Express (ES modules) with the native MongoDB driver.
- Login: Passport (passport-local) with express-session; sessions are stored in MongoDB and
  passwords are hashed with bcrypt.
- Sessions: `connect-mongo` is the session store of express-session. It keeps the sessions in
  MongoDB so a restart of the server does not log the users out. The data of the app goes only
  through the native driver.
- No Mongoose, axios or CORS package.

## Build and run

Requirements: Node.js 20.6 or newer and a MongoDB database (local or
[MongoDB Atlas](https://www.mongodb.com/atlas)).

```bash
# 1. Backend
cd backend
npm install
cp .env.example .env   # then set MONGO_URI and SESSION_SECRET
npm run seed           # demo accounts, 200 synthetic users, 1,200+ activities, 1,000+ addresses
npm run dev            # API on http://localhost:3000

# 2. Frontend (second terminal)
cd frontend
npm install
npm run dev            # app on http://localhost:5173 (sends /api to the backend)
```

Production build: run `npm run build` in `frontend`. On the host, set `MONGO_URI`, `DB_NAME`,
`SESSION_SECRET` and `NODE_ENV=production` as environment variables and run `npm start` in
`backend`. Express serves the built app from `frontend/dist`.

Other scripts (both folders): `npm run lint` (ESLint) and `npm run format` (Prettier).
`npm test` in `backend` runs the tests with Node's built-in test runner.

## Project structure

```
backend/
  auth/          Passport setup and the login check
  controllers/   route handlers (activities, register)
  db/            MongoDB connection and one file per collection
  middleware/    the login check for protected routes
  routes/        Express routers
  seed/          synthetic data scripts
  utils/         gap check, validation, month helpers
  tests/
frontend/src/
  api/           fetch helpers
  assets/        the logo
  components/    one component per file, each with its own CSS file
  pages/         Start, Addresses, address form and Jobs & Schools pages
  utils/
```

## API

All `/api/activities` and `/api/addresses` routes need a logged-in session and only touch that
user's entries.

| Method | Route                           | Does                                                                                                                                                                                                       |
| ------ | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| POST   | `/api/register`                 | Create an account                                                                                                                                                                                          |
| POST   | `/api/login`                    | Log in                                                                                                                                                                                                     |
| POST   | `/api/logout`                   | Log out                                                                                                                                                                                                    |
| GET    | `/api/me`                       | Who is logged in                                                                                                                                                                                           |
| GET    | `/api/activities`               | List my jobs, schools and other activities                                                                                                                                                                 |
| GET    | `/api/activities/gaps?years=10` | Covered, explained and unrecorded months, the list of gaps, and a `timeline` of segments (each with its months and the ids of the activities that cover it; no ids means a gap). `years` can be 5, 7 or 10 |
| POST   | `/api/activities`               | Add one                                                                                                                                                                                                    |
| PUT    | `/api/activities/:id`           | Edit one of mine                                                                                                                                                                                           |
| DELETE | `/api/activities/:id`           | Delete one of mine                                                                                                                                                                                         |
| GET    | `/api/addresses?q=`             | List my addresses with the 5-year check of gaps and overlaps. `q` filters the list by street, city or landlord                                                                                             |
| GET    | `/api/addresses/:id`            | Read one of mine                                                                                                                                                                                           |
| POST   | `/api/addresses`                | Add one                                                                                                                                                                                                    |
| PUT    | `/api/addresses/:id`            | Edit one of mine                                                                                                                                                                                           |
| DELETE | `/api/addresses/:id`            | Delete one of mine                                                                                                                                                                                         |

## Rubric

Where each rubric item is in this repository.

| Rubric item                                   | Where                                                                                                                                                                          |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Design document                               | [docs/DESIGN.pdf](docs/DESIGN.pdf) has the project description, the user personas, the user stories and the design mockups                                                     |
| Requirements approved in #project             | [Objective](#objective)                                                                                                                                                        |
| Is the app actually useful                    | [Objective](#objective) names the forms that ask for these histories                                                                                                           |
| Instructions on how to use the app            | [How to use](#how-to-use) and "How to use this page" on the Addresses page and on the Jobs & Schools page                                                                      |
| ESLint config file                            | `backend/eslint.config.js` and `frontend/eslint.config.js`, run with `npm run lint`                                                                                            |
| Code organization                             | [Project structure](#project-structure)                                                                                                                                        |
| At least 3 React components (using hooks)     | `frontend/src/components` and `frontend/src/pages`                                                                                                                             |
| Each React component in its own file          | One `.jsx` file per component in those two folders, plus `frontend/src/App.jsx`                                                                                                |
| Deployed on a public server                   | [Demo](#demo)                                                                                                                                                                  |
| 2 Mongo collections with CRUD                 | `activities` by Alejandra (`backend/routes/activities.js`, `backend/db/activitiesDB.js`) and `addresses` by Suk (`backend/routes/Addresses.js`, `backend/db/MyDBAddresses.js`) |
| 1k synthetic records                          | `npm run seed` adds 1,200+ activities and 1,000+ addresses (`backend/seed`)                                                                                                    |
| Node + Express                                | `backend/server.js` and `backend/app.js`                                                                                                                                       |
| Prettier                                      | `.prettierrc.json`, run with `npm run format`                                                                                                                                  |
| Standard HTML elements                        | Real `button`, `a`, `form`, `label` and `input` elements                                                                                                                       |
| CSS organized by components                   | Each component imports the CSS file with its own name                                                                                                                          |
| README                                        | Authors, class link, objective and screenshots above, instructions in [Build and run](#build-and-run)                                                                          |
| No exposed credentials                        | `backend/.env.example` has no secret and `.env` is in `.gitignore`                                                                                                             |
| package.json for the backend and the frontend | `backend/package.json` and `frontend/package.json`                                                                                                                             |
| MIT license                                   | [LICENSE](LICENSE)                                                                                                                                                             |
| No leftover code                              | Every source file is imported by another file or run by an npm script                                                                                                          |
| Video                                         | [Demo](#demo)                                                                                                                                                                  |
| Code frozen on time                           | [Code freeze](#code-freeze)                                                                                                                                                    |
| PropTypes                                     | The `propTypes` block of each component file                                                                                                                                   |
| No axios, Mongoose or CORS                    | The dependencies in the two `package.json` files                                                                                                                               |
| Authentication using Passport                 | `backend/auth/passport.js` and `backend/routes/auth.js`                                                                                                                        |
| Hierarchy of design                           | [Layout](#layout) and section 8 of [docs/DESIGN.pdf](docs/DESIGN.pdf)                                                                                                          |
| Alignment and spacing                         | Section 8 of [docs/DESIGN.pdf](docs/DESIGN.pdf)                                                                                                                                |
| Color palette with approve and cancel colors  | [Colors](#colors)                                                                                                                                                              |
| Typography                                    | [Fonts](#fonts)                                                                                                                                                                |
| Keyboard only                                 | [Accessibility](#accessibility)                                                                                                                                                |
| axe and Lighthouse                            | [Accessibility](#accessibility)                                                                                                                                                |
| Usability study report                        | [Usability study](#usability-study) and [docs/USABILITY.md](docs/USABILITY.md)                                                                                                 |
| HTML elements in semantic order               | [Accessibility](#accessibility)                                                                                                                                                |

## License

[MIT](LICENSE)

## Code freeze

The code freeze of Project 3 was on 2026.11.17 at 2:59 am ET.

- Suk Jin Mun's last code commit before that code freeze is 2289b35.
- Alejandra Aimee Rivas Montes's last code commit before that code freeze is 3815e47.
