import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Mail } from 'lucide-react';
import { playTactileSound } from '../utils/sound';
import { TactileButton } from './TactileButton';

interface ContactPageProps {
  onBackHome: () => void;
}

const CONTACT_EMAIL = 'hello@symbiose.style';
const CONTACT_PATH = '/contact';

export const ContactPage: React.FC<ContactPageProps> = ({ onBackHome }) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const contactUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${CONTACT_PATH}`
      : CONTACT_PATH;

  const handleCopyUrl = async () => {
    playTactileSound('wood');
    try {
      await navigator.clipboard.writeText(contactUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2400);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    playTactileSound('wood');
    onBackHome();
  };

  return (
    <section
      aria-labelledby="contact-page-heading"
      className="mx-auto max-w-[820px] px-5 pt-10 pb-24 sm:px-8 sm:pt-14 sm:pb-28 lg:px-10"
    >
      <div className="mb-10">
        <a
          href="/"
          onClick={handleBackClick}
          className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.02em] text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[#C67B5C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C67B5C] dark:hover:text-[#D58C6E]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
          <span>Retour à l’accueil</span>
        </a>
      </div>

      <article
        className="rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-10 sm:px-12 sm:py-14"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <header className="border-b border-[var(--border-hairline)] pb-8">
          <p className="text-[12px] font-medium tracking-[0.14em] text-[#C67B5C] dark:text-[#D58C6E]">
            Support — Symbiose Atelier
          </p>
          <h1
            id="contact-page-heading"
            className="font-editorial mt-3 text-[clamp(2.2rem,4vw,3.35rem)] leading-[1.08] font-medium text-[var(--text-primary)]"
            style={{ textWrap: 'balance' }}
          >
            Écrire à l&apos;Atelier
          </h1>
        </header>

        <div className="mt-9 space-y-5 text-[15px] leading-[1.82] font-light text-[var(--text-secondary)] sm:text-[16px]">
          <p>
            Une question sur Symbiose, le Studio Mix &amp; Match ou nos offres ?
          </p>
          <p>Notre adresse officielle est à votre écoute :</p>
          <p className="pt-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={() => playTactileSound('wood')}
              className="font-editorial inline-flex items-center gap-3 text-[28px] leading-tight font-medium text-[#A45D41] underline-offset-8 transition-colors hover:underline dark:text-[#D58C6E] sm:text-[34px]"
            >
              <Mail
                className="h-6 w-6 shrink-0 text-[#C67B5C] dark:text-[#D58C6E]"
                strokeWidth={1.6}
              />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </p>
        </div>

        {/* Quiet direct URL & return bar */}
        <div className="mt-12 space-y-4 border-t border-[var(--border-hairline)] pt-7">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium tracking-[0.04em] text-[var(--text-muted)]">
                Lien direct de la page
              </p>
              <a
                href={CONTACT_PATH}
                onClick={(e) => e.preventDefault()}
                className="block truncate text-[13px] font-medium text-[var(--text-primary)] select-all"
                title={contactUrl}
              >
                {contactUrl}
              </a>
            </div>
            <TactileButton
              variant="stone"
              size="sm"
              sound="wood"
              onClick={handleCopyUrl}
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4B5B4D] dark:text-[#8FA890]" />
                  <span>URL copiée</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copier l’URL</span>
                </>
              )}
            </TactileButton>
          </div>

          <div className="flex justify-end pt-1">
            <TactileButton
              variant="primary"
              size="sm"
              sound="stone"
              onClick={onBackHome}
            >
              Retour à l’accueil
            </TactileButton>
          </div>
        </div>
      </article>
    </section>
  );
};
