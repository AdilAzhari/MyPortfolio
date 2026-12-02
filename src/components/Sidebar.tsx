import { FileText, Mail, MapPin } from 'lucide-react';
import { horizonFix, landingPages, profile, projectInquiry } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { trackPortfolioClick } from '../utils/analytics';

const sections = [
  { id: 'projects', label: 'Selected work' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'writing', label: 'Writing' },
];

const sectionIds = sections.map(({ id }) => id);

export const primaryButton = 'inline-flex min-h-11 items-center gap-2 rounded-md bg-teal-300 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-teal-200 focus-visible:bg-teal-200';
export const secondaryButton = 'inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-teal-300 hover:text-teal-300';

export default function Sidebar() {
  const active = useActiveSection(sectionIds);

  return (
    <header>
      <div className="grid items-center gap-9 py-6 sm:py-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">{profile.name}</h1>
          <h2 className="mt-4 max-w-lg text-xl font-semibold leading-snug text-slate-100 sm:text-2xl">{profile.pitch}</h2>
          <p className="mt-4 max-w-md leading-relaxed">{profile.summary}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            {`${profile.location} · ${profile.availability}`}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={projectInquiry} className={primaryButton} onClick={() => trackPortfolioClick('project_inquiry_click', 'hero')}><Mail className="h-4 w-4" aria-hidden="true" />Discuss a project</a>
            <a href={profile.resume} className={secondaryButton} onClick={() => trackPortfolioClick('resume_click', 'hero')}><FileText className="h-4 w-4" aria-hidden="true" />View résumé</a>
          </div>
          <a href={landingPages.recruiters.path} className="mt-4 inline-block text-sm font-medium text-teal-300 underline underline-offset-4">For hiring teams</a>
          <p className="mt-5 text-sm text-slate-300">
            School SaaS serving 500 students <span aria-hidden="true">·</span>{' '}
            <a href={horizonFix} className="text-teal-300 underline underline-offset-4">Merged fix in Laravel Horizon</a>
          </p>
        </div>

        <figure className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50">
          <a href={landingPages.kilat.path} className="block hover:text-teal-300" aria-label="View Kilat Car Wash case study"
            onClick={() => trackPortfolioClick('case_study_click', 'hero', 'kilat')}>
            <img src="/projects/kilat.webp" width={640} height={400} alt="Kilat Car Wash application screenshot" className="w-full" fetchPriority="high" />

          </a>
          <figcaption className="px-4 py-3 text-sm">Kilat Car Wash · Multi-branch bookings and live queues</figcaption>
        </figure>
      </div>
      <nav aria-label="In-page jump links" className="mt-4 flex flex-wrap gap-x-5 border-y border-slate-700">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
            className="flex min-h-11 items-center text-sm font-medium text-slate-300 hover:text-teal-300 aria-[current=location]:text-teal-300">
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
