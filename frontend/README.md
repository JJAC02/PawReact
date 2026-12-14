# Pawlendar React

Pawlendar uses React, Vite, and React Router. The React frontend uses clean page URLs and redirects older .html bookmarks and calls the existing Express API. The public site starts at / and the admin sign-in starts at /admin.

## Run locally

Use Node.js 22.12 or newer.

1. Start the Express backend from the original pawlendar directory with npm start. Configure its existing DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, and JWT_SECRET environment variables before starting it.
2. In pawlendarReact, run npm ci, then npm run dev.
3. Open the URL printed by Vite. Its development and preview server proxy /api to http://localhost:3000.

Set PAWLENDAR_API_TARGET in the frontend environment if the local backend uses a different address. In production, configure the host to serve dist/index.html for frontend routes and forward /api to Express. For an API hosted on a separate origin, set VITE_API_ORIGIN before building.

## Validate

Run npm run lint and npm run build. Run npm run preview to serve the build locally.

## Structure

- src/pages contains the public, customer, and admin route screens.
- src/layouts contains the document wrapper and shared navigation.
- src/components contains section components, cards, tables, selection lists, the footer, and the report chart.
- src/hooks contains feature state, form submissions, and API request lifecycles.
- src/data contains the lazy-loaded route configuration.
- src/utils contains the API client and appointment status styles.
- src/styles contains the original style sheets loaded per route.
- src/assets/migrated contains the copied local images.

The staff preview, date-booking preview, and loyalty page use the sample data present in the original frontend. The authenticated booking screen uses the Express API to fetch availability and create appointments.
