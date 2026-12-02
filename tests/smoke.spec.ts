import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { posts } from '../src/data/posts';

// Apply the same headers Vercel sends (vercel.json) so a CSP regression fails here.
// upgrade-insecure-requests is dropped because the preview server is plain http.
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const csp: string = vercel.headers[0].headers
  .find((h: { key: string }) => h.key === 'Content-Security-Policy')
  .value.replace(/;\s*upgrade-insecure-requests/, '');

// Collects uncaught errors, console errors, CSP violations and hydration mismatches for the page.
// Preact patches a mismatch silently instead of throwing, so mismatches are detected from the DOM:
// correct hydration reuses the prerendered nodes, so nothing inside #root is removed or rewritten
// while the page loads.
const watch = async (page: Page) => {
  const problems: string[] = [];
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));

  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) =>
      console.error(`CSP violation: ${e.violatedDirective} ${e.blockedURI}`),
    );

    const inRoot = (node: Node | null) => !!node && !!(node instanceof Element ? node : node.parentElement)?.closest('#root');
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'childList' && r.removedNodes.length && inRoot(r.target)) {
          console.error(`hydration mismatch: nodes removed under <${(r.target as Element).tagName?.toLowerCase()}>`);
        }
        if (r.type === 'characterData' && inRoot(r.target) && r.oldValue !== r.target.textContent) {
          console.error(`hydration mismatch: text "${r.oldValue}" -> "${r.target.textContent}"`);
        }
      }
    });
    observer.observe(document, { childList: true, subtree: true, characterData: true, characterDataOldValue: true });
    // Hydration is finished by load; later changes are ordinary interaction.
    addEventListener('load', () => setTimeout(() => observer.disconnect(), 500));
  });
  // Vercel serves its analytics scripts only in production.
  await page.route('**/_vercel/**', (route) => route.fulfill({ contentType: 'application/javascript', body: '' }));
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.fallback();
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': csp } });
  });

  return problems;
};

test('home page is prerendered, hydrates and reacts to scrolling', async ({ page, request }) => {
  const raw = await (await request.get('/')).text();
  expect(raw).toContain('<div id="root"><');
  expect(raw).toContain('I build and improve Laravel apps for payments, bookings, and multi-tenant SaaS.');
  expect(raw).toContain('/writing/kilat-last-slot-race');

  const problems = await watch(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Adil Omer');
  const hero = page.getByRole('banner');
  await expect(hero.getByRole('link', { name: 'Discuss a project' })).toHaveAttribute('href', /subject=Laravel%20project%20inquiry/);
  await expect(hero.getByRole('link', { name: 'View résumé' })).toHaveAttribute('href', '/resume/Adil_Omer_Resume.pdf');
  for (const section of ['about', 'experience', 'projects', 'services', 'open-source', 'writing']) {
    await expect(page.locator(`#${section}`)).toBeAttached();
  }

  // The nav highlight is set by an effect, so it only changes once React has hydrated.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator('nav a[aria-current="location"]')).toHaveText('Writing');

  expect(problems).toEqual([]);
});

test('Kilat walkthrough shows one booking after two customers try the last slot', async ({ page }) => {
  await page.goto('/work/kilat-car-wash/');
  await page.getByText('Try the booking walkthrough').click();
  await page.getByRole('button', { name: 'Book as customer 1' }).click();
  await expect(page.getByRole('status')).toContainText('Customer 1 is confirmed');
  await page.getByRole('button', { name: 'Try booking as customer 2' }).click();
  await expect(page.getByRole('status')).toContainText('The staff queue still shows one booking');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByRole('status')).toHaveText('No booking has been made yet.');
});

test('portfolio landing pages are prerendered with share previews', async ({ page, request }) => {
  for (const [path, preview] of [['/work/kilat-car-wash', 'kilat-car-wash'], ['/recruiters', 'recruiters']]) {
    const raw = await (await request.get(`${path}/`)).text();
    expect(raw).toContain('<div id="root"><');
    expect(raw).toContain(`<meta property="og:url" content="https://adilomer.xyz${path}"`);
    expect(raw).toContain(`<meta property="og:image" content="https://adilomer.xyz/og/${preview}.png"`);
    expect((await request.get(`/og/${preview}.png`)).headers()['content-type']).toBe('image/png');
  }
  await page.goto('/recruiters/');
  await expect(page.getByRole('link', { name: 'View résumé' })).toHaveAttribute('href', '/resume/Adil_Omer_Resume.pdf');
  await expect(page.getByRole('link', { name: 'Nexo 2.0 marketplace rebuild' })).toHaveAttribute('href', '/writing/nexo-marketplace-rebuild');
});

for (const post of posts) {
  test(`post "${post.slug}" is prerendered with its own meta`, async ({ page, request }) => {
    const raw = await (await request.get(`/writing/${post.slug}/`)).text();
    expect(raw).toContain('<div id="root"><');
    expect(raw).toContain(`<meta property="og:url" content="https://adilomer.xyz/writing/${post.slug}"`);
    expect(raw).toContain('"@type":"BlogPosting"');
    expect(raw).toContain(`<meta property="og:image" content="https://adilomer.xyz/og/${post.slug}.png"`);
    const image = await request.get(`/og/${post.slug}.png`);
    expect(image.headers()['content-type']).toBe('image/png');

    const problems = await watch(page);
    await page.goto(`/writing/${post.slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(post.title);
    await expect(page).toHaveTitle(`${post.title} · Adil Omer`);
    await expect(page.getByRole('link', { name: post.link.label })).toHaveAttribute('href', post.link.href);

    expect(problems).toEqual([]);
  });
}

test('404 page renders and is not indexed', async ({ page, request }) => {
  const raw = await (await request.get('/404.html')).text();
  expect(raw).toContain('<meta name="robots" content="noindex"');

  const problems = await watch(page);
  await page.goto('/404.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');

  expect(problems).toEqual([]);
});

test('rss feed lists every post', async ({ request }) => {
  const rss = await (await request.get('/rss.xml')).text();
  for (const post of posts) expect(rss).toContain(`https://adilomer.xyz/writing/${post.slug}</link>`);
});
