import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import type { ModalType } from '../data/symbioseContent';
import { playTactileSound } from '../utils/sound';
import { TactileButton } from './TactileButton';

interface InfoModalProps {
  modalType: ModalType;
  onClose: () => void;
}

const MODAL_CONTENT: Record<
  Exclude<ModalType, null>,
  { eyebrow: string; title: string; paragraphs: string[]; showContact?: boolean }
> = {
  mentions: {
    eyebrow: 'Informations',
    title: 'Mentions Légales',
    paragraphs: [
      "Symbiose · L'Atelier Officiel est le site vitrine officiel de l'application Symbiose.",
      "Pour toute demande relative au site ou à l'application, vous pouvez écrire à hello@symbiose.style.",
      '© 2026 Symbiose. Tous droits réservés.',
    ],
    showContact: true,
  },
  contact: {
    eyebrow: 'Écrire à l’Atelier',
    title: 'Contact',
    paragraphs: [
      "Une question sur Symbiose, le Studio Mix & Match ou le Cercle des Fondateurs ?",
      'Notre adresse officielle est à votre écoute :',
    ],
    showContact: true,
  },
  'download-ios': {
    eyebrow: 'Disponible sur iOS et Android',
    title: 'Symbiose sur App Store',
    paragraphs: [
      'Retrouvez Symbiose sur iOS pour découvrir votre profil unique, utiliser votre Studio Mix & Match et préserver la discrétion absolue de vos données hors ligne.',
      "Le Cercle des Fondateurs propose une offre unique et à vie pour les 500 premiers membres à 29€.",
    ],
    showContact: true,
  },
  'download-android': {
    eyebrow: 'Disponible sur iOS et Android',
    title: 'Symbiose sur Google Play',
    paragraphs: [
      'Retrouvez Symbiose sur Android pour découvrir votre profil unique, utiliser votre Studio Mix & Match et préserver la discrétion absolue de vos données hors ligne.',
      "Le Cercle des Fondateurs propose une offre unique et à vie pour les 500 premiers membres à 29€.",
    ],
    showContact: true,
  },
};

export const InfoModal: React.FC<InfoModalProps> = ({ modalType, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!modalType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playTactileSound('stone');
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalType, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [modalType]);

  if (!modalType) return null;

  const content = MODAL_CONTENT[modalType];
  const email = 'hello@symbiose.style';

  const handleCopy = async () => {
    playTactileSound('wood');
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="symbiose-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#141311]/55 backdrop-blur-sm transition-opacity"
        onClick={() => {
          playTactileSound('stone');
          onClose();
        }}
      />

      <div
        className="modal-animate relative z-10 w-full max-w-[500px] rounded-[26px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-7 sm:p-9"
        style={{ boxShadow: '0 32px 72px -20px rgba(0,0,0,0.45)' }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-black/8 bg-white p-1.5 shadow-sm">
              <img
                src="/assets/aistudio/Ic_ne_App_Store_ultime_081f22eb.png"
                alt="Symbiose"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-[0.06em] text-[#C67B5C] dark:text-[#D58C6E]">
                {content.eyebrow}
              </p>
              <h3
                id="symbiose-modal-title"
                className="font-editorial mt-0.5 text-[28px] leading-tight font-medium text-[var(--text-primary)]"
              >
                {content.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            aria-label="Fermer"
            onClick={() => {
              playTactileSound('stone');
              onClose();
            }}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-3.5 border-t border-[var(--border-hairline)] pt-5">
          {content.paragraphs.map((p) => (
            <p
              key={p}
              className="text-[14px] leading-[1.72] font-light text-[var(--text-secondary)]"
            >
              {p}
            </p>
          ))}
        </div>

        {content.showContact && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5">
            <a
              href={`mailto:${email}`}
              onClick={() => playTactileSound('wood')}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--text-primary)] underline-offset-4 hover:underline"
            >
              <Mail className="h-4 w-4 text-[#C67B5C] dark:text-[#D58C6E]" />
              <span>{email}</span>
            </a>
            <TactileButton
              variant="stone"
              size="sm"
              sound="wood"
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4B5B4D] dark:text-[#8FA890]" />
                  <span>Copié</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copier</span>
                </>
              )}
            </TactileButton>
          </div>
        )}

        <div className="mt-7 flex justify-end">
          <TactileButton
            variant="primary"
            size="sm"
            sound="stone"
            onClick={onClose}
          >
            Fermer
          </TactileButton>
        </div>
      </div>
    </div>
  );
};
