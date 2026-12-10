import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Timer, X } from 'lucide-react';
import { scaleIngredient } from '@/src/lib/utils/measurements';
import {
  loadCookingStepProgress,
  saveCookingStepProgress,
} from '@/src/lib/services/storageService';
import type { MeasurementSystem, Recipe } from '@/src/types/editorial';

interface CookingModeModalProps {
  recipe: Recipe;
  servings: number;
  measurementSystem: MeasurementSystem;
  onClose: () => void;
}

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.9);
  } catch {
    // Audio playback unavailable without user gesture
  }
}

export function CookingModeModal({
  recipe,
  servings,
  measurementSystem,
  onClose,
}: CookingModeModalProps) {
  const [stepIndex, setStepIndex] = useState<number>(() => {
    const saved = loadCookingStepProgress(recipe.slug);
    return Math.min(Math.max(saved, 0), recipe.steps.length - 1);
  });

  const currentStep = recipe.steps[stepIndex];
  const initialSeconds = (currentStep.durationMinutes ?? 0) * 60;
  const [secondsLeft, setSecondsLeft] = useState<number>(initialSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    saveCookingStepProgress(recipe.slug, stepIndex);
    setTimerRunning(false);
    setSecondsLeft((recipe.steps[stepIndex]?.durationMinutes ?? 0) * 60);
  }, [stepIndex, recipe.slug, recipe.steps]);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      playGentleChime();
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          playGentleChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setStepIndex((i) => Math.min(i + 1, recipe.steps.length - 1));
      }
      if (e.key === 'ArrowLeft') {
        setStepIndex((i) => Math.max(i - 1, 0));
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, recipe.steps.length]);

  const stepIngredients = recipe.ingredients.filter((ing) =>
    currentStep.ingredientIds?.includes(ing.id),
  );

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedClock = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cooking-mode-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#fcfcfa] text-[#1f1e1c]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#eae6dd] bg-white px-4 py-4 sm:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-[#156237] font-semibold">
            Cooking Mode · Step {stepIndex + 1} of {recipe.steps.length}
          </p>
          <h2 id="cooking-mode-title" className="font-editorial text-xl font-semibold text-[#1f1e1c] sm:text-2xl">
            {recipe.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Exit cooking mode"
          className="inline-flex h-11 items-center gap-2 border border-[#dcd7cb] bg-white px-4 text-xs font-medium uppercase tracking-wider text-[#1f1e1c] hover:border-[#1f1e1c]"
        >
          <X className="h-4 w-4" />
          <span>Exit</span>
        </button>
      </div>

      {/* Step progress strip */}
      <div className="h-1 w-full bg-[#eae6dd]">
        <div
          className="h-full bg-[#156237] transition-all duration-300"
          style={{ width: `${((stepIndex + 1) / recipe.steps.length) * 100}%` }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-12">
          {/* Instruction Focus */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.14em] text-[#635f57]">
              <span>{currentStep.phase}</span>
              {currentStep.temperature && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Oven / Heat: {currentStep.temperature}</span>
                </>
              )}
              {currentStep.durationMinutes && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Est. {currentStep.durationMinutes} min</span>
                </>
              )}
            </div>

            <h3 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#1f1e1c] sm:text-5xl">
              {currentStep.title}
            </h3>

            <p className="mt-6 text-lg leading-relaxed text-[#33302b] sm:text-2xl sm:leading-relaxed">
              {currentStep.instruction}
            </p>

            {currentStep.tip && (
              <div className="mt-8 border border-[#eae6dd] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#156237]">
                  Kitchen Note
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4f4b44]">{currentStep.tip}</p>
              </div>
            )}
          </div>

          {/* Timer & Ingredient Reminders */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-[#eae6dd] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#635f57]">
                  <Timer className="h-4 w-4 text-[#156237]" />
                  Step Timer
                </span>
                <span className="font-mono text-2xl font-medium tabular-nums text-[#1f1e1c]">
                  {formattedClock}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={secondsLeft === 0}
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 bg-[#156237] px-4 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#0f4d2a] disabled:opacity-40"
                >
                  {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{timerRunning ? 'Pause' : 'Start'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft((currentStep.durationMinutes ?? 0) * 60);
                  }}
                  aria-label="Reset timer"
                  className="inline-flex h-10 items-center justify-center border border-[#dcd7cb] bg-white px-3 text-xs text-[#1f1e1c] hover:border-[#1f1e1c]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex gap-2">
                {[1, 5, 10].map((addMin) => (
                  <button
                    key={addMin}
                    type="button"
                    onClick={() => setSecondsLeft((prev) => prev + addMin * 60)}
                    className="flex-1 border border-[#eae6dd] bg-[#faf9f6] py-1.5 font-mono text-xs text-[#4f4b44] hover:border-[#156237]"
                  >
                    +{addMin}m
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-[#eae6dd] bg-white p-5">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#635f57]">
                Ingredients for This Step ({servings} {recipe.servingLabel})
              </h4>
              {stepIngredients.length > 0 ? (
                <ul className="mt-3 space-y-2.5 text-sm text-[#33302b]">
                  {stepIngredients.map((ing) => {
                    const scaled = scaleIngredient(ing, recipe.servings, servings, measurementSystem);
                    return (
                      <li key={ing.id} className="border-b border-[#f0ede5] pb-2 last:border-b-0">
                        <span className="font-mono font-medium text-[#1f1e1c] tabular-nums">
                          {[scaled.quantityText, scaled.unitText].filter(Boolean).join(' ')}
                        </span>{' '}
                        <span>{ing.name}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-[#635f57]">
                  No new ingredients added during this step—focus on heat and timing.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom Step Navigation */}
      <div className="border-t border-[#eae6dd] bg-white px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="inline-flex h-12 items-center gap-2 border border-[#dcd7cb] bg-white px-5 text-sm font-medium text-[#1f1e1c] hover:border-[#1f1e1c] disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous Step</span>
          </button>

          <div className="hidden items-center gap-1.5 sm:flex">
            {recipe.steps.map((s, idx) => (
              <button
                key={s.stepNumber}
                type="button"
                aria-label={`Jump to step ${idx + 1}`}
                onClick={() => setStepIndex(idx)}
                className={`h-2.5 w-7 transition-colors ${
                  idx === stepIndex ? 'bg-[#156237]' : 'bg-[#e2ddd2] hover:bg-[#b8b1a3]'
                }`}
              />
            ))}
          </div>

          {stepIndex < recipe.steps.length - 1 ? (
            <button
              type="button"
              onClick={() => setStepIndex((i) => Math.min(recipe.steps.length - 1, i + 1))}
              className="inline-flex h-12 items-center gap-2 bg-[#156237] px-6 text-sm font-medium text-white hover:bg-[#0f4d2a]"
            >
              <span>Next Step</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-12 items-center gap-2 bg-[#156237] px-6 text-sm font-medium text-white hover:bg-[#0f4d2a]"
            >
              <span>Finish Cooking</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
