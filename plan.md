# Etrain Vue 3 SPA Migration Plan

## Goal

Convert the existing static Etrain HTML template into a Vue 3 single-page application in `frontend/`, using dummy data behind an API-shaped service layer so an ASP.NET Core backend can be plugged in later.

## Decisions

- New app lives in `frontend/`; existing root HTML template stays untouched until parity is verified.
- Keep the existing design and markup structure as-is: Bootstrap 4, `css/style.css`, `sass/`, `img/`, `fonts/`, and vendor JS libraries.
- Keep existing carousel/plugin behavior (Owl Carousel, Slick, Magnific Popup, nice-select, counterUp/waypoints), wrapped in Vue lifecycle-safe composables.
- Ignore `Etrain_Education_DOC/` for the app.
- Stack: Vue 3 + Vite + Composition API (`<script setup>`), Vue Router, Pinia, Axios, plain JavaScript.
- All components consume an API service layer; no component imports dummy data directly.
- `VITE_USE_MOCK=true` (default) serves dummy data through the same async shape as future endpoints.

## Target Structure

```text
frontend/
  index.html
  public/                     # copied css/, js/, img/, fonts/ from existing site
  src/
    main.js
    App.vue
    router/index.js
    api/
      http.js                 # Axios instance, baseURL = VITE_API_BASE_URL || '/api'
      mockAdapter.js          # returns dummy data when VITE_USE_MOCK=true
      services/
        site.js
        courses.js
        blogs.js
        content.js
        contact.js
    mocks/
      site.js
      courses.js
      testimonials.js
      stats.js
      features.js
      learningSections.js
      blogs.js
      blogSidebar.js
      elements.js
    models/                   # JSDoc typedefs / data shape docs
    stores/                   # Pinia: site, courses, blogs, content
    composables/              # useOwlCarousel, useSlick, useMagnificPopup, useCounterUp, useNiceSelect, useApi
    components/
      layout/ common/ home/ courses/ blog/ contact/ elements/
    views/
      HomeView.vue
      AboutView.vue
      CoursesView.vue
      CourseDetailsView.vue
      BlogView.vue
      SingleBlogView.vue
      ContactView.vue
      ElementsView.vue
      NotFoundView.vue
```

## Routes

| Existing page | Route | View |
|---|---|---|
| `index.html` | `/` | `HomeView` |
| `about.html` | `/about` | `AboutView` |
| `cource.html` | `/courses` | `CoursesView` |
| `course-details.html` | `/courses/:slug` | `CourseDetailsView` |
| `blog.html` | `/blog` (`?category=&tag=&page=`) | `BlogView` |
| `single-blog.html` | `/blog/:slug` | `SingleBlogView` |
| `contact.html` | `/contact` | `ContactView` |
| `elements.html` | `/elements` | `ElementsView` |
| — | `/:pathMatch(.*)*` | `NotFoundView` |

- Use `createWebHistory` with SPA fallback when hosted by ASP.NET Core.
- Scroll to top on navigation; per-route `meta.title`.
- Convert all `.html` links to `<RouterLink>`.

## Reusable Components

### Layout / common
- `AppHeader`, `NavMenu`
- `AppFooter`
- `PageBreadcrumb`
- `SectionTitle`
- `BaseButton`
- `RatingStars`
- `NewsletterForm`
- `SocialLinks`
- `LoadingState`, `ErrorState`

### Home / shared sections
- `HeroBanner`
- `FeatureCard`, `FeatureGrid`
- `LearningSplitSection`
- `StatCounter` / `MemberCounter`
- `CourseCard`
- `TestimonialCarousel`, `TestimonialCard`
- `BlogCard`
- `BlogSidebar` with `CategoryList`, `RecentPosts`, `TagCloud`, `InstagramFeed`

### Course details
- `CourseDetailHeader`
- `CourseContentSection`
- `CourseOutlineList`
- `CourseSidebar`
- `ReviewSummary`
- `ReviewItem`
- `FeedbackForm`

### Blog single
- `BlogPostContent`
- `PostNavigation`
- `CommentList`, `CommentItem`, `CommentForm`

### Contact
- `ContactInfoCard`
- `ContactForm`
- `MapEmbed`

### Elements showcase
- `ElementSection`, `ElementButtons`, `ElementTypography`, `ElementBlockquote`, `ElementTable`, `ImageGallery`, `ElementFormControls`, `ElementTabs`

## Data Models / Dummy Data

Mocks shaped as future API DTOs:

- `SiteSettings`: menu links, footer columns, contact info, social links, newsletter copy
- `Course`: `id, slug, title, category, price, description, image, instructor { name, avatar }, rating, reviewCount, objectives, eligibility, outline[], duration, lessons`
- `CourseDetail`: course fields + reviews
- `Testimonial`: `id, quote, studentName, role, image, rating`
- `Stat`: teacher/student counters
- `Feature`: icon, title, text
- `LearningSection`: image, title, text, bullets, video
- `BlogPost`: `id, slug, title, excerpt, content, cover, date, categories[], tags[], author, commentCount, comments[]`
- `BlogSidebarData`: categories, recent posts, tags, Instagram images
- `ContactPayload`: name, email, number, subject, message

## Future ASP.NET Core API Contract

- `GET /api/site`
- `GET /api/courses`
- `GET /api/courses/{slug}`
- `POST /api/courses/{slug}/feedback`
- `GET /api/blogs?category=&tag=&search=&page=&pageSize=`
- `GET /api/blogs/{slug}`
- `GET /api/blogs/sidebar`
- `GET /api/testimonials`
- `GET /api/stats`
- `GET /api/features`
- `GET /api/content/learning-sections`
- `GET /api/content/elements`
- `POST /api/contact`
- `POST /api/newsletter`
- `POST /api/blogs/{slug}/comments`

## Implementation Phases

### Phase 1 — Scaffold
- Create `frontend/` Vite Vue app.
- Install `vue-router`, `pinia`, `axios`.
- Copy existing `css/`, `js/`, `img/`, `fonts/` into `frontend/public/` preserving paths.
- Configure global CSS/JS vendor loading.
- Add `VITE_API_BASE_URL` and `VITE_USE_MOCK` env config.

### Phase 2 — Data + API layer
- Add models/DTO shapes.
- Create dummy data for every page/section.
- Implement mock adapter and services.
- Implement Axios `http.js`.
- Create Pinia stores with `loading`/`error` state.

### Phase 3 — App shell
- `App.vue`, router, history mode, 404.
- `AppHeader`/`NavMenu`, `AppFooter`, `PageBreadcrumb`, `SectionTitle`, `LoadingState`, `ErrorState`.
- Plugin composables with `onMounted` init and `onBeforeUnmount` teardown.

### Phase 4 — Home page
- Banner, features, learning split, stats, special courses, testimonials, blog section.
- Wire courses/testimonials/blogs/stats from stores.

### Phase 5 — Courses
- Courses listing page with reusable `CourseCard`.
- Course details route by `slug`: objectives, eligibility, outline, sidebar, reviews.

### Phase 6 — Blog
- Blog listing with sidebar, filters, pagination.
- Single blog page with content, comments, prev/next navigation.

### Phase 7 — About, Contact, Elements
- About page sections.
- Contact info, validated contact form (Vue validation), newsletter, map placeholder.
- Elements showcase split into reusable components.

### Phase 8 — Parity + cleanup
- Replace all internal links with `<RouterLink>`.
- Handle unknown slugs / not found.
- Verify responsive sliders and teardown on route changes.
- Remove dead `mail-script.js` dependency from `contact`.
- Manual desktop/mobile verification against original pages.

### Phase 9 — Backend handoff
- Document env vars and endpoint contract.
- Ensure switching `VITE_USE_MOCK=false` uses ASP.NET Core API with no component changes.

## Verification

- `npm run dev` in `frontend/` and check every route.
- `npm run build` succeeds.
- Compare each page visually with original root HTML.
- Confirm contact/newsletter/comment forms resolve against mock adapter and show success/error states.
- Confirm no carousel initialization errors when navigating away and back.
