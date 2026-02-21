// src/components/Section.tsx
import type { ComponentChildren } from "preact";

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: ComponentChildren;
  className?: string;
}

export function Section({
  id,
  label,
  title,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} class={`section reveal ${className}`}>
      <div class="container">
        <p class="section-label">{label}</p>
        <h2 class="section-title">{title}</h2>
        {children}
      </div>
    </section>
  );
}
