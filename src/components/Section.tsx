import React from 'react';

interface SectionProps {
  id: string;
  label: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, label, children }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="mb-16 scroll-mt-8 md:mb-20">
    <h2 id={`${id}-heading`} className="mb-6 text-2xl font-semibold tracking-tight text-slate-100">{label}</h2>
    {children}
  </section>
);

export default Section;
