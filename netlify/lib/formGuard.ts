import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Server-side defenses for the website forms. Anything the browser reports
 * (how long the form was open, which fields it has) can be forged by a script
 * that POSTs the endpoint directly, so each check here rests on something the
 * server controls instead. From the RMWS build.
 */

// ─── Form token ──────────────────────────────────────────────────────────────
// The page asks for a signed timestamp when a form appears and sends it back
// on submit. A submission without one never loaded the page; one returned too
// soon was filled in faster than a person types; one a day old was replayed.
// The signing key is FORM_TOKEN_SECRET, or derived from a secret the site
// already holds, so the check works without another environment variable.

const MAX_TOKEN_AGE_SECONDS = 24 * 60 * 60;

function signingKey(): string | null {
  const base = process.env.FORM_TOKEN_SECRET || process.env.RESEND_API_KEY || process.env.FORMS_INTAKE_SECRET;
  return base ? createHash('sha256').update(`pws-form-token:${base}`).digest('hex') : null;
}

const sign = (key: string, issued: string) => createHmac('sha256', key).update(issued).digest('base64url');

export function issueToken(): string | null {
  const key = signingKey();
  if (!key) return null;
  const issued = String(Math.floor(Date.now() / 1000));
  return `${issued}.${sign(key, issued)}`;
}

/** Null when the token is good; otherwise the message to show the visitor. */
export function checkToken(token: unknown, minimumSeconds: number): string | null {
  const key = signingKey();
  if (!key) return null; // nothing to sign with: fall back to the other checks
  const reload = 'This form has expired. Please reload the page and try again.';
  if (typeof token !== 'string' || !/^\d+\.[\w-]+$/.test(token)) return reload;
  const [issued, mac] = token.split('.');
  const expected = Buffer.from(sign(key, issued));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return reload;
  const age = Date.now() / 1000 - Number(issued);
  if (age > MAX_TOKEN_AGE_SECONDS) return reload;
  if (age < minimumSeconds) return 'That was submitted a little too quickly. Please try again.';
  return null;
}

// ─── Same-site requests ──────────────────────────────────────────────────────

/** Browsers always send Origin on a cross-site POST; it must be this site. */
export function fromThisSite(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true; // same-origin fetches may omit it; the token still applies
  try {
    return new URL(origin).host === new URL(req.url).host;
  } catch {
    return false;
  }
}

// ─── Content ─────────────────────────────────────────────────────────────────
// SEO and "guest post" spam is made of links; real inquiries rarely carry more
// than one or two. A match is kept out of the email but still stored in the
// dashboard inbox (archived, with the reason), so a false positive isn't lost.

const LINK = /\bhttps?:\/\/|\bwww\.[a-z0-9-]+\.[a-z]{2,}/gi;
const MARKUP = /<a\s+href|\[url[=\]]|\[link[=\]]/i;

export function spamReason(values: string[]): string | null {
  const text = values.join('\n');
  if (MARKUP.test(text)) return 'contains link markup';
  const links = text.match(LINK)?.length ?? 0;
  if (links > 2) return `contains ${links} links`;
  return null;
}

// ─── Sender ──────────────────────────────────────────────────────────────────
// Cold-outreach tools send from throwaway sending subdomains such as
// `jane.doe@team.akronagency.co`: the parent domain has no website and no mail
// of its own, and the subdomain's MX points at a bulk-sending provider. Every
// message the old form let through (Nov–Dec 2026) looked like this. A person
// writing from work or home almost never has a `team.` / `mail.` / `go.`
// prefix on their address (institutions excepted).

// `mail.` and `email.` are left out: universities and some ISPs use them for real people.
const OUTREACH_LABELS = new Set(['team', 'go', 'get', 'try', 'hello', 'hi', 'reach', 'connect', 'outreach', 'meet', 'join', 'grow']);
/** Institutions whose subdomains are ordinary addresses */
const INSTITUTIONAL = /\.(edu|gov|mil|k12\.[a-z]{2}\.us)$|\.(ac|edu|gov)\.[a-z]{2}$/;

/** Mail hosts seen behind that traffic. Extend as new ones appear in the inbox. */
const OUTREACH_MX = ['creekgate.co', 'mailsequoia.com'];

export interface SenderCheck {
  /** Show the visitor this and refuse: the address can't receive a reply. */
  invalid?: string;
  /** Deliver to the archive only, with this reason. */
  spam?: string;
}

const withTimeout = <T>(p: Promise<T>, ms: number) =>
  Promise.race([p, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))]);

export async function checkSender(email: string): Promise<SenderCheck> {
  const domain = email.split('@').pop()!.toLowerCase().replace(/\.$/, '');
  const labels = domain.split('.');
  if (labels.length >= 3 && OUTREACH_LABELS.has(labels[0]) && !INSTITUTIONAL.test(domain)) return { spam: `sender uses a bulk-mail subdomain, ${domain}` };

  // DNS is a best effort: a slow or failed lookup never blocks a message
  try {
    const { promises: dns } = await import('node:dns');
    const mx = await withTimeout(dns.resolveMx(domain), 2500).catch((err: NodeJS.ErrnoException) => {
      if (err?.code === 'ENOTFOUND' || err?.code === 'ENODATA') return [];
      throw err;
    });
    if (mx.length === 0) {
      // No MX: mail falls back to the A record; with neither, nothing can reply
      const a = await withTimeout(dns.resolve4(domain), 2500).catch(() => []);
      if (a.length === 0) return { invalid: 'That email domain can’t receive mail. Please check the address.' };
    }
    const host = mx.find((r) => OUTREACH_MX.some((bad) => r.exchange.toLowerCase().replace(/\.$/, '').endsWith(bad)));
    if (host) return { spam: `sender's mail runs through a bulk-sending service, ${host.exchange}` };
  } catch {
    /* lookup timed out or failed: judge on the other checks */
  }
  return {};
}

// ─── Pitches ─────────────────────────────────────────────────────────────────
// What the outreach says: selling SEO, leads, design or staff to a web agency.
// One phrase can appear in a real inquiry; two or more is a pitch.

const PITCH = [
  /\bseo\b/i, /\bbacklinks?\b/i, /\bguest post/i, /first page of google/i, /\brank(ing)? (higher|on google|#?1)\b/i,
  /lead gen(eration)?\b/i, /\b(qualified|more) (leads|appointments)\b/i, /\bbook(ed)? (a|more) (call|meetings?|appointments?)\b/i,
  /\bwhite[- ]label/i, /\boutsourc/i, /\boffshore\b/i, /\bvirtual assistants?\b/i, /\bdedicated developers?\b/i,
  /\bredesign (your|the) (website|site)\b/i, /\bI (noticed|came across|was (looking at|checking out)) your (website|site|agency|company)\b/i,
  /\b(partnership|collaboration) opportunit/i, /\bquick question\b/i, /\b(15|10|20)[- ]min(ute)? (call|chat)\b/i,
  /\bcalendly\.com\b/i, /\b(reply|respond) (with )?["“]?(stop|no|unsubscribe)/i, /\bunsubscribe\b/i,
  /\b(funding|loan|merchant cash|capital) (offer|approval|options)\b/i, /\bcase stud(y|ies) of (clients|businesses) like you/i,
  /\bincrease (your )?(revenue|sales|traffic) by\b/i, /\bAI (agents?|automation|chatbot)s? (for|to help) your\b/i,
];

export function pitchReason(text: string): string | null {
  const hits = PITCH.filter((re) => re.test(text)).length;
  return hits >= 2 ? `reads like a sales pitch, ${hits} pitch phrases` : null;
}

// ─── Human check (optional) ──────────────────────────────────────────────────
// Cloudflare Turnstile: invisible for most visitors, stops scripted browsers.
// Off until TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY are both set.

export const turnstileSiteKey = () =>
  process.env.TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY ? process.env.TURNSTILE_SITE_KEY : null;

/** Null when verified (or Turnstile is off); otherwise the message to show. */
export async function checkTurnstile(response: unknown, ip: string | null): Promise<string | null> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.TURNSTILE_SITE_KEY) return null;
  const retry = 'We couldn’t confirm you’re not a bot. Please reload the page and try again.';
  if (typeof response !== 'string' || !response) return retry;
  try {
    const form = new URLSearchParams({ secret, response, ...(ip ? { remoteip: ip } : {}) });
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(5000),
    });
    const out = (await res.json()) as { success?: boolean };
    return out.success ? null : retry;
  } catch (err) {
    // Cloudflare unreachable: let the other checks decide rather than lose a real message
    console.error('Turnstile verification failed:', err);
    return null;
  }
}
