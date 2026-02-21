# Tasks: CV Portfolio Website

## Phase 1: Setup

- [x] T001 Initialize Vite/Preact project using `preact-ts` template in repository root
- [x] T002 Install GSAP dependency (`npm install gsap`)
- [x] T003 Setup basic directory structure in `src/` (components, styles, data, assets)
- [x] T004 Copy `assets/cv.pdf` and `assets/profile.jpg` into `public/assets/`

## Phase 2: Foundational

- [x] T005 Implement global CSS with design tokens (colors, typography) in `src/styles/theme.css`
- [x] T006 Create `src/data/cvData.ts` with the extracted CV text content structured according to data-model.md

## Phase 3: [US1] View Professional Info (P1)

- [x] T007 [US1] Create `src/components/Section.tsx` as a semantic wrapper for all CV sections
- [x] T008 [US1] Implement `src/components/Hero.tsx` with profile photo, name, and professional title
- [x] T009 [US1] Implement `src/components/About.tsx` using the "About me" text from `cvData.ts`
- [x] T010 [US1] Create `src/components/Experience.tsx` as a vertical timeline using data from `cvData.ts`
- [x] T011 [US1] Create `src/components/Skills.tsx` as a responsive grid displaying technical skills
- [x] T012 [US1] Create `src/components/Projects.tsx` displaying work projects with tech stack tags
- [x] T013 [US1] Create `src/components/Education.tsx` listing academic history
- [x] T014 [US1] Create `src/components/Contact.tsx` with active `mailto:`, `tel:`, LinkedIn, and GitHub links
- [x] T015 [US1] Implement `src/components/DownloadCV.tsx` as a prominent button linking to `/assets/cv.pdf`

## Phase 4: [US2] Mobile Experience (P2)

- [x] T016 [US2] Implement `src/components/Header.tsx` with a responsive navigation and hamburger menu for mobile
- [x] T017 [US2] Apply mobile-first responsive refinements and accessible touch targets in `src/styles/theme.css`
- [x] T018 [US2] Ensure all input/contact elements trigger correct mobile keyboards via `constitution.md` rules

## Phase 5: [US3] Engaging Interactions (P3)

- [x] T019 [US3] Configure GSAP and ScrollTrigger in `src/main.tsx` for section entry animations
- [x] T020 [US3] Implement "Slide-up & Fade-in" reveal animations for all `Section` components
- [x] T021 [US3] Add interactive scale/glow hover effects to buttons and project cards in `src/styles/theme.css`

## Phase 6: Polish & Deployment

- [x] T022 Optimize SEO meta tags and heading hierarchy in `index.html`
- [x] T023 Final browser validation across Mobile, Tablet, and Desktop breakpoints
- [x] T024 Generate `README.md` with description, installation, usage, and Mermaid sitemap
- [x] T025 Deploy the production build to GitHub Pages using the GitHub MCP server. There is already a github pages repo called lojzatran.github.io. Replace/rewrite all the content of this repo with the content of this project.

## Dependencies

- **US1 Completion**: Depends on T001-T004 (Setup) and T005-T006 (Foundational).
- **US2 Completion**: Depends on US1 (Component structure needed for mobile styling).
- **US3 Completion**: Depends on US1 (Components needed) and T019 (GSAP Setup).
- **MVP (P1)**: Ready for testing after T015.

## Parallel Execution Examples

- **UI Components (US1)**: T008, T009, T010, T011, T012, T013, T014, T015 can be implemented in parallel once `cvData.ts` and `Section.tsx` are ready.
- **Styling**: T017 (Responsive refinements) can be done while T021 (GSAP effects) are being refined.

## Implementation Strategy

- **Incrementality**: Each component in Phase 3 should be added to `App.tsx` one by one and verified.
- **Mobile First**: All CSS in `theme.css` should be written for mobile views first, with `@media (min-width: ...)` used only for desktop enhancements.
- **GSAP**: Animations should be added last (Phase 5) once the layout is stable to avoid conflicting with layout calculations.
