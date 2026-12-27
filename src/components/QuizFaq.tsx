import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { QUIZ_FAQ_ITEMS, type CardTone } from '../data/symbioseContent';
import { playTactileSound } from '../utils/sound';

interface QuizFaqProps {
  isDark: boolean;
}

const ACCORDION_TONES: Record<
  CardTone,
  {
    bgLight: string;
    bgDark: string;
    borderLight: string;
    borderDark: string;
    accentLight: string;
    accentDark: string;
    buttonActiveLight: string;
    buttonActiveDark: string;
  }
> = {
  terracotta: {
    bgLight: 'linear-gradient(135deg, #ECE2DA 0%, #E8E4DA 100%)',
    bgDark: 'linear-gradient(135deg, #27201C 0%, #1F1D19 100%)',
    borderLight: 'rgba(198, 123, 92, 0.28)',
    borderDark: 'rgba(213, 140, 110, 0.28)',
    accentLight: '#A45D41',
    accentDark: '#E2A184',
    buttonActiveLight: '#C67B5C',
    buttonActiveDark: '#D58C6E',
  },
  navy: {
    bgLight: 'linear-gradient(135deg, #E2E6EA 0%, #E8E4DA 100%)',
    bgDark: 'linear-gradient(135deg, #1B232B 0%, #1F1D19 100%)',
    borderLight: 'rgba(36, 56, 74, 0.26)',
    borderDark: 'rgba(127, 160, 186, 0.28)',
    accentLight: '#24384A',
    accentDark: '#9CB8CE',
    buttonActiveLight: '#24384A',
    buttonActiveDark: '#6E8FA9',
  },
  sage: {
    bgLight: 'linear-gradient(135deg, #E1E6DF 0%, #E8E4DA 100%)',
    bgDark: 'linear-gradient(135deg, #1C231D 0%, #1F1D19 100%)',
    borderLight: 'rgba(75, 91, 77, 0.26)',
    borderDark: 'rgba(143, 168, 144, 0.28)',
    accentLight: '#3E4F40',
    accentDark: '#A3BDA4',
    buttonActiveLight: '#4B5B4D',
    buttonActiveDark: '#7C9B7E',
  },
  bronze: {
    bgLight: 'linear-gradient(135deg, #EAE2D6 0%, #E8E4DA 100%)',
    bgDark: 'linear-gradient(135deg, #251F18 0%, #1F1D19 100%)',
    borderLight: 'rgba(138, 94, 59, 0.28)',
    borderDark: 'rgba(207, 160, 114, 0.28)',
    accentLight: '#734D2E',
    accentDark: '#D8AE82',
    buttonActiveLight: '#8A5E3B',
    buttonActiveDark: '#C7996B',
  },
};

export const QuizFaq: React.FC<QuizFaqProps> = ({ isDark }) => {
  const [openId, setOpenId] = useState<string | null>(QUIZ_FAQ_ITEMS[0].id);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, number>>(
    {},
  );
  const [revealedIds, setRevealedIds] = useState<string[]>([
    QUIZ_FAQ_ITEMS[0].id,
  ]);

  const progress = Math.round(
    (revealedIds.length / QUIZ_FAQ_ITEMS.length) * 100,
  );
  const correctCount = QUIZ_FAQ_ITEMS.reduce((sum, item) => {
    return sum + (selectedChoices[item.id] === item.correctIndex ? 1 : 0);
  }, 0);

  const toggleItem = (id: string) => {
    playTactileSound('fabric');
    setOpenId((prev) => (prev === id ? null : id));
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleChoice = (questionId: string, choiceIndex: number) => {
    playTactileSound('wood');
    setSelectedChoices((prev) => ({ ...prev, [questionId]: choiceIndex }));
    setRevealedIds((prev) =>
      prev.includes(questionId) ? prev : [...prev, questionId],
    );
  };

  return (
    <div className="mx-auto max-w-[920px]">
      {/* Quiz Progress Strip */}
      <div
        className="mb-8 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-5"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2.5 text-[13px] font-medium text-[var(--text-primary)]">
            <span className="font-editorial text-[24px] tabular-nums leading-none text-[#C67B5C] dark:text-[#D58C6E]">
              {revealedIds.length} / {QUIZ_FAQ_ITEMS.length}
            </span>
            <span>questions explorées</span>
          </div>
          <div className="text-[12px] font-light text-[var(--text-secondary)]">
            {Object.keys(selectedChoices).length > 0 ? (
              <span className="tabular-nums">
                {correctCount} / {Object.keys(selectedChoices).length}{' '}
                {correctCount > 1 ? 'bonnes réponses' : 'bonne réponse'}
              </span>
            ) : (
              <span>Testez vos connaissances sur l’univers Symbiose</span>
            )}
          </div>
        </div>

        <div
          className="mt-3.5 h-[6px] w-full overflow-hidden rounded-full"
          style={{
            backgroundColor: isDark
              ? 'rgba(243, 239, 231, 0.10)'
              : 'rgba(31, 29, 26, 0.09)',
          }}
        >
          <div
            className="progress-sheen h-full rounded-full transition-transform duration-500 ease-out"
            style={{
              backgroundImage:
                'linear-gradient(90deg, #C67B5C 0%, #24384A 50%, #4B5B4D 100%)',
              transformOrigin: 'left center',
              transform: `scaleX(${progress / 100})`,
            }}
          />
        </div>
      </div>

      {/* Colored Quiz Accordions */}
      <div className="space-y-4">
        {QUIZ_FAQ_ITEMS.map((item, idx) => {
          const isOpen = openId === item.id;
          const tone = ACCORDION_TONES[item.tone];
          const accent = isDark ? tone.accentDark : tone.accentLight;
          const chosen = selectedChoices[item.id];
          const hasAnswered = chosen !== undefined;
          const isCorrect = chosen === item.correctIndex;

          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-[22px] transition-shadow duration-300"
              style={{
                background: isDark ? tone.bgDark : tone.bgLight,
                border: `1px solid ${isDark ? tone.borderDark : tone.borderLight}`,
                boxShadow: isOpen ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C67B5C] sm:px-7 sm:py-6"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className="tabular-nums text-[12px] font-medium shrink-0"
                    style={{ color: accent }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-editorial text-[22px] leading-[1.24] font-medium text-[var(--text-primary)] sm:text-[25px]">
                    {item.question}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 transition-transform duration-300"
                  style={{
                    color: accent,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </button>

              <div className={`accordion-panel ${isOpen ? 'is-open' : ''}`}>
                <div>
                  <div className="border-t border-[var(--border-hairline)] px-6 pt-5 pb-6 sm:px-7 sm:pb-7">
                    {/* Interactive Quiz Choices */}
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {item.choices.map((choice, cIdx) => {
                        const isPicked = chosen === cIdx;
                        const isRightChoice = cIdx === item.correctIndex;
                        const activeFill = isDark
                          ? tone.buttonActiveDark
                          : tone.buttonActiveLight;

                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => handleChoice(item.id, cIdx)}
                            className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-[13px] font-medium transition-all duration-200 active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C67B5C]"
                            style={{
                              borderColor:
                                isPicked || (hasAnswered && isRightChoice)
                                  ? activeFill
                                  : 'var(--border-hairline)',
                              backgroundColor:
                                isPicked && isRightChoice
                                  ? activeFill
                                  : isPicked && !isRightChoice
                                    ? isDark
                                      ? 'rgba(243,239,231,0.08)'
                                      : 'rgba(31,29,26,0.08)'
                                    : isDark
                                      ? 'rgba(20,19,17,0.42)'
                                      : 'rgba(255,255,255,0.56)',
                              color:
                                isPicked && isRightChoice
                                  ? isDark
                                    ? '#141311'
                                    : '#FAF7F2'
                                  : 'var(--text-primary)',
                            }}
                          >
                            <span>{choice}</span>
                            {hasAnswered && isRightChoice && (
                              <Check className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Reveal */}
                    <div className="mt-5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)]/55 px-4 py-3.5 sm:px-5">
                      {hasAnswered && (
                        <p
                          className="mb-1 text-[12px] font-medium tracking-[0.03em]"
                          style={{ color: accent }}
                        >
                          {isCorrect
                            ? 'Exact — voici l’essentiel :'
                            : 'Réponse précisée :'}
                        </p>
                      )}
                      <p className="text-[14px] leading-[1.7] font-light text-[var(--text-primary)]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
