# Etrain Vue 3 SPA

Vue 3 + Vite frontend for the Etrain education template. The UI uses the existing Bootstrap 4 markup, CSS, images, and jQuery plugins copied into `public/`.

## Run

```bash
cd frontend
npm install
npm run dev      # Vite dev server
npm run build    # production build -> frontend/dist
npm run preview  # preview production build
```

## Institute details

Edit `src/config/institute.js` to change the institute name, short name/team name, tagline, description, address, phone, email, and map coordinates. These values are used across the header, footer, contact page, map, hero banner, page titles, and footer copyright.

## Environment variables

Copy `.env.example` to `.env` if you want to override defaults:

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `/api` | Base URL of the future ASP.NET Core API |
| `VITE_USE_MOCK` | `true` | When not `false`, services return data from `src/mocks` |
| `VITE_GOOGLE_MAPS_API_KEY` | empty | Optional Google Maps JavaScript API browser key for the contact page. Empty uses the keyless Google Maps embed iframe; an invalid/restricted key falls back to an explanatory message |

### Contact page map

The map coordinates and zoom come from `src/config/institute.js`.

- **No key (default):** the Contact page embeds a keyless Google Maps iframe (`output=embed`).
- **With `VITE_GOOGLE_MAPS_API_KEY`:** the page loads the Maps JavaScript API and renders the map with the configured muted map style.
  1. In Google Cloud Console enable **Maps JavaScript API** and create an API key. Restrict it to your site's HTTP referrers (for example `http://localhost:5173/*`, `http://localhost:4173/*`, and your production domain).
  2. Put the key in `frontend/.env` as `VITE_GOOGLE_MAPS_API_KEY=...`.
  3. Restart the dev server, or rebuild for production.

If a configured key is rejected (`InvalidKeyMapError`, `RefererNotAllowedMapError`, etc.), the page shows an explanatory fallback instead of a broken map and logs the Google error to the console.

## Architecture

- `src/views/` — route-level pages (`HomeView`, `AboutView`, `CoursesView`, `CourseDetailsView`, `BlogView`, `SingleBlogView`, `ContactView`, `ElementsView`, `NotFoundView`).
- `src/components/` — reusable UI pieces grouped by area (`layout`, `common`, `home`, `courses`, `blog`, `contact`, `elements`).
- `src/stores/` — Pinia stores (`site`, `courses`, `blogs`, `content`) with loading/error state.
- `src/api/services/` — all data access. Components/stores never import mocks directly.
- `src/api/mockAdapter.js` + `src/mocks/` — dummy data for every page/section, shaped like future API DTOs described in `src/models/types.js`.
- `src/composables/` — lifecycle-safe wrappers for the existing jQuery plugins (Owl Carousel, Slick, Magnific Popup, nice-select, counterUp) and sticky header.
- `public/` — original `css/`, `js/`, `img/`, `fonts/` assets served from the site root. `custom.js` and the old contact scripts are not loaded; their behavior lives in Vue components/composables.

## Switching to ASP.NET Core

Set `VITE_USE_MOCK=false` and point `VITE_API_BASE_URL` at the API. Expected endpoints:

| Method | Endpoint | Consumed by |
|---|---|---|
| GET | `/site` | Site settings, nav, footer, contact info |
| GET | `/courses` | Course list |
| GET | `/courses/{slug}` | Course details |
| POST | `/courses/{slug}/feedback` | Course review feedback form (`{ feedback }`) |
| GET | `/blogs?category=&tag=&search=&page=&pageSize=` | Paginated blog list (`{ items, total, page, pageSize, totalPages }`) |
| GET | `/blogs/{slug}` | Single blog post with comments |
| GET | `/blogs/sidebar` | Blog sidebar data |
| POST | `/blogs/{slug}/comments` | Add comment |
| GET | `/testimonials` | Testimonials carousel |
| GET | `/stats` | Member counters |
| GET | `/features` | `{ section, items }` |
| GET | `/content/learning-sections` | Home/About learning sections |
| GET | `/content/elements` | Elements showcase page data |
| POST | `/contact` | Contact form submission |
| POST | `/newsletter` | Newsletter subscription (`{ email }`) |

Response shapes are documented in `src/models/types.js`. For SPA routing with history mode, configure ASP.NET Core to fall back to `index.html` for non-API, non-file routes.
