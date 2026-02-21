# Feature Specification: CV Portfolio Website

**Feature Branch**: `001-cv-portfolio`  
**Created**: 2026-02-21  
**Status**: Draft  
**Input**: User description: "Create a static web that will serve as a portfolio about me and my work. It will be presented like a CV. All the information should be written directly in the HTML. I will supply PDF with my CV, use your pdf skill to read and convert it to the website."

## Clarifications

### Session 2026-02-21

- Q: Strictly static content vs Downloadable PDF? → A: Include a link to download `assets/cv.pdf` for HR/recruiters.
- Q: Preferred CV layout structure? → A: Single-page scrolling with a vertical timeline for Experience and a Grid for Skills.
- Q: Implementation of contact methods? → A: Direct links (mailto:, tel:) plus icons/links to LinkedIn and GitHub.
- Q: Preferred animation style (GSAP)? → A: "Slide-up & Fade-in" for sections as they enter viewport + subtle scale/glow on hover for interactive items.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - View Professional Info (Priority: P1)

As a potential employer, I want to see Lam Tran's professional experience, skills, and education in a clear CV-like format so that I can quickly assess their fit for a role.

**Why this priority**: Core value of the portfolio. Without this, the site doesn't serve its purpose.

**Independent Test**: Can be fully tested by opening the site on any device and verifying all CV sections (About, Experience, Education, Skills, Projects, Contact) are present and legible.

**Acceptance Scenarios**:

1. **Given** I am on the home page, **When** I scroll down, **Then** I should see distinct sections for "About Me", "Experience", "Education", "Skills", and "Projects".
2. **Given** I am looking for contact info, **When** I scroll to the footer or contact section, **Then** I should see working links for Email, GitHub, and LinkedIn.

---

### User Story 2 - Mobile Experience (Priority: P2)

As a recruiter on the go, I want to view the portfolio on my smartphone so that I can review the candidate's profile easily without layout breakage or tiny text.

**Why this priority**: Required by project constitution (Mobile-First).

**Independent Test**: Use browser dev tools to emulate iPhone/Android devices and verify layout responsiveness.

**Acceptance Scenarios**:

1. **Given** I am on a mobile device, **When** I view the site, **Then** all text should be readable without zooming, and navigation (if any) should be accessible via a hamburger menu.
2. **Given** I am on a mobile device, **When** I tap a phone number or email, **Then** it should trigger the respective mobile app (dialer/email client).

---

### User Story 3 - Engaging Interactions (Priority: P3)

As a visitor, I want to see subtle animations when sections enter the viewport so that the CV feels modern and "premium" rather than just a static document.

**Why this priority**: Aesthetic requirement from constitution (GSAP animations).

**Independent Test**: Observe section transitions and hover states in a desktop browser.

**Acceptance Scenarios**:

1. **Given** I scroll into the "Experience" section, **When** it enters the viewport, **Then** the content should fade in or slide up smoothly using GSAP.

---

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The site MUST be a static website compatible with GitHub Pages.
- **FR-002**: All CV data (Name, Experience, etc.) MUST be embedded directly in the HTML.
- **FR-003**: The UI MUST follow a "CV-like" layout (professional, clean, readable).
- **FR-004**: Navigation MUST use a hamburger menu on mobile and a standard header on desktop.
- **FR-005**: All images (if any) MUST have descriptive `alt` tags as per constitution.
- **FR-006**: Interactive elements (buttons, links) MUST have touch targets of at least 44x44px.
- **FR-007**: The site MUST use GSAP to implement "Slide-up & Fade-in" reveal animations for sections entering the viewport, and subtle scale/glow effects on hover.
- **FR-008**: The site MUST be built using Preact for component management.
- **FR-009**: The UI uses the color scheme similar to the one in `cv.pdf` file.
- **FR-010**: The website is deployed to GitHub Pages using Github MCP server.
- **FR-011**: The UI MUST include a visible link/button to download the original CV from `assets/cv.pdf`.
- **FR-012**: The Experience section MUST be rendered as a vertical timeline, and the Skills section MUST be rendered as a responsive grid.
- **FR-013**: The Contact section MUST provide active links for email (`mailto:`), phone (`tel:`), GitHub, and LinkedIn.

### Key Entities

- **Profile**: Represents the user (Lam Tran) with name, title, and "About" text, and a small photo avatar on the top-left, photo is saved in `assets/profile.jpg`.
- **Experience Entry**: A single role with company name, dates, and description.
- **Project**: A single work showcase with title, description, and link.
- **Education Entry**: Degree, institution, and years.
- **Skill**: A specific technical skill (e.g., "Java", "Node.js").

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: 100% of the information from the provided `cv.pdf` is present in the HTML.
- **SC-002**: The site achieves a Google Lighthouse "Best Practices" and "Accessibility" score above 90.
- **SC-003**: The site is fully functional on mobile devices (width < 600px) with no horizontal scrolling.
- **SC-004**: Page load time is under 1 second on desktop.
- **SC-005**: The website is successfully deployed to GitHub Pages using Github MCP server and accessible from everywhere.

## Assumptions

- **A-001**: The site will be a single-page application (SPA) style layout since it's a CV.
- **A-002**: No dark mode toggle is requested yet, but a professional light or dark theme will be chosen based on "Production-Grade Aesthetics".
- **A-003**: External fonts (Google Fonts) will be used to enhance typography.

## Edge Cases

- **EC-001**: Very long project descriptions should be truncated or handled with a "read more" to maintain CV structure.
- **EC-002**: No content state (though unlikely as content is hardcoded).
