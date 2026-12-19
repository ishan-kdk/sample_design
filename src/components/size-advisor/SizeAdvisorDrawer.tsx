"use client";

import { useEffect, useRef, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { clsx } from "clsx";
import { MeasurementStep } from "./MeasurementStep";
import { BodyShapeStep } from "./BodyShapeStep";
import { RecommendationStep } from "./RecommendationStep";
import type { BodyProfile } from "@/hooks/useSizeAdvisor";

interface SizeAdvisorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  step: 1 | 2 | 3;
  onStepChange: (step: 1 | 2 | 3) => void;
  measurements: {
    height: number;
    weight: number;
    heightUnit: "cm" | "ft-in";
    weightUnit: "kg" | "lb";
  };
  onMeasurementsChange: (measurements: typeof measurements) => void;
  bodyProfile: BodyProfile;
  onBodyProfileChange: (profile: BodyProfile) => void;
  recommendedSize: string | null;
  allScores: Array<{ size: string; score: number }>;
  estimatedMeasurements: {
    chest: number;
    waist: number;
    hips: number;
  } | null;
  fitAssessment: {
    overall: string;
    chest: string;
    waist: string;
    hips: string;
    length: string;
  };
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  onAddToCart: (size: string) => void;
  onSizeSelect: (size: string) => void;
}

const focusableSelectors = [
  "button:not([disabled])",
  "[href]",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export default function SizeAdvisorDrawer({
  isOpen,
  onClose,
  step,
  onStepChange,
  measurements,
  onMeasurementsChange,
  bodyProfile,
  onBodyProfileChange,
  recommendedSize,
  allScores,
  estimatedMeasurements,
  fitAssessment,
  product,
  onAddToCart,
  onSizeSelect,
}: SizeAdvisorDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const focusableElementsRef = useRef<HTMLElement[]>([]);

  // Update focusable elements
  const updateFocusableElements = useCallback(() => {
    if (drawerRef.current) {
      focusableElementsRef.current = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(focusableSelectors)
      ).filter((el) => el.offsetParent !== null);
    }
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab") {
        updateFocusableElements();
        const elements = focusableElementsRef.current;
        if (elements.length === 0) return;

        const firstElement = elements[0];
        const lastElement = elements[elements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }

      // Arrow key navigation for steps
      if (e.key === "ArrowRight" && step < 3) {
        e.preventDefault();
        onStepChange((step + 1) as 1 | 2 | 3);
      }
      if (e.key === "ArrowLeft" && step > 1) {
        e.preventDefault();
        onStepChange((step - 1) as 1 | 2 | 3);
      }
    },
    [isOpen, onClose, step, onStepChange, updateFocusableElements]
  );

  // Focus management on open/close
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      // Focus the drawer after animation
      setTimeout(() => {
        drawerRef.current?.focus();
        updateFocusableElements();
      }, 100);
    } else {
      document.body.style.overflow = "";
      previousActiveElement.current?.focus();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, updateFocusableElements]);

  // Trap focus
  useEffect(() => {
    if (!isOpen) return;

    const handleFocusIn = (e: FocusEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        e.preventDefault();
        focusableElementsRef.current[0]?.focus();
      }
    };

    document.addEventListener("focusin", handleFocusIn);
    return () => document.removeEventListener("focusin", handleFocusIn);
  }, [isOpen]);

  if (!isOpen) return null;

  const stepLabels = ["", "Measurements", "Body Shape", "Recommendation"];

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <MeasurementStep
            measurements={measurements}
            onChange={onMeasurementsChange}
            onNext={() => onStepChange(2)}
          />
        );
      case 2:
        return (
          <BodyShapeStep
            bodyProfile={bodyProfile}
            onChange={onBodyProfileChange}
            onPrev={() => onStepChange(1)}
            onNext={() => onStepChange(3)}
          />
        );
      case 3:
        return (
          <RecommendationStep
            recommendedSize={recommendedSize}
            allScores={allScores}
            estimatedMeasurements={estimatedMeasurements}
            fitAssessment={fitAssessment}
            product={product}
            onSizeSelect={onSizeSelect}
            onAddToCart={onAddToCart}
            onPrev={() => onStepChange(2)}
            onClose={onClose}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        tabIndex={-1}
        className={clsx(
          "fixed right-0 top-0 h-full z-50 flex flex-col bg-white shadow-2xl",
          "md:w-[480px] max-w-full",
          "transition-transform duration-300 ease-out"
        )}
        onKeyDown={handleKeyDown}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        aria-describedby="drawer-description"
      >
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-zinc-200 sticky top-0 bg-white z-10">
          <div>
            <h2 id="drawer-title" className="text-lg font-semibold text-zinc-900">
              Find Your Size
            </h2>
            <p id="drawer-description" className="text-sm text-zinc-500">
              {stepLabels[step]} — Step {step} of 3
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2"
            aria-label="Close size advisor"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Progress Indicator */}
        <div className="px-4 py-3 border-b border-zinc-100" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={3} aria-label="Size advisor progress">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <span
                  className={clsx(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                    s === step
                      ? "bg-coral-500 text-white"
                      : s < step
                      ? "bg-emerald-500 text-white"
                      : "bg-zinc-200 text-zinc-500"
                  )}
                  aria-current={s === step ? "step" : undefined}
                >
                  {s < step ? <ChevronRight className="w-4 h-4" /> : s}
                </span>
                {s < 3 && (
                  <div
                    className={clsx(
                        "hidden md:block w-16 h-1 mx-2 rounded transition-colors",
                        s < step ? "bg-emerald-500" : "bg-zinc-200"
                      )}
                  />
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-500 text-center mt-2">
            Step {step} of 3: {stepLabels[step]}
          </p>
        </div>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6" role="region" aria-label={stepLabels[step]}>
          {renderStep()}
        </main>

        {/* Footer Navigation */}
        <footer className="p-4 border-t border-zinc-200 bg-white sticky bottom-0">
          <div className="flex items-center justify-between">
            {step > 1 && (
              <button
                type="button"
                onClick={() => onStepChange((step - 1) as 1 | 2 | 3)}
                className="px-4 py-2 text-zinc-500 hover:text-zinc-700 text-sm font-medium flex items-center gap-1 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 rounded-lg"
                aria-label={`Back to ${stepLabels[step - 1]}`}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Back
              </button>
            )}
            {step < 3 && (
              <button
                type="button"
                className="px-4 py-2 text-coral-500 hover:text-coral-600 text-sm font-medium flex items-center gap-1 transition-colors focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2 rounded-lg"
                disabled
                aria-disabled="true"
              >
                Next
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </footer>
      </div>
    </>
  );
}