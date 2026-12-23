import { toneFor } from '@/lib/posts';

const Logo = ({ brand }) => brand === 'qb'
  ? <span className="hp-qb"><img src="/quickbooks-brand.svg" alt="" width="777" height="205" /></span>
  : <img className="hp-xero" src="/xero-brand.svg" alt="" width="62" height="62" />;
const routeBrands = { 'qbd-xero': ['qb', 'xero'], 'qbd-qbo': ['qb', 'qb'], 'xero-qbo': ['xero', 'qb'], 'qbo-xero': ['qb', 'xero'] };

// Source → target logo pair for a blog category.
export function RouteLogos({ category }) {
  const [a, b] = routeBrands[toneFor(category).slice(5)];
  return <span className="sp-logos" aria-hidden="true"><Logo brand={a} /><svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></svg><Logo brand={b} /></span>;
}

// Article card: route logos and colour bar, title, summary, reading time. k staggers the fly-in.
export function PostCard({ post, heading = 'h3', k = 0, tag }) {
  const Heading = heading;
  return <a className={'sp-tile sp-post ' + toneFor(post.category)} href={'/resources/blog/' + post.slug} style={{ '--k': k % 3 }}>
    {post.cover
      ? <img className="sp-post-cover" src={`/images/blog/${post.cover}-thumb.webp`} width="640" height="360" alt="" loading="lazy" decoding="async" />
      : <span className="sp-bar" aria-hidden="true" />}
    <span className="sp-post-in">
      <span style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}><RouteLogos category={post.category} /><span className="sp-pill">{tag ?? post.category}</span></span>
      <Heading>{post.title}</Heading>
      <p>{post.description}</p>
      <span className="sp-post-foot"><span>{post.readMinutes} min read · {post.published}</span><b>Read article →</b></span>
    </span>
  </a>;
}
