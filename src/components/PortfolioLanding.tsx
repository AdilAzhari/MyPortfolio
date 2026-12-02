import { horizonFix, landingPages, profile, projectInquiry } from '../data/portfolio';
import { trackPortfolioClick } from '../utils/analytics';
import KilatWalkthrough from './KilatWalkthrough';
import { primaryButton, secondaryButton } from './Sidebar';

const textLink = 'font-medium text-teal-300 underline underline-offset-4 hover:text-teal-200';

const recruiterSamples = [
  { title: 'Nexo 2.0 marketplace rebuild', description: 'I wrote the rebuild specification and architecture decisions, set up CI quality gates, and built the frontend foundation.', href: '/writing/nexo-marketplace-rebuild' },
  { title: 'Merged Laravel Horizon fix', description: 'I corrected the dashboard timestamp for jobs scheduled with interval-based delays.', href: horizonFix },
  { title: 'Kilat Car Wash booking workflow', description: 'I worked on QR booking and live queues, with safeguards for duplicate requests and competing bookings.', href: landingPages.kilat.path },
];

export default function PortfolioLanding({ page }: { page: keyof typeof landingPages }) {
  const { title, description } = landingPages[page];

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-4xl px-6 py-10 sm:px-10 sm:py-16">
      <a href="/" className={textLink}>← Portfolio home</a>
      <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>

      {page === 'kilat' ? (
        <>
          <img src="/projects/kilat.webp" alt="Kilat Car Wash application screenshot" width={640} height={400}
            className="mt-8 w-full max-w-2xl rounded-xl border border-slate-700" />
          <section className="mt-8 max-w-2xl">
            <h2 className="text-xl font-semibold text-slate-100">From booking to wash bay</h2>
            <p className="mt-3 leading-relaxed">Customers scan a QR code or book ahead. Staff manage the live queue from a bay tablet, and owners can follow operations across branches. I worked on booking and queue workflows, including what happens when two customers choose the same slot.</p>
            <KilatWalkthrough />
            <p className="mt-5"><a href="/writing/kilat-last-slot-race" className={textLink}
              onClick={() => trackPortfolioClick('case_study_click', 'kilat', 'kilat-booking-technical')}>Read the technical write-up</a></p>
            <a href={projectInquiry} className={`mt-8 ${primaryButton}`}
              onClick={() => trackPortfolioClick('project_inquiry_click', 'kilat')}>Discuss a similar project</a>
          </section>
        </>
      ) : (
        <>
          <p className="mt-4 text-slate-400">{`${profile.location} · ${profile.availability}`}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={profile.resume} className={primaryButton} onClick={() => trackPortfolioClick('resume_click', 'recruiters')}>View résumé</a>
            <a href={profile.linkedin} className={secondaryButton}>Connect on LinkedIn</a>
          </div>
          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-slate-100">Selected engineering work</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {recruiterSamples.map((sample) => (
                <li key={sample.href} className="rounded-lg border border-slate-700 p-5">
                  <h3><a href={sample.href} className={textLink}
                    onClick={() => trackPortfolioClick('case_study_click', 'recruiters', sample.title)}>{sample.title}</a></h3>
                  <p className="mt-3 text-sm leading-relaxed">{sample.description}</p>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
