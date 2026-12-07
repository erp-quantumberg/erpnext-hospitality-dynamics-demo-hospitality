# Qdynamics Demo Hospitality frontend

Vue 3 landing page for the Qdynamics Demo Hospitality app. This is the landing
frontend carried over from the retired `demo_hospitality` app. The separate demo
sign-in page and its build configuration were intentionally not carried over —
the app uses its existing `www/login.html` for sign-in.

## Stack

- Vue 3
- Vue Router
- Frappe UI (base starter)
- Tailwind CSS v3
- Vite

## Structure

- `src/main.js` mounts the app
- `src/router.js` maps `/` to `src/landing/LandingApp.vue`
- `src/components/landing/` holds the landing sections
- `src/lib/scroll.js` provides scroll-to-top behaviour
- `src/assets/Inter/` holds the Inter web fonts

Landing content (hero, gallery tiles and screenshot lists) is defined in
`src/landing/LandingApp.vue`.

## Build

```bash
npm install
npm run build
```

The build writes to `../qdynamics_demo_hospitality/public/frontend`. After a
build, copy the generated entry page into the app's `www` folder so Frappe
serves it at `/`:

```bash
cp ../qdynamics_demo_hospitality/public/frontend/index.html \
   ../qdynamics_demo_hospitality/www/index.html
```

`qdynamics_demo_hospitality/hooks.py` sets `home_page = "index"` so this page is
served as the site home for guests.

## Images

Static images live in `qdynamics_demo_hospitality/public/images` and are served
from `/assets/qdynamics_demo_hospitality/images/...`.
