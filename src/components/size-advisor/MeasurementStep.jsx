// SHOPORA Size Advisor - Step 1: Measurements
// Height/Weight inputs with unit toggles, plus/minus buttons, live preliminary estimate

"use client";

import { useEffect } from "react";
import { Minus, Plus, Ruler, Scale, ArrowRight, Info } from "lucide-react";
import { clsx } from "clsx";

export function MeasurementStep({
  heightCm,
  weightKg,
  units,
  heightUnit,
  weightUnit,
  setHeight,
  setWeight,
  setHeightUnit,
  setWeightUnit,
  nextStep,
  category,
  setCategory,
  formatHeight,
  formatWeight,
  getHeightValue,
  getWeightValue,
  getHeightLimits,
  getWeightLimits,
  estimatedMeasurements,
}) {
  // Handle keyboard input for sliders
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName !== "INPUT" && e.target.tagName !== "BUTTON") return;
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleHeightChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    if (units.height === "cm") {
      setHeight(value);
    } else {
      // Convert ft-in to cm: value is total inches
      setHeight(Math.round(value * 2.54));
    }
  };

  const handleWeightChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    if (units.weight === "kg") {
      setWeight(value);
    } else {
      // Convert lb to kg
      setWeight(Math.round(value / 2.20462));
    }
  };

  const incrementHeight = () => {
    const limits = getHeightLimits();
    const current = getHeightValue();
    if (current < limits.max) {
      if (units.height === "cm") {
        setHeight(current + 1);
      } else {
        setHeight(Math.round((current + 1) * 2.54));
      }
    }
  };

  const decrementHeight = () => {
    const limits = getHeightLimits();
    const current = getHeightValue();
    if (current > limits.min) {
      if (units.height === "cm") {
        setHeight(current - 1);
      } else {
        setHeight(Math.round((current - 1) * 2.54));
      }
    }
  };

  const incrementWeight = () => {
    const limits = getWeightLimits();
    const current = getWeightValue();
    if (current < limits.max) {
      if (units.weight === "kg") {
        setWeight(current + 1);
      } else {
        setWeight(Math.round((current + 1) / 2.20462));
      }
    }
  };

  const decrementWeight = () => {
    const limits = getWeightLimits();
    const current = getWeightValue();
    if (current > limits.min) {
      if (units.weight === "kg") {
        setWeight(current - 1);
      } else {
        setWeight(Math.round((current - 1) / 2.20462));
      }
    }
  };

  const heightLimits = getHeightLimits();
  const weightLimits = getWeightLimits();
  const heightValue = getHeightValue();
  const weightValue = getWeightValue();

  return (
    <div className="space-y-8" role="region" aria-label="Step 1: Body Measurements">
      {/* Progress indicator */}
      <div className="flex items-center gap-2" role="progressbar" aria-valuenow={1} aria-valuemin={1} aria-valuemax={3} aria-label="Step 1 of 3">
        <div className="flex-1 h-1 bg-sand-200 rounded-full overflow-hidden">
          <div className="h-full bg-navy-600 w-1/3 transition-all duration-300" />
        </div>
        <span className="text-sm text-zinc-500 font-medium">Step 1 of 3</span>
      </div>

      {/* Category selector */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-zinc-900">Who's this for?</legend>
        <div className="flex gap-3" role="radiogroup" aria-label="Category">
          {["menswear", "womenswear", "kids"].map((cat) => (
            <label
              key={cat}
              className={clsx(
                "flex-1 px-4 py-3 rounded-xl border-2 transition-all cursor-pointer",
                "focus-within:outline-none focus-within:ring-2 focus-within:ring-coral-500 focus-within:ring-offset-2",
                category === cat
                  ? "border-coral-500 bg-coral-50 text-coral-700"
                  : "border-zinc-200 hover:border-zinc-300 text-zinc-700"
              )}
            >
              <input
                type="radio"
                name="category"
                value={cat}
                checked={category === cat}
                onChange={() => setCategory(cat)}
                className="sr-only"
                aria-label={cat.charAt(0).toUpperCase() + cat.slice(1)}
              />
              <span className="font-medium capitalize">{cat}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Height Input */}
      <fieldset className="space-y-3">
        <legend className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
          <Ruler className="w-5 h-5 text-coral-500" aria-hidden="true" />
          Height
        </legend>

        <div className="flex items-center gap-3">
          {/* Minus button */}
          <button
            type="button"
            onClick={decrementHeight}
            disabled={heightValue <= heightLimits.min}
            className={clsx(
              "p-3 rounded-xl border-2 transition-all min-w-[48px] min-h-[48px] flex items-center justify-center",
              "focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2",
              heightValue <= heightLimits.min
                ? "border-zinc-200 text-zinc-300 cursor-not-allowed"
                : "border-zinc-200 text-zinc-700 hover:border-coral-500 hover:text-coral-500 hover:bg-coral-50"
            )}
            aria-label="Decrease height"
            aria-controls="height-input"
          >
            <Minus className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Height display/input */}
          <div className="flex-1 flex items-center gap-2">
            <input
              id="height-input"
              type="number"
              value={heightValue}
              onChange={handleHeightChange}
              onBlur={(e) => {
                const val = parseInt(e.target.value) || heightLimits.min;
                if (val < heightLimits.min) {
                  if (units.height === "cm") setHeight(heightLimits.min);
                  else setHeight(Math.round(heightLimits.min * 2.54));
                } else if (val > heightLimits.max) {
                  if (units.height === "cm") setHeight(heightLimits.max);
                  else setHeight(Math.round(heightLimits.max * 2.54));
                }
              }}
              min={heightLimits.min}
              max={heightLimits.max}
              className="w-full px-4 py-3 text-center text-2xl font-semibold text-zinc-900 bg-zinc-50 border-2 border-zinc-200 rounded-xl focus:outline-none focus:border-coral-500 focus:ring-2 focus:ring-coral-500 focus:ring-offset-2 transition-all"
              aria-label={`Height in ${units.height === "cm" ? "centimeters" : "inches"}`}
              aria-valuemin={heightLimits.min}
              aria-valuemax={heightLimits.max}
              aria-valuenow={heightValue}
            />
            <span className="text-zinc-500 font-medium px-2" aria-hidden="true">
              {units.height === "cm" ? "cm" : "in"}
            </span>
          </div>

          {/* Plus button */}
          <button
            type="button"
            onClick={incrementHeight}
            disabled={heightValue >= heightLimits.max}
            className={clsx(
              "p-3 rounded-xl border-2 transition-all min-w-[48px] min-h-[48px] flex items-center justify-center",
              "focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2",
              heightValue >= heightLimits.max
                ? "border-zinc-200 text-zinc-300 cursor-not-allowed"
                : "border-zinc-200 text-zinc-700 hover:border-coral-500 hover:text-coral-500 hover:bg-coral-50"
            )}
            aria-label="Increase height"
            aria-controls="height-input"
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Unit toggle */}
        <div className="flex gap-2" role="radiogroup" aria-label="Height unit">
          {["cm", "ft-in"].map((unit) => (
            <label
              key={unit}
              className={clsx(
                "flex-1 px-3 py-2 rounded-lg border-2 text-sm font-medium transition-all cursor-pointer",
                "focus-within:outline-none focus-within:ring-2 focus-within:ring-coral-500 focus-within:ring-offset-2",
                units.height === unit
                  ? "border-coral-500 bg-coral-50 text-coral-700"
                  : "border-zinc-200 hover:border-zinc-300 text-zinc-700"
              )}
            >
              <input
                type="radio"
                name="height-unit"
                value={unit}
                checked={units.height === unit}
                onChange={() => setHeightUnit(unit)}
                className="sr-only"
                aria-label={unit === "cm" ? "Centimeters" : "Feet & Inches"}
              />
              <span className="capitalize">{unit === "cm" ? "Centimeters" : "Ft & In"}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Weight Input */}
      <fieldset className="space-y-3">
        <legend className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
          <Scale className="w-5 h-5 text-coral-500" aria-hidden="true" />
          Weight
        </legend>

        <div className="flex items-center gap-3">
          {/* Minus button */}
          <button
            type="button"
            onClick={decrementWeight}
            disabled={weightValue <= weightLimits.min}
            className={clsx(
              "p-3 rounded-xl border-2 transition-all min-w-[48px] min-h-[48px] flex items-center justify-center",
              "focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2",
              weightValue <= weightLimits.min
                ? "border-zinc-200 text-zinc-300 cursor-not-allowed"
                : "border-zinc-200 text-zinc-700 hover:border-coral-500 hover:text-coral-500 hover:bg-coral-50"
            )}
            aria-label="Decrease weight"
            aria-controls="weight-input"
          >
            <Minus className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Weight display/input */}
          <div className="flex-1 flex items-center gap-2">
            <input
              id="weight-input"
              type="number"
              value={weightValue}
              onChange={handleWeightChange}
              onBlur={(e) => {
                const val = parseInt(e.target.value) || weightLimits.min;
                if (val < weightLimits.min) {
                  if (units.weight === "kg") setWeight(weightLimits.min);
                  else setWeight(Math.round(weightLimits.min / 2.20462));
                } else if (val > weightLimits.max) {
                  if (units.weight === "kg") setWeight(weightLimits.max);
                  else setWeight(Math.round(weightLimits.max / 2.20462));
                }
              }}
              min={weightLimits.min}
              max={weightLimits.max}
              className="w-full px-4 py-3 text-center text-2xl font-semibold text-zinc-900 bg-zinc-50 border-2 border-zinc-200 rounded-xl focus:outline-none focus:border-coral-500 focus:ring-2 focus:ring-coral-500 focus:ring-offset-2 transition-all"
              aria-label={`Weight in ${units.weight === "kg" ? "kilograms" : "pounds"}`}
              aria-valuemin={weightLimits.min}
              aria-valuemax={weightLimits.max}
              aria-valuenow={weightValue}
            />
            <span className="text-zinc-500 font-medium px-2" aria-hidden="true">
              {units.weight === "kg" ? "kg" : "lb"}
            </span>
          </div>

          {/* Plus button */}
          <button
            type="button"
            onClick={incrementWeight}
            disabled={weightValue >= weightLimits.max}
            className={clsx(
              "p-3 rounded-xl border-2 transition-all min-w-[48px] min-h-[48px] flex items-center justify-center",
              "focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2",
              weightValue >= weightLimits.max
                ? "border-zinc-200 text-zinc-300 cursor-not-allowed"
                : "border-zinc-200 text-zinc-700 hover:border-coral-500 hover:text-coral-500 hover:bg-coral-50"
            )}
            aria-label="Increase weight"
            aria-controls="weight-input"
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Unit toggle */}
        <div className="flex gap-2" role="radiogroup" aria-label="Weight unit">
          {["kg", "lb"].map((unit) => (
            <label
              key={unit}
              className={clsx(
                "flex-1 px-3 py-2 rounded-lg border-2 text-sm font-medium transition-all cursor-pointer",
                "focus-within:outline-none focus-within:ring-2 focus-within:ring-coral-500 focus-within:ring-offset-2",
                units.weight === unit
                  ? "border-coral-500 bg-coral-50 text-coral-700"
                  : "border-zinc-200 hover:border-zinc-300 text-zinc-700"
              )}
            >
              <input
                type="radio"
                name="weight-unit"
                value={unit}
                checked={units.weight === unit}
                onChange={() => setWeightUnit(unit)}
                className="sr-only"
                aria-label={unit === "kg" ? "Kilograms" : "Pounds"}
              />
              <span className="uppercase">{unit}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Preliminary Estimate */}
      {estimatedMeasurements && (
        <div className="bg-sand-50 border border-sand-200 rounded-xl p-4" role="region" aria-label="Preliminary body estimate">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-700 mb-3">
            <Info className="w-5 h-5 text-coral-500 flex-shrink-0" aria-hidden="true" />
            <span>Preliminary Estimate</span>
          </div>
          <p className="text-sm text-zinc-600 mb-3">
            Based on your height and weight, we estimate your body measurements:
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white rounded-lg p-3 border border-sand-200">
              <div className="text-lg font-bold text-navy-600">{estimatedMeasurements.chest} cm</div>
              <div className="text-xs text-zinc-500 uppercase tracking-wide">Chest</div>
            </div>
            <div className="bg-white rounded-lg p-3 border border-sand-200">
              <div className="text-lg font-bold text-navy-600">{estimatedMeasurements.waist} cm</div>
              <div className="text-xs text-zinc-500 uppercase tracking-wide">Waist</div>
            </div>
            <div className="bg-white rounded-lg p-3 border border-sand-200">
              <div className="text-lg font-bold text-navy-600">{estimatedMeasurements.hips} cm</div>
              <div className="text-xs text-zinc-500 uppercase tracking-wide">Hips</div>
            </div>
          </div>
          <p className="text-xs text-zinc-500 mt-3 text-center">
            These are rough estimates. Refine them in the next step for better accuracy.
          </p>
        </div>
      )}

      {/* Continue button */}
      <button
        type="button"
        onClick={nextStep}
        className="w-full py-3 px-6 bg-navy-600 text-white font-semibold rounded-xl hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        aria-label="Continue to body shape"
      >
        Continue
        <ArrowRight className="w-5 h-5" aria-hidden="true" />
      </button>
    </div>
  );
}

export default MeasurementStep;