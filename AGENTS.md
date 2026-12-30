# AGENTS.md

Static marketing template for a course/education site (Etrain, originally a Colorlib template). Plain HTML pages + bundled CSS/JS libraries + one PHP mail script. There is no package manager, build pipeline, linter, or test suite.

## Layout and entrypoints

- Root `*.html` are the site pages: `index.html`, `about.html`, `cource.html` (course listing — intentional typo, linked from every nav), `course-details.html`, `blog.html`, `single-blog.html`, `contact.html`, `elements.html` (UI component showcase).
- `css/`, `js/`, `img/`, `fonts/` hold vendored libraries and assets served as-is.
- `Etrain_Education_DOC/` is the original author's offline HTML documentation bundle with its own duplicate assets. It is not part of the site; do not edit it to change site behavior and don't treat its snippets as current code.
- Shared header/nav/footer markup is copy-pasted into all 8 HTML pages (no templating/includes/JS injection). Any nav, footer, or script-tag change must be applied consistently across every root HTML file.

## Styles

- `sass/` is the source; `sass/style.scss` imports the partials (variables live in `sass/_variables.scss`). `css/style.css` is the committed compiled output, with a `css/style.map`.
- Prefer editing SCSS then regenerating `css/style.css` (e.g. `npx sass sass/style.scss css/style.css`; expect Sass deprecation warnings for `@import`). Hand-editing `css/style.css` will be lost on the next compile.
- Known quirks: `sass/_portfolio.scss` and `sass/_project_details.scss` are not imported by `style.scss`; `_footer` is imported twice; there is an empty stray `sass/_` file. `style.css` still has source-map comments pointing at the original author's Windows paths — cosmetic only.

## JavaScript

- `js/custom.js` initializes carousels/sliders (Owl Carousel, Slick, Magnific Popup, nice-select, counterUp) and sticky menu; it is loaded by every page.
- `contact.html` additionally loads `jquery.form.js`, `jquery.validate.min.js`, `mail-script.js`, `contact.js`. `js/contact.js` validates `#contactForm` and AJAX-posts it to `contact_process.php`.
- `js/mail-script.js` is a dead template leftover: it targets `#myForm` and posts to a nonexistent `mail.php`. Don't extend it; the live flow is `contact.js` -> `contact_process.php`.
- `contact_process.php` sends via PHP `mail()` only (no SMTP/PHPMailer) to a hardcoded recipient (`rockybd1995@gmail.com`) and returns no body, so the client always reports success on HTTP 200. It also references an undefined `$csubject` in the email body. Needs a PHP host with working mail to test.
- Other placeholders to expect: subscription/newsletter forms use `action="#"`, social/footer links are `#`, and `contact.html` has a hardcoded Google Maps API key.

## Verifying changes

- No automated checks exist. Serve the root with any static server (e.g. `python -m http.server`) and check pages in a browser; opening files via `file://` mostly works but Ajax/PHP contact requires a server.
- Match the existing page structure: Bootstrap 4 grid, `section`/`container` wrappers, and the duplicated header/footer blocks.
