import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';

export interface TourStep {
  // Valeurs de l'attribut data-tour à mettre en évidence ; la première trouvée sur la page est utilisée
  targets: string[];
  title: TranslationKey;
  text: TranslationKey;
}

interface OnboardingTourProps {
  steps: TourStep[];
  onClose: () => void;
}

const PADDING = 8;
const GUTTER = 16;
const CARD_WIDTH = 320;

function findTarget(targets: string[]): HTMLElement | null {
  for (const t of targets) {
    const el = document.querySelector<HTMLElement>(`[data-tour="${t}"]`);
    if (el) return el;
  }
  return null;
}

// Guide pas à pas : met en évidence un champ du formulaire et affiche une bulle d'explication.
// À afficher seulement quand il est ouvert : chaque ouverture repart de la première étape.
export function OnboardingTour({ steps, onClose }: OnboardingTourProps) {
  const { t } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);

  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;

  const measure = useCallback(() => {
    if (!step) return;
    const el = findTarget(step.targets);
    setRect(el ? el.getBoundingClientRect() : null);
  }, [step]);

  // Fait défiler jusqu'au champ, puis mesure sa position (pendant et après le défilement)
  useEffect(() => {
    if (!step) return;
    findTarget(step.targets)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const frame = window.requestAnimationFrame(measure);
    const timer = window.setTimeout(measure, 350);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [step, measure]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
      window.removeEventListener('keydown', onKey);
    };
  }, [measure, onClose]);

  if (!step) return null;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cardWidth = Math.min(CARD_WIDTH, vw - GUTTER * 2);

  // Bulle sous le champ si la place le permet, sinon au-dessus ; centrée si aucun champ trouvé
  let cardStyle: React.CSSProperties;
  if (rect) {
    const left = Math.min(Math.max(rect.left, GUTTER), vw - cardWidth - GUTTER);
    const spaceBelow = vh - rect.bottom;
    cardStyle =
      spaceBelow > 200
        ? { top: rect.bottom + PADDING + 8, left, width: cardWidth }
        : { bottom: vh - rect.top + PADDING + 8, left, width: cardWidth };
  } else {
    cardStyle = { top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: cardWidth };
  }

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      {rect ? (
        <div
          className="fixed rounded-lg ring-2 ring-primary transition-all duration-200 pointer-events-none"
          style={{
            top: rect.top - PADDING,
            left: rect.left - PADDING,
            width: rect.width + PADDING * 2,
            height: rect.height + PADDING * 2,
            boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.55)',
          }}
        />
      ) : (
        <div className="fixed inset-0 bg-black/55" />
      )}

      <div className="fixed rounded-lg border border-border bg-card text-card-foreground shadow-xl p-4" style={cardStyle}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 id="tour-title" className="font-semibold text-foreground">
            {t(step.title)}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('tour.skip')}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-muted-foreground mb-4">{t(step.text)}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">
            {t('tour.progress', { current: stepIndex + 1, total: steps.length })}
          </span>
          <div className="flex gap-2">
            {stepIndex > 0 && (
              <Button type="button" size="sm" variant="ghost" onClick={() => setStepIndex((i) => i - 1)}>
                {t('tour.previous')}
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              onClick={() => (isLast ? onClose() : setStepIndex((i) => i + 1))}
            >
              {isLast ? t('tour.finish') : t('tour.next')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
