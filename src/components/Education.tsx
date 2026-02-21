// src/components/Education.tsx
import type { EducationEntry } from "../data/cvData";
import { Section } from "./Section";

interface EducationProps {
  entries: EducationEntry[];
}

export function Education({ entries }: EducationProps) {
  return (
    <Section id="education" label="05 / Learning" title="Education">
      <ol class="timeline" aria-label="Education history">
        {entries.map((entry, idx) => (
          <li key={idx} class="timeline-item reveal">
            <p class="timeline-date">{entry.years}</p>
            <h3 class="timeline-role">{entry.degree}</h3>
            <p class="timeline-company">{entry.institution}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
