import { notFound } from 'next/navigation';
import SitePage, { Hero, Section, Panel, Closing } from '@/components/site/shell';
import { pageMetadata, SITE } from '@/lib/seo';
import { posts, findPost, servicePathFor } from '@/lib/posts';
import { PostCard, RouteLogos } from '@/components/site/post-card';
import { quoteUrl, callUrl } from '@/lib/site';

// One page per live article. Body, dates, reviewer and FAQs are copied from the live post.
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = findPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    path: '/resources/blog/' + post.slug,
    title: post.seoTitle ?? post.title + ' | WOW BookSwitch',
    description: post.description,
    image: post.image,
    imageAlt: post.title,
    type: 'article',
    published: post.published,
  });
}

export default async function BlogPostPage({ params }) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const url = SITE + '/resources/blog/' + post.slug;
  // "More Articles" lists the three latest articles, as the live blog does (Dec 2026), so internal links carry over.
  const related = posts.filter(other => other.slug !== post.slug).slice(0, 3);
  const service = servicePathFor(post.category);
  return <SitePage crumbs={[['Home', '/'], ['Blog', '/resources/blog'], [post.title, '/resources/blog/' + post.slug]]} schema={[
    {
      '@type': 'Article', headline: post.title, description: post.description, image: post.image, url, mainEntityOfPage: url,
      datePublished: post.published, dateModified: post.updated ?? post.published,
      author: { '@type': 'Person', name: 'WOW BookSwitch Team', url: SITE + '/about' },
      ...(post.reviewer && { reviewedBy: { '@type': 'Person', name: post.reviewer.replace(/, CPA$/, ''), jobTitle: 'CPA' } }),
      publisher: { '@type': 'Organization', name: 'WOWzer Technologies Inc.', logo: { '@type': 'ImageObject', url: SITE + '/wow-logo-dark.svg' } },
    },
    ...(post.faqs.length ? [{ '@type': 'FAQPage', mainEntity: post.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim() } })) }] : []),
  ]}>
    <Hero eyebrow={post.category} title={post.title} actions={false} floats={['custom-reports', 'reconciled-status']} compact>
      <p className="sp-meta hp-rise" data-reveal>Published: <time dateTime={post.published}>{post.published}</time> | Last updated: <time dateTime={post.updated ?? post.published}>{post.updated ?? post.published}</time>{post.reviewer && <> | Reviewed by {post.reviewer}</>} · {post.readMinutes} min read</p>
    </Hero>
    <section className="sp-section is-white">
      <div className="hp-wrap is-wide sp-article">
        <article className="hp-rise" data-reveal>
          {post.cover && <img className="sp-article-cover"
            src={`/images/blog/${post.cover}.webp`}
            srcSet={`/images/blog/${post.cover}-thumb.webp 640w, /images/blog/${post.cover}.webp 1600w`}
            sizes="(max-width: 980px) 94vw, (max-width: 1440px) 65vw, 940px"
            width="1600" height="900" alt={post.coverAlt} />}
          {post.lead && <p className="sp-lead">{post.lead}</p>}
          <div className="sp-rich" dangerouslySetInnerHTML={{ __html: post.body }} />
          {post.faqs.length > 0 && <section aria-labelledby="faq-title" style={{ marginTop: 56 }}>
            <span className="hp-eyebrow">FAQ</span>
            <h2 id="faq-title" style={{ fontSize: 'clamp(26px,2.6vw,34px)' }}>Frequently Asked Questions</h2>
            <p style={{ color: 'var(--muted)', marginTop: 8 }}>Answers to common questions from this guide.</p>
            <div className="hp-faq-list">{post.faqs.map(([q, a], i) => <details key={q} data-reveal style={{ '--k': i }} open>
              <summary><span>{q.replace(/^\d+\.\s*/, '')}</span><i aria-hidden="true" /></summary><div className="sp-faq-answer" dangerouslySetInnerHTML={{ __html: a }} />
            </details>)}</div>
          </section>}
        </article>
        <aside className="sp-aside" aria-label="About this article">
          <div className="sp-aside-cta">
            <h2>Ready to Migrate?</h2>
            <p>Flawless accounting data migrations between QuickBooks and Xero. AI-validated, CPA-reviewed, and delivered in 3 business days.</p>
            <a className="hp-btn hp-btn-light" href={quoteUrl}>Get quote</a>
            <a className="hp-btn sp-btn-glass" href={callUrl} target="_blank" rel="noopener noreferrer">Book a demo</a>
          </div>
          <div className="sp-card sp-author">
            <span className="sp-avatar" aria-hidden="true">WB</span>
            <div><h2>WOW BookSwitch Team</h2><p>Written by the WOW BookSwitch migration team{post.reviewer && <> and reviewed by {post.reviewer}</>}. <a href="/about">Meet the team</a>.</p></div>
          </div>
          <div className="sp-card">
            <h2>Related service</h2>
            <p style={{ display: 'flex', alignItems: 'center', gap: 10 }}><RouteLogos category={post.category} /><a href={service}>{post.category.replace(' → ', ' to ')}</a></p>
            <p style={{ marginTop: 8 }}><a href="/services">All migration services</a></p>
          </div>
        </aside>
      </div>
    </section>
    {related.length > 0 && <Section title="More Articles" intro="Continue reading our latest insights and migration guides.">
      <div className="sp-tiles sp-fly cols-3 sp-post-grid" data-reveal>{related.map((other, k) => <PostCard key={other.slug} post={other} k={k} />)}</div>
    </Section>}
    <Panel title="Send us your most complex file." text="We are so confident in our process that we invite you to send us your messiest, most complex QuickBooks Desktop file. We will convert it to Xero with 95%+ accuracy or give you a full refund." label="Get quote" href={quoteUrl} />
    <Closing title="Secure Your Data with WOW Backup & Restore" text="Automated daily backups and one-click restore to a brand-new Xero or QuickBooks Online organisation — attachments included, encrypted, and validated to the cent. From our sister service, WOW Backup & Restore." primary={['Explore WOW Backup & Restore', 'https://wowbackupandrestore.com/']} />
  </SitePage>;
}
