// src/components/Experience.tsx
import type { ExperienceEntry } from "../data/cvData";
import { Section } from "./Section";

interface ExperienceProps {
  entries: ExperienceEntry[];
}

export function Experience({ entries }: ExperienceProps) {
  return (
    <Section id="experience" label="02 / Career" title="Work Experience">
      <ol class="timeline" aria-label="Work history">
        {entries.map((entry, idx) => (
          <li key={idx} class="timeline-item reveal">
            <p class="timeline-date">
              {entry.startDate} — {entry.endDate}
            </p>
            <h3 class="timeline-role">{entry.role}</h3>
            <p class="timeline-company">{entry.company}</p>
            <ul class="timeline-desc" aria-label="Responsibilities">
              {entry.description.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
