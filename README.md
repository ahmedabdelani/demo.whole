# WHOLE

The front end of the WHOLE coaching programme. Plain HTML, CSS and JavaScript: no framework, no build step, no server.

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000

Screens live after the hash, for example `#/app/tools` or `#/coach/clients/c1`, so the app works from any folder on any static host.

## Structure

```
index.html              page shell
manifest.webmanifest    app name and icon for installing to a home screen
css/theme.css           colours, spacing and fonts, light and dark
css/base.css            element defaults
css/components.css      buttons, cards, fields, badges, lists
css/layout.css          page frame, top bar, tab bar, coach sidebar
css/screens.css         screen-specific blocks
js/app.js               route table and guards
js/router.js            hash routing and rendering
js/audit.js             change-log text in the current language
js/store.js             local data, saved in the browser
js/data.js              lessons, worksheets, workouts, assessment, plans
js/i18n.js              Arabic and English text
js/ui.js                small DOM helpers
js/auth.js              sign up, sign in, sign out
js/theme.js             applies the saved theme and language before paint
js/views/               one file per screen
js/views/coach/         one file per coach screen
```

## Hosting notes

Every path is relative, so the folder can sit at a domain root or inside a subfolder such as `username.github.io/whole`. Because routes live in the hash, no server rewrites are needed. `404.html` is a copy of the shell that GitHub Pages serves for an address that does not exist; `_redirects` and `200.html` do the same job on hosts that read them.

## Data

Everything is stored in the browser under `whole.app.v2`. There is no backend and no network call. "Reset data" on the account page restores the starting content.
