import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Mail } from 'lucide-react';
import { playTactileSound } from '../utils/sound';
import { TactileButton } from './TactileButton';

interface PrivacyPageProps {
  onBackHome: () => void;
}

const CONTACT_EMAIL = 'hello@symbiose.style';

const PRIVACY_PATH = '/confidentialite';

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onBackHome }) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const privacyUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${PRIVACY_PATH}`
      : PRIVACY_PATH;

  const handleCopyUrl = async () => {
    playTactileSound('wood');
    try {
      await navigator.clipboard.writeText(privacyUrl);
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
      aria-labelledby="privacy-policy-heading"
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
          <p className="text-[12px] font-medium tracking-[0.14em] text-[#4B5B4D] dark:text-[#8FA890]">
            100% privé · 100% hors ligne
          </p>
          <h1
            id="privacy-policy-heading"
            className="font-editorial mt-3 text-[clamp(2.2rem,4vw,3.35rem)] leading-[1.08] font-medium text-[var(--text-primary)]"
            style={{ textWrap: 'balance' }}
          >
            Politique de confidentialité
          </h1>
        </header>

        <div className="mt-9 space-y-9 text-[15px] leading-[1.82] font-light text-[var(--text-secondary)]">
          <section className="space-y-3">
            <h2 className="font-editorial text-[26px] leading-[1.2] font-medium text-[var(--text-primary)] sm:text-[28px]">
              Notre engagement
            </h2>
            <p>
              Symbiose a été conçue autour d&apos;un principe simple : le luxe
              de la discrétion absolue. L&apos;application fonctionne
              entièrement hors ligne. Vos données de style, votre profil
              chromatique et vos photos sont traités et conservés uniquement sur
              votre appareil.
            </p>
          </section>

          <section className="space-y-3 border-t border-[var(--border-soft)] pt-8">
            <h2 className="font-editorial text-[26px] leading-[1.2] font-medium text-[var(--text-primary)] sm:text-[28px]">
              Ce que nous ne faisons pas
            </h2>
            <ul className="space-y-3 pt-1">
              <li className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="tabular-nums text-[12px] font-medium text-[#C67B5C] dark:text-[#D58C6E]"
                >
                  01
                </span>
                <span>
                  <strong className="font-medium text-[var(--text-primary)]">
                    Aucun cloud
                  </strong>{' '}
                  : vos photos et vos données ne sont jamais transférées vers un
                  serveur.
                </span>
              </li>
              <li className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="tabular-nums text-[12px] font-medium text-[#24384A] dark:text-[#8FB0C9]"
                >
                  02
                </span>
                <span>
                  <strong className="font-medium text-[var(--text-primary)]">
                    Aucun tracking
                  </strong>{' '}
                  : l&apos;application ne contient aucun outil de suivi
                  publicitaire ni d&apos;analyse comportementale.
                </span>
              </li>
              <li className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="tabular-nums text-[12px] font-medium text-[#4B5B4D] dark:text-[#8FA890]"
                >
                  03
                </span>
                <span>
                  <strong className="font-medium text-[var(--text-primary)]">
                    Aucun cookie de tracking sur le site symbiose.style
                  </strong>{' '}
                  : votre navigation est 100% privée.
                </span>
              </li>
            </ul>
          </section>

          <section className="space-y-3 border-t border-[var(--border-soft)] pt-8">
            <h2 className="font-editorial text-[26px] leading-[1.2] font-medium text-[var(--text-primary)] sm:text-[28px]">
              Données que vous choisissez de nous transmettre
            </h2>
            <p>
              Lorsque vous nous écrivez à{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() => playTactileSound('wood')}
                className="font-medium text-[#A45D41] underline-offset-4 hover:underline dark:text-[#D58C6E]"
              >
                {CONTACT_EMAIL}
              </a>
              , les informations contenues dans votre message (adresse e-mail et
              contenu) sont utilisées uniquement pour vous répondre. Elles sont
              conservées le temps de vous répondre, puis supprimées. Ce canal de
              contact est externe à l&apos;application et n&apos;est pas utilisé
              par Symbiose pour le traitement de vos données de style.
            </p>
          </section>

          <section className="space-y-3 border-t border-[var(--border-soft)] pt-8">
            <h2 className="font-editorial text-[26px] leading-[1.2] font-medium text-[var(--text-primary)] sm:text-[28px]">
              Boutiques d&apos;applications
            </h2>
            <p>
              Le téléchargement de l&apos;application et, le cas échéant, les
              achats intégrés sont traités par l&apos;App Store (Apple) et
              Google Play (Google) selon leurs propres politiques de
              confidentialité. Symbiose n&apos;a pas accès à vos informations de
              paiement.
            </p>
          </section>

          <section className="space-y-3 border-t border-[var(--border-soft)] pt-8">
            <h2 className="font-editorial text-[26px] leading-[1.2] font-medium text-[var(--text-primary)] sm:text-[28px]">
              Vos droits
            </h2>
            <p>
              Conformément au Règlement général sur la protection des données
              (RGPD) et à la loi Informatique et Libertés, vous disposez
              d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
              de limitation et d&apos;opposition concernant les données vous
              concernant. Pour les données stockées dans l&apos;application, il
              vous suffit de les supprimer depuis votre appareil ou de
              désinstaller Symbiose. Pour toute autre demande, écrivez à{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() => playTactileSound('wood')}
                className="font-medium text-[#A45D41] underline-offset-4 hover:underline dark:text-[#D58C6E]"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <p>
              Vous pouvez également introduire une réclamation auprès de la CNIL
              (Commission nationale de l&apos;informatique et des libertés).
            </p>
          </section>

          <section className="space-y-3 border-t border-[var(--border-soft)] pt-8">
            <h2 className="font-editorial text-[26px] leading-[1.2] font-medium text-[var(--text-primary)] sm:text-[28px]">
              Responsable du traitement
            </h2>
            <p>
              Samir Loubani, joignable à{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() => playTactileSound('wood')}
                className="font-medium text-[#A45D41] underline-offset-4 hover:underline dark:text-[#D58C6E]"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 border-t border-[var(--border-soft)] pt-8">
            <h2 className="font-editorial text-[26px] leading-[1.2] font-medium text-[var(--text-primary)] sm:text-[28px]">
              Modifications
            </h2>
            <p>
              Cette politique peut être mise à jour pour refléter
              l&apos;évolution de l&apos;application ou de la réglementation. La
              version en vigueur est toujours celle publiée sur cette page.
            </p>
            <p className="pt-2 font-editorial text-[18px] italic text-[var(--text-primary)]">
              Dernière mise à jour : décembre 2026
            </p>
          </section>
        </div>

        {/* Quiet direct URL & contact bar */}
        <div className="mt-10 space-y-4 border-t border-[var(--border-hairline)] pt-7">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium tracking-[0.04em] text-[var(--text-muted)]">
                Lien direct de la page
              </p>
              <a
                href={PRIVACY_PATH}
                onClick={(e) => e.preventDefault()}
                className="block truncate text-[13px] font-medium text-[var(--text-primary)] select-all"
                title={privacyUrl}
              >
                {privacyUrl}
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

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={() => playTactileSound('wood')}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--text-primary)] underline-offset-4 hover:underline"
            >
              <Mail className="h-4 w-4 text-[#C67B5C] dark:text-[#D58C6E]" />
              <span>{CONTACT_EMAIL}</span>
            </a>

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
