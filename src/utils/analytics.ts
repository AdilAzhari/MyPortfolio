import { track } from '@vercel/analytics';

// Page views and Web Vitals are collected by <Analytics /> and <SpeedInsights /> in App.tsx.
// This module only reports custom events.

export const trackPortfolioClick = (
  event: 'project_inquiry_click' | 'resume_click' | 'case_study_click',
  source: string,
  project?: string,
) => track(event, project ? { source, project } : { source });

export const trackError = (error: Error, errorInfo?: unknown) => {
  track('javascript_error', { message: error.message.slice(0, 255) });
  console.error('Tracked Error:', error, errorInfo);
};
