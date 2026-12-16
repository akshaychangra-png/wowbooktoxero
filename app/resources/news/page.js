import SitePage, { Hero, Section, Closing } from '@/components/site/shell';
import { pageMetadata } from '@/lib/seo';
import { findPost } from '@/lib/posts';
import { PostCard } from '@/components/site/post-card';

// Copy is word for word from wowbookswitch.com/resources/news (Dec 2026). Each item opens the full blog article.
export const metadata = pageMetadata({
  path: '/resources/news',
  title: 'QuickBooks Desktop News and Updates | WOW BookSwitch News',
  description: 'QuickBooks Desktop news from WOW BookSwitch: phase-out deadlines, Intuit milestones and cloud migration benchmarks for accounting firms. Read the latest news.',
});

const news = [
  ['quickbooks-desktop-to-xero-migration-checklist-2026', 'Industry News', 'QuickBooks Desktop Phase-Out: Comprehensive Migration Playbook for 2026', 'Intuit has accelerated the transition away from QuickBooks Desktop. Learn how firms are planning migrations and what systems offer the smoothest transition.', 2],
  ['migrate-200-clients-without-disruption', 'Industry News', 'QuickBooks Desktop Legacy Support Deadlines: Key Transition Windows for Accounting Practices', 'Critical deadlines for unsupported QuickBooks Desktop editions and how leading firms are scheduling batch portfolio migrations.', 2],
  ['missing-quickbooks-deadline', 'Intuit Updates', 'Intuit Stop-Sell Milestones & Cloud Cutover Planning', 'Overview of Intuit desktop policy milestones and why proactive cutover planning prevents year-end tax season disruptions.', 2],
  ['us-retention-requirements-what-firms-owe-the-irs-and-the-states-before-during-and-after-a-quickbooks-to-xero-migration', 'Intuit Updates', 'QuickBooks Desktop to Cloud Accounting: Security, Payroll, and Compliance Architecture', 'Evaluating cloud platforms against desktop standards for data retention, CRA/IRS compliance, and financial reporting continuity.', 2],
  ['move-books-quickbooks-xero-multi-currency-clients', 'Best Practices', 'Multi-Entity and Multi-Currency Migration Benchmarks for 2026', 'Expert advice on managing complex chart of accounts, foreign currency journals, and multi-year transaction tie-outs during migration.', 3],
  ['teaching-accountant-love-xero-external-cpa-on-board', 'Industry News', 'Cloud Accounting: The Future of Firm Efficiency After QuickBooks Desktop', 'Why modern accounting practices are standardizing on cloud ecosystems like Xero and QuickBooks Online for client portfolio management.', 3],
];

export default function NewsPage() {
  const cards = news.map(([slug, tag, title, description, readMinutes]) => ({ ...findPost(slug), slug, tag, title, description, readMinutes }));
  return <SitePage crumbs={[['Home', '/'], ['Resources', '/resources'], ['News', '/resources/news']]}>
    <Hero eyebrow="Articles & Guides" lines={['News and updates', 'from WOW BookSwitch.']} lead="Product updates, QuickBooks Desktop discontinuation coverage, and industry news for accounting firms." actions={false} floats={['bank-feeds', 'concern', 'custom-reports', 'verified']} compact />
    <Section title={`All ${news.length} articles`}>
      <div className="sp-feature sp-fly" data-reveal>
        <PostCard post={cards[0]} k={0} tag={cards[0].tag} />
        <div className="sp-stack">{cards.slice(1, 3).map((card, k) => <PostCard key={card.slug} post={card} k={k + 1} tag={card.tag} />)}</div>
      </div>
      <div className="sp-tiles sp-fly cols-3" data-reveal>{cards.slice(3).map((card, k) => <PostCard key={card.slug} post={card} k={k} tag={card.tag} />)}</div>
      <p className="sp-note">Want more depth? Browse the full <a href="/resources/blog">migration blog</a> or compare <a href="/services">migration services</a>.</p>
    </Section>
    <Closing title="Ready to migrate?" text="Flawless accounting data migrations between QuickBooks and Xero. AI-validated, CPA-reviewed, and delivered in 3 business days." />
  </SitePage>;
}
