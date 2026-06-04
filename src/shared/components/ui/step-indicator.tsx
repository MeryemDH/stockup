/* -------------------------------------------------------------------------- */
/*                            Dependencies                                   */
/* -------------------------------------------------------------------------- */

import { Cog, InfoIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                            Component                                   */
/* -------------------------------------------------------------------------- */


export function StepIndicator({ currentStep }: { currentStep: number }) {
  const { i18n } = useTranslation();

  const STEPS = [
    {
      label: i18n.t('products.steps.info'),
      icon: <InfoIcon className="h-3.5 w-3.5" />
    },
    {
      label: i18n.t('products.steps.config'),
      icon: <Cog className="h-3.5 w-3.5" />
    }
  ];

  return (
    <div className="flex items-center gap-0 w-full">
      {STEPS.map((step, index) => {
        const isActive = index === currentStep;
        const isDone = index < currentStep;
        return (
          <div key={index} className="flex items-center flex-1 last:flex-none">
            <div className="flex items-center gap-2">
              <div
                className={`
                  flex items-center justify-center w-7 h-7 rounded-full border text-xs font-bold transition-all duration-300
                  ${isDone ? 'bg-(--primary) border-(--primary) text-white' : ''}
                  ${isActive ? 'border-(--primary) text-(--primary) bg-(--primary)/10' : ''}
                  ${!isActive && !isDone ? 'border-(--border) text-(--muted-foreground)' : ''}
                `}
              >
                {isDone ? '✓' : step.icon}
              </div>
              <span
                className={`text-xs font-medium transition-colors duration-300 ${
                  isActive ? 'text-(--foreground)' : 'text-(--muted-foreground)'
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={`flex-1 h-px mx-3 transition-all duration-500 ${
                  isDone ? 'bg-(--primary)' : 'bg-(--border)'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
