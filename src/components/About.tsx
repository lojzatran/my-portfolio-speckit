// src/components/About.tsx
import type { Profile } from "../data/cvData";
import { Section } from "./Section";

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  return (
    <Section id="about" label="01 / Profile" title="About Me">
      <div class="about-content">
        <p class="about-text">{profile.about}</p>
        <div class="about-langs">
          <p class="section-label" style="margin-bottom: 0.5rem;">
            Languages
          </p>
          <div class="langs-list">
            <span class="tag">Czech</span>
            <span class="tag">English</span>
            <span class="tag">Vietnamese</span>
            <span class="tag">German (basic)</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
