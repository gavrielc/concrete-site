// /llms.txt: a short plain-text summary of the site for AI assistants (ChatGPT, Perplexity, Claude...).
// Built from Sanity at build time, so it updates whenever the team publishes.
import home from 'virtual:cms/homepage';
import pages from 'virtual:cms/pages';
import clients from 'virtual:cms/clients';
import results from 'virtual:cms/results';

const SITE = 'https://concrete.media';
const COVERAGE_COUNT = 20;

const plain = (html) => (html || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export async function GET() {
	const contact = pages.contact || {};
	const pageLinks = [
		['Home', '/', home.seoDescription],
		['Media results', '/results/', pages.coverage?.seoDescription],
		['Clients', '/clients/', pages.clients?.seoDescription],
		['Team', '/team/', pages.team?.seoDescription],
		['Join us', '/join-us/', pages.joinUs?.seoDescription],
		['Contact', '/contact/', contact.seoDescription],
	];

	const coverage = results
		.filter((r) => r.tags?.includes('highlights') && !r.tags.includes('podcasts') && r.url && (r.headline || r.title))
		.slice(0, COVERAGE_COUNT);

	const lines = [
		'# Concrete Media',
		'',
		`> ${plain(home.seoDescription)}`,
		'',
		plain(home.heroText),
		'',
		'## Pages',
		...pageLinks.map(([name, path, desc]) => `- [${name}](${SITE}${path})${desc ? `: ${plain(desc)}` : ''}`),
		'',
		'## Clients',
		clients.map((c) => c.name).filter(Boolean).join(', '),
		'',
		'## Recent media coverage for clients',
		// Only the address itself (some links in Sanity have extra text after a space).
		...coverage.map((r) => `- ${r.publication ? `${r.publication}: ` : ''}[${plain(r.headline || r.title)}](${r.url.trim().split(/\s/)[0]})`),
		'',
		'## Contact',
		...(contact.email ? [`- Email: ${contact.email}`] : []),
		...(contact.offices || []).map((o) => `- ${o.name}${o.address ? `: ${o.address}` : ''}`),
		`- Contact form: ${SITE}/contact/`,
		'- LinkedIn: https://www.linkedin.com/company/concrete-media/',
		'',
	];

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
}
