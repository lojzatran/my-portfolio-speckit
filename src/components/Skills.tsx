// src/components/Skills.tsx
import type { Skill } from "../data/cvData";
import { Section } from "./Section";

interface SkillsProps {
  skills: Skill[];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <Section id="skills" label="03 / Expertise" title="Skills">
      <div class="skills-grid" role="list" aria-label="Technical skills">
        {skills.map((skill, idx) => (
          <div key={idx} class="skill-chip reveal" role="listitem">
            {skill.name}
          </div>
        ))}
      </div>
    </Section>
  );
}
