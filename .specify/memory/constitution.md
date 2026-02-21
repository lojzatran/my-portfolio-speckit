# My-Portfolio Constitution

## Core Principles

### I. Mobile-First Design

All UI components and layouts must be designed for mobile interfaces first. Responsive scaling to larger
screens should be handled via progressive enhancement and non-destructive layout expansions. Touch
targets must be accessible (minimum 44x44px) and spacing must be optimized for small viewports. No dropdown menus for mobile, use hamburger menu instead if needed. Forms should use the correct input type (e.g., type="tel", type="email") to trigger the right mobile keyboard automatically.

Rationale: most users will access this portfolio on mobile devices.

### II. Static-First Architecture

The application must remain a pure static site (HTML/CSS/JS) to ensure seamless deployment on GitHub
Pages. Avoid server-side dependencies or runtime environment requirements beyond standard browser
capabilities. Dynamic features should be implemented via client-side scripts or third-party APIs.

### III. Production-Grade Aesthetics

Every component must follow premium design guidelines: curated color palettes, modern typography,
smooth micro-animations, and high-quality visual assets. Generic AI-generated aesthetics are strictly
prohibited. The design must feel intentional, professional, and unique.

### IV. Accessibility & SEO

Semantic HTML is mandatory (proper use of `<header>`, `<main>`, `<footer>`, `<section>`, etc.). Every
page must have proper metadata, descriptive title tags, and follow a logical heading hierarchy.
Performance optimization (lazy loading, optimized assets) is required for fast load times. Use alt for images, its content should be based on your best guess of what the image contains.

### V. CI/CD & Deployment Simplicity

The project must be easily deployable via automated workflows (GitHub Actions). Configuration should
be minimal, and the build process must be reproducible, fast, and fail-safe.

### VI. Documentation

Always add a README.md file to the project and keep it updated with the latest information. README.md should include:

- Project description - keep it up to 3 sentences.
- Installation instructions - use steps by step description.
- Usage instructions - use steps by step description.
- Development instructions - use steps by step description.
- Deployment instructions - use steps by step description.
- Sitemap drawn using mermaid.js (very important)
- Example screenshots of the site on desktop and mobile.

### VII. Testing

For static sites it is enough to test the site in the browser. Don't write any test files. Invoke the browser to test the site for mobile phone, tablet, and desktop screen sizes.

## Technical Constraints

- **Frameworks**: HTML5, Vanilla CSS or Tailwind (if requested), Vanilla JS or Preact. For animation use [GSAP](https://gsap.com/).
- **Deployment**: Must be compatible with GitHub Pages via the `/docs` folder or `gh-pages` branch.
- **Assets**: All images must be optimized (WebP/AVIF preferred); web fonts must be loaded efficiently.
- **Versioning**: Site changes should be trackable via Git with clear, descriptive commit messages.

## Development Workflow

- Use the `speckit` methodology for all feature development: Specify → Plan → Tasks → Implement.
- **Component-Driven Development**: Build reusable, modular UI components with defined boundaries.
- **Design Reviews**: Periodically validate the implementation against premium design standards.
- **Mobile Validation**: Run mobile emulation tests before merging any layout changes.

## Governance

- This constitution supersedes individual implementation preferences and temporary shortcuts.
- Amendments to these principles require documenting the rationale and incrementing the version.
- Every `plan.md` created via `/speckit.plan` must include a "Constitution Check" to verify adherence.
- All tasks in `tasks.md` should be prioritized such that MVP functionality is delivered first.
- If something is not clear or not stated explicitly by the user, always do the best guess and put it in the generated document. The user will correct it later if needed.
- When task is done, always update the `tasks.md` file to mark the task as completed. Do this on the fly immediately as soon as the task is finished.

**Version**: 1.0.0 | **Ratified**: 2026-02-20 | **Last Amended**: 2026-02-20
