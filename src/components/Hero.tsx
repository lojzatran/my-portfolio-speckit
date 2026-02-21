// src/components/Hero.tsx
import type { Profile } from "../data/cvData";

interface HeroProps {
  profile: Profile;
  resumeDownload: string;
}

export function Hero({ profile, resumeDownload }: HeroProps) {
  return (
    <section id="hero" class="hero">
      <div class="container">
        <div class="hero-inner">
          <div class="hero-text">
            <p class="hero-greeting">Hello, I'm</p>
            <h1 class="hero-name">{profile.name}</h1>
            <p class="hero-title">{profile.title}</p>
            <div class="hero-actions">
              <a href="#contact" class="btn btn-primary">
                Get in Touch
              </a>
              <a
                href={resumeDownload}
                download
                class="btn"
                aria-label="Download CV as PDF"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download CV
              </a>
            </div>
          </div>
          <div class="hero-avatar-wrap">
            <img
              src={profile.avatar}
              alt="Portrait of Lam Tran, Software Developer"
              class="hero-avatar"
              width="200"
              height="200"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
