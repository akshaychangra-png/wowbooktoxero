// Reads a company's public homepage for the migration planner: name, description, region and
// business signals. Only public HTML is read, nothing is stored, and private network addresses
// are refused so the endpoint cannot be pointed at internal hosts.
import { lookup } from 'node:dns/promises';
import { request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { BlockList, isIP } from 'node:net';
import { websiteDomain } from '../../quickbooks-desktop-to-xero/plan/website';

export const dynamic = 'force-dynamic';

const MAX_BYTES = 700_000;
const TIMEOUT_MS = 7000;

const restricted = new BlockList();
for (const [address, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24],
  ['203.0.113.0', 24], ['224.0.0.0', 3],
]) restricted.addSubnet(address, prefix, 'ipv4');
for (const [address, prefix] of [
  ['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20],
]) restricted.addSubnet(address, prefix, 'ipv6');

const globalIPv6 = new BlockList();
globalIPv6.addSubnet('2000::', 3, 'ipv6');

async function publicAddress(url, signal) {
  const hostname = url.hostname.replace(/^\[|\]$/g, '');
  if (!['http:', 'https:'].includes(url.protocol) || url.port || url.username || url.password
      || /(?:^|\.)(?:localhost|local|internal)\.?$/i.test(hostname)) throw new Error('blocked');
  const family = isIP(hostname);
  const addresses = family ? [{ address: hostname, family }] : await lookup(hostname, { all: true });
  signal.throwIfAborted();
  if (!addresses.length || addresses.some(({ address, family }) => {
    if (family === 4) return restricted.check(address, 'ipv4');
    return family !== 6 || !globalIPv6.check(address, 'ipv6') || restricted.check(address, 'ipv6');
  })) throw new Error('blocked');
  return addresses[0];
}

function requestPage(url, pinned, signal) {
  const request = url.protocol === 'https:' ? httpsRequest : httpRequest;
  return new Promise((resolve, reject) => {
    const req = request(url, {
      signal,
      agent: false,
      family: pinned.family,
      // Connect to the validated address while retaining the original Host and TLS name.
      lookup: (_host, options, callback) => options.all
        ? callback(null, [pinned])
        : callback(null, pinned.address, pinned.family),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; WOWBookSwitchPlanner/1.0)', accept: 'text/html,application/xhtml+xml', 'accept-encoding': 'identity' },
    }, resolve);
    req.on('error', reject);
    req.end();
  });
}

async function fetchPage(startUrl, signal) {
  let url = new URL(startUrl);
  const started = Date.now();
  for (let hop = 0; hop < 4; hop++) {
    const address = await publicAddress(url, signal);
    const response = await requestPage(url, address, signal);
    const { statusCode: status, headers } = response;
    if (status >= 300 && status < 400 && headers.location) {
      response.destroy();
      url = new URL(headers.location, url);
      continue;
    }
    if (status < 200 || status >= 300 || !/^(text\/html|application\/xhtml\+xml)(?:;|$)/i.test(headers['content-type'] ?? '')) {
      response.destroy();
      throw new Error('not-html');
    }
    let html = '', bytes = 0;
    const decoder = new TextDecoder();
    for await (const chunk of response) {
      const remaining = MAX_BYTES - bytes;
      html += decoder.decode(chunk.subarray(0, remaining), { stream: true });
      bytes += Math.min(chunk.length, remaining);
      if (bytes === MAX_BYTES) break;
    }
    html += decoder.decode();
    return { url: url.href, status, ms: Date.now() - started, html, bytes };
  }
  throw new Error('redirects');
}

function safeIcon(href, pageUrl) {
  if (!href) return null;
  try {
    const icon = new URL(decode(href), pageUrl);
    return icon.origin === new URL(pageUrl).origin && !icon.username && !icon.password ? icon.href : null;
  } catch { return null; }
}

const decode = text => text.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/\s+/g, ' ').trim();
const meta = (html, key) => {
  const tag = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${key}["'][^>]*>`, 'i'))?.[0];
  return tag ? decode(tag.match(/content=["']([^"']*)["']/i)?.[1] ?? '') : '';
};

// Region decides the tax setup in Xero, so it is the most useful thing the website can tell us.
const REGIONS = {
  US: { name: 'United States', tax: 'Sales tax', currency: 'USD' },
  CA: { name: 'Canada', tax: 'GST/HST', currency: 'CAD' },
  UK: { name: 'United Kingdom', tax: 'VAT and Making Tax Digital', currency: 'GBP' },
  AU: { name: 'Australia', tax: 'GST and BAS', currency: 'AUD' },
  NZ: { name: 'New Zealand', tax: 'GST', currency: 'NZD' },
  IE: { name: 'Ireland', tax: 'VAT', currency: 'EUR' },
  ZA: { name: 'South Africa', tax: 'VAT', currency: 'ZAR' },
  SG: { name: 'Singapore', tax: 'GST', currency: 'SGD' },
};

function detectRegion(domain, lang, text) {
  const tld = domain.split('.').slice(-2).join('.');
  const byTld = { 'com.au': 'AU', 'net.au': 'AU', 'org.au': 'AU', 'co.nz': 'NZ', 'org.nz': 'NZ', 'co.uk': 'UK', 'org.uk': 'UK', 'ca': 'CA', 'ie': 'IE', 'co.za': 'ZA', 'sg': 'SG', 'com.sg': 'SG', 'us': 'US', 'uk': 'UK', 'au': 'AU', 'nz': 'NZ' };
  const last = domain.split('.').pop();
  if (byTld[tld]) return { code: byTld[tld], source: 'Website domain .' + tld };
  if (byTld[last]) return { code: byTld[last], source: 'Website domain .' + last };
  const langRegion = lang.match(/-(us|ca|gb|au|nz|ie|za|sg)$/i)?.[1]?.toUpperCase();
  if (langRegion) return { code: langRegion === 'GB' ? 'UK' : langRegion, source: 'Page language ' + lang };
  // Score every region by how many of its signals appear; a page that lists several tax
  // authorities (as service pages often do) then does not decide the region on its own.
  const hints = {
    US: [/\+1[\s(.-]*\d{3}[\s).-]*\d{3}/g, /\b[A-Z][a-z]+,? (AL|AZ|CA|CO|CT|FL|GA|IL|MA|MD|MI|MN|NC|NJ|NY|OH|OR|PA|TN|TX|VA|WA|WI) \d{5}\b/g, /\bLLC\b/g, /\bCPAs?\b/g],
    CA: [/\bGST\/HST\b/g, /\b(Ontario|British Columbia|Alberta|Quebec|Manitoba)\b/g, /\b[A-Z]\d[A-Z] ?\d[A-Z]\d\b/g],
    UK: [/\+44[\s\d(]/g, /\bVAT (reg|number|no)\b/gi, /\bCompanies House\b/g, /£\s?\d/g, /\b[A-Z]{1,2}\d{1,2}[A-Z]? \d[A-Z]{2}\b/g],
    AU: [/\+61[\s\d(]/g, /\bABN\b/g, /\b(NSW|VIC|QLD|WA|SA|TAS|ACT) \d{4}\b/g, /\bA\$\s?\d/g],
    NZ: [/\+64[\s\d(]/g, /\bNew Zealand\b/g, /\b(Auckland|Wellington|Christchurch)\b/g, /\bNZ\$\s?\d/g],
    IE: [/\+353[\s\d(]/g, /\b(Dublin|Cork|Galway)\b/g, /\bEircode\b/g],
    ZA: [/\+27[\s\d(]/g, /\b(Johannesburg|Cape Town|Pretoria|Durban)\b/g, /\bR\s?\d{2,}/g],
    SG: [/\+65[\s\d(]/g, /\bSingapore \d{6}\b/g, /\bUEN\b/g],
  };
  const scores = Object.entries(hints).map(([code, patterns]) => [code, patterns.reduce((sum, pattern) => sum + Math.min(3, (text.match(pattern) ?? []).length), 0)]).sort((x, y) => y[1] - x[1]);
  if (scores[0][1] >= 2 && scores[0][1] > scores[1][1]) return { code: scores[0][0], source: 'Phone numbers and addresses on the homepage' };
  return null;
}

function detectProfile(text, html) {
  const t = text.toLowerCase();
  const has = words => words.filter(word => t.includes(word));
  const firm = has(['accounting firm', 'cpa firm', 'our accountants', 'bookkeeping services', 'accounting services', 'tax preparation', 'tax planning', 'chartered accountants', 'certified public accountant', 'proadvisor', 'xero partner', 'xero advisor', 'payroll services', 'fractional cfo', 'audit and assurance']);
  const commerce = has(['add to cart', 'shop now', 'free shipping', 'checkout', 'our products', 'wholesale', 'inventory']);
  const software = has(['free trial', 'pricing', 'subscription', 'sign up', 'log in', 'api', 'platform', 'plans', 'per month', 'saas']);
  const nonprofit = has(['donate', 'donation', 'charity', 'non-profit', 'nonprofit', 'volunteer']);
  const platforms = [];
  if (/cdn\.shopify\.com|myshopify\.com/i.test(html)) platforms.push('Shopify');
  if (/woocommerce/i.test(html)) platforms.push('WooCommerce');
  if (/js\.stripe\.com/i.test(html)) platforms.push('Stripe');
  if (/paypal\.com\/sdk|paypalobjects/i.test(html)) platforms.push('PayPal');
  if (/squareup\.com|square\.site/i.test(html)) platforms.push('Square');
  let type = 'business', evidence = [];
  if (firm.length >= 2) { type = 'firm'; evidence = firm; }
  else if (commerce.length >= 2 || platforms.some(p => ['Shopify', 'WooCommerce'].includes(p))) { type = 'commerce'; evidence = commerce.length ? commerce : platforms; }
  else if (nonprofit.length >= 2) { type = 'nonprofit'; evidence = nonprofit; }
  else if (software.length >= 3) { type = 'software'; evidence = software; }
  return {
    type, evidence: evidence.slice(0, 3), platforms,
    mentionsQuickBooks: /quickbooks/i.test(text), mentionsXero: /\bxero\b/i.test(text),
    multiCurrency: /multi-currency|multiple currencies|worldwide shipping|ship internationally|offices in/i.test(text),
  };
}

export async function GET(request) {
  const domain = websiteDomain(request.nextUrl.searchParams.get('domain') ?? '');
  if (!domain) return Response.json({ ok: false, reason: 'Enter a company website such as example.com.' }, { status: 400 });
  try {
    const signal = AbortSignal.timeout(TIMEOUT_MS);
    let page;
    try { page = await fetchPage('https://' + domain + '/', signal); }
    catch (error) {
      signal.throwIfAborted();
      if (error.message === 'blocked') throw error;
      page = await fetchPage('http://' + domain + '/', signal);
    }
    const { html } = page;
    const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, ' ');
    const text = decode(body.replace(/<[^>]+>/g, ' ')).slice(0, 60000);
    const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '');
    const siteName = meta(html, 'og:site_name') || title.split(/\s[|–—-]\s/)[0] || domain;
    const description = meta(html, 'description') || meta(html, 'og:description');
    const lang = html.match(/<html[^>]*\blang=["']([^"']+)["']/i)?.[1] ?? '';
    const iconHref = html.match(/<link[^>]+rel=["'][^"']*icon[^"']*["'][^>]*>/i)?.[0]?.match(/href=["']([^"']+)["']/i)?.[1];
    const links = new Set([...html.matchAll(/<a[^>]+href=["']([^"'#]+)["']/gi)].map(m => { try { const u = new URL(m[1], page.url); return u.hostname.replace(/^www\./, '') === new URL(page.url).hostname.replace(/^www\./, '') ? u.pathname : null; } catch { return null; } }).filter(Boolean));
    const region = detectRegion(domain, lang, text);
    return Response.json({
      ok: page.status < 400,
      status: page.status,
      ms: page.ms,
      bytes: page.bytes,
      finalUrl: page.url,
      name: siteName.slice(0, 80),
      title: title.slice(0, 140),
      description: description.slice(0, 260),
      icon: safeIcon(iconHref, page.url),
      lang,
      pages: links.size,
      region: region ? { ...region, ...REGIONS[region.code] } : null,
      profile: detectProfile(text, html),
    }, { headers: { 'cache-control': 'no-store' } });
  } catch (error) {
    const reason = error.message === 'blocked' ? 'That address is not a public website.' : error.name === 'TimeoutError' ? 'The website took too long to respond.' : 'The website could not be reached.';
    return Response.json({ ok: false, reason }, { status: 200, headers: { 'cache-control': 'no-store' } });
  }
}
