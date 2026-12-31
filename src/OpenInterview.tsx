import { useState } from 'react';
import { trackEvent } from './analytics';
import { openInterviewDemos, profile } from './content';
import { Icon } from './Icons';

const SITE_ORIGIN = 'https://www.dayshawnterry.com';

export function ShareLinkButton({
  path = '/',
  intro,
  label = 'Copy intro & link',
  target = 'home',
}: {
  path?: string;
  intro?: string;
  label?: string;
  target?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const url = `${SITE_ORIGIN}${path}`;
  const shareIntro = intro ?? profile.shareIntro;
  const payload = `${shareIntro}\n${url}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setError(false);
      trackEvent('share_link_copy', { target });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(true);
      window.setTimeout(() => setError(false), 2500);
    }
  }

  return (
    <span className="share-control">
      <button type="button" className="button" onClick={handleCopy}>
        <Icon name={copied ? 'check-mark' : 'copy'} />
        {copied ? 'Copied intro & link' : label}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Introduction and link copied to clipboard.' : error ? 'Clipboard copy unavailable.' : ''}
      </span>
    </span>
  );
}

export function DemoStrip() {
  return (
    <section className="open-interview wrap" id="demos" aria-labelledby="demos-title">
      <div className="oi-header">
        <div>
          <p className="role">Interactive demos</p>
          <h2 id="demos-title">Try the work directly</h2>
          <p className="intro">
            Open a live app or a saved replay. The dental office and Medicare claims are made up; Lineform
            uses data from sports providers.
          </p>
        </div>
        <ShareLinkButton />
      </div>

      <div className="oi-grid">
        {openInterviewDemos.map(demo => (
          <article className="oi-card" key={demo.id}>
            <p className="role">{demo.eyebrow}</p>
            <h3>{demo.title}</h3>
            <p>{demo.description}</p>
            <div className="links">
              <a
                href={demo.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('demo_click', { demo: demo.id })}
              >
                {demo.actionLabel}
                <Icon name="arrow-up-right" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={demo.studyHref}>
                {demo.studyLabel}
                <Icon name="arrow-right" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
