// SHOPORA Size Advisor - Step 2: Body Shape
// Segmented selectors for chest, stomach, hips with visual feedback

"use client";

import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { clsx } from "clsx";

const shapeOptions = {
  chest: [
    { value: "slim", label: "Slim", description: "Narrow chest, < 96 cm" },
    { value: "average", label: "Average", description: "Standard chest, 96-108 cm" },
    { value: "broad", label: "Broad", description: "Wide chest, > 108 cm" },
  ],
  stomach: [
    { value: "flat", label: "Flat", description: "Flat stomach, < 84 cm" },
    { value: "average", label: "Average", description: "Standard waist, 84-96 cm" },
    { value: "full", label: "Full", description: "Fuller waist, > 96 cm" },
  ],
  hips: [
    { value: "narrow", label: "Narrow", description: "Narrow hips, < 96 cm" },
    { value: "average", label: "Average", description: "Standard hips, 96-108 cm" },
    { value: "wide", label: "Wide", description: "Wide hips, > 108 cm" },
  ],
};

const areaLabels = {
  chest: "Chest",
  stomach: "Waist/Stomach",
  hips: "Hips",
};

const areaIcons = {
  chest: "🫁",
  stomach: "🍽️",
  hips: "🦵",
};

export function BodyShapeStep({
  bodyProfile,
  setBodyProfile,
  prevStep,
  nextStep,
  estimatedMeasurements,
}) {
  const areas = ["chest", "stomach", "hips"];

  return (
    <div className="space-y-8" role="region" aria-label="Step 2: Body Shape">
      {/* Progress indicator */}
      <div className="flex items-center gap-2" role="progressbar" aria-valuenow={2} aria-valuemin={1} aria-valuemax={3} aria-label="Step 2 of 3">
        <div className="flex-1 h-1 bg-sand-200 rounded-full overflow-hidden">
          <div className="h-full bg-navy-600 w-2/3 transition-all duration-300" />
        </div>
        <span className="text-sm text-zinc-500 font-medium">Step 2 of 3</span>
      </div>

      <div className="space-y-6">
        {areas.map((area) => (
          <fieldset key={area} className="space-y-4">
            <legend className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
              <span className="text-xl" aria-hidden="true">{areaIcons[area]}</span>
              <span>{areaLabels[area]}</span>
            </legend>

            <p className="text-sm text-zinc-500">
              Select the option that best describes your {areaLabels[area].toLowerCase()}
            </p>

            <div
              className="grid grid-cols-3 gap-3"
              role="radiogroup"
              aria-label={`${areaLabels[area]} shape`}
            >
              {shapeOptions[area].map((option) => (
                <label
                  key={option.value}
                  className={clsx(
                    "relative p-4 rounded-xl border-2 transition-all cursor-pointer group",
                    "focus-within:outline-none focus-within:ring-2 focus-within:ring-coral-500 focus-within:ring-offset-2",
                    bodyProfile[area] === option.value
                      ? "border-coral-500 bg-coral-50"
                      : "border-zinc-200 hover:border-coral-300 hover:bg-zinc-50"
                  )}
                >
                  <input
                    type="radio"
                    name={area}
                    value={option.value}
                    checked={bodyProfile[area] === option.value}
                    onChange={() => setBodyProfile(area, option.value)}
                    className="sr-only"
                    aria-label={option.label}
                  />

                  {/* Selection indicator */}
                  <div className={clsx(
                    "absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center transition-all",
                    bodyProfile[area] === option.value
                      ? "bg-coral-500 text-white border-2 border-white"
                      : "bg-transparent text-transparent"
                  )} aria-hidden="true">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>

                  <div className="text-center">
                    <div className={clsx(
                      "font-medium text-base transition-colors",
                      bodyProfile[area] === option.value ? "text-coral-700" : "text-zinc-900"
                    )}>
                      {option.label}
                    </div>
                    <div className={clsx(
                      "text-xs mt-1 transition-colors",
                      bodyProfile[area] === option.value ? "text-coral-600" : "text-zinc-500"
                    )}>
                      {option.description}
                    </div>
                  </div>

                  {/* Visual indicator bar */}
                  <div
                    className={clsx(
                      "mt-3 h-2 rounded-full bg-zinc-200 overflow-hidden transition-all",
                      bodyProfile[area] === option.value ? "bg-coral-200" : ""
                    )}
                    aria-hidden="true"
                  >
                    <div
                      className={clsx(
                        "h-full rounded-full transition-all duration-300",
                        bodyProfile[area] === option.value ? "bg-coral-500 w-full" : "w-0 bg-transparent"
                      )}
                    />
                  </div>
                </label>
              ))}
            </div>

            {/* Visual feedback - shows estimated measurement for this area */}
            {estimatedMeasurements && estimatedMeasurements[area] && (
              <div className="text-center p-3 bg-zinc-50 rounded-lg border border-zinc-200" role="status" aria-live="polite">
                <span className="text-xs text-zinc-500 uppercase tracking-wide">Estimated</span>
                <span className="text-lg font-bold text-navy-600 ml-1">{estimatedMeasurements[area]} cm</span>
              </div>
            )}
          </fieldset>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={prevStep}
          className="flex-1 py-3 px-6 bg-white text-navy-600 font-semibold rounded-xl border-2 border-navy-600 hover:bg-navy-50 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2"
          aria-label="Back to measurements"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          Back
        </button>
        <button
          type="button"
          onClick={nextStep}
          className="flex-1 py-3 px-6 bg-navy-600 text-white font-semibold rounded-xl hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2"
          aria-label="Get my size recommendation"
        >
          Get My Size
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default BodyShapeStep;