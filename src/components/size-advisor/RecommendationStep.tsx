// SHOPORA Size Advisor - Step 3: Recommendation
// Circular size badge, fit assessment, size selector, add-to-cart CTA

"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowLeft, CheckCircle, AlertCircle, Info, ShoppingBag, X, ChevronDown, ChevronUp } from "lucide-react";
import { clsx } from "clsx";
import { addToCart } from "@/services/cart/cartService";

interface FitAssessment {
  [size: string]: {
    fit: "tight" | "regular" | "relaxed" | "oversized";
    chestEase: number;
    waistEase: number;
    hipEase: number;
    lengthFit: "short" | "regular" | "long";
    note: string;
  };
}

interface RecommendationStepProps {
  recommendedSize: string | null;
  selectedSize: string | null;
  fitAssessment: FitAssessment;
  allScores: Array<{ size: string; score: number; label: string }>;
  product: { id: string; name: string; price: number; category: string; image?: string } | null;
  setSelectedSize: (size: string) => void;
  prevStep: () => void;
  close: () => void;
  estimatedMeasurements: { chest: number; waist: number; hips: number } | null;
}

const fitLabels = {
  tight: "Tight",
  regular: "Regular",
  relaxed: "Relaxed",
  oversized: "Oversized",
};

const fitColors = {
  tight: "bg-amber-100 text-amber-800 border-amber-200",
  regular: "bg-emerald-100 text-emerald-800 border-emerald-200",
  relaxed: "bg-blue-100 text-blue-800 border-blue-200",
  oversized: "bg-purple-100 text-purple-800 border-purple-200",
};

const fitIcons = {
  tight: AlertCircle,
  regular: CheckCircle,
  relaxed: Info,
  oversized: Info,
};

export function RecommendationStep({
  recommendedSize,
  selectedSize,
  fitAssessment,
  allScores,
  product,
  setSelectedSize,
  prevStep,
  close,
  estimatedMeasurements,
}: RecommendationStepProps) {
  const sizeRef = useRef<HTMLDivElement>(null);
  const [isSizeDropdownOpen, setIsSizeDropdownOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [showFitDetails, setShowFitDetails] = useState<string | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sizeRef.current && !sizeRef.current.contains(event.target as Node)) {
        setIsSizeDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAddToCart = () => {
    if (!selectedSize || !product) return;
    addToCart({
      productId: product.id,
      productName: product.name,
      size: selectedSize,
      price: product.price,
      quantity: 1,
      image: product.image || "",
    });
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
      close();
    }, 1500);
  };

  const currentFit = selectedSize && fitAssessment[selectedSize];
  const recommendedFit = recommendedSize && fitAssessment[recommendedSize];

  if (!recommendedSize || !product) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-zinc-500">Loading recommendation...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6" role="region" aria-label="Step 3: Size Recommendation">
      {/* Progress indicator */}
      <div className="flex items-center gap-2" role="progressbar" aria-valuenow={3} aria-valuemin={1} aria-valuemax={3} aria-label="Step 3 of 3">
        <div className="flex-1 h-1 bg-sand-200 rounded-full overflow-hidden">
          <div className="h-full bg-navy-600 w-full transition-all duration-300" />
        </div>
        <span className="text-sm text-zinc-500 font-medium">Step 3 of 3</span>
      </div>

      {/* Circular Size Badge */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative" role="img" aria-label={`Recommended size: ${recommendedSize}`}>
          <svg className="w-40 h-40" viewBox="0 0 160 160" aria-hidden="true">
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="8"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#FF6F61"
              strokeWidth="8"
              strokeDasharray="439.8"
              strokeDashoffset={`${439.8 * (1 - (recommendedFit && recommendedFit.fit === "regular" ? 1 : 0.7))}`}
              strokeLinecap="round"
              className="transition-all duration-1000"
              style={{ transform: "rotate(-90deg)", transformOrigin: "80px 80px" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-navy-600">{recommendedSize}</span>
            <span className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Recommended</span>
          </div>
        </div>

        {/* Fit Assessment Badge */}
        {currentFit && (
          <div
            className={clsx(
              "px-4 py-2 rounded-full text-sm font-semibold border flex items-center gap-2",
              fitColors[currentFit.fit]
            )}
            role="status"
            aria-live="polite"
          >
            {currentFit.fit === "tight" && <AlertCircle className="w-4 h-4" aria-hidden="true" />}
            {currentFit.fit === "regular" && <CheckCircle className="w-4 h-4" aria-hidden="true" />}
            {currentFit.fit === "relaxed" && <Info className="w-4 h-4" aria-hidden="true" />}
            {currentFit.fit === "oversized" && <Info className="w-4 h-4" aria-hidden="true" />}
            {fitLabels[currentFit.fit]} Fit
          </div>
        )}
      </div>

      {/* Size Selector */}
      <div className="space-y-3" ref={sizeRef}>
        <label htmlFor="size-select" className="block text-sm font-medium text-zinc-700">
          Select Size
        </label>
        <div className="relative">
          <button
            id="size-select"
            type="button"
            onClick={() => setIsSizeDropdownOpen(!isSizeDropdownOpen)}
            className={clsx(
              "w-full px-4 py-3 rounded-xl border-2 text-left font-medium transition-all",
              "focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2",
              selectedSize
                ? "border-coral-500 bg-coral-50 text-coral-700"
                : "border-zinc-200 text-zinc-900 hover:border-zinc-300"
            )}
            aria-haspopup="listbox"
            aria-expanded={isSizeDropdownOpen}
            aria-label={`Selected size: ${selectedSize || "Choose a size"}`}
          >
            <div className="flex items-center justify-between">
              <span>{selectedSize || "Choose your size"}</span>
              <div className="flex items-center gap-1">
                {currentFit && (
                  <span className={clsx("px-2 py-0.5 rounded text-xs font-medium", fitColors[currentFit.fit])}>
                    {fitLabels[currentFit.fit]}
                  </span>
                )}
                {isSizeDropdownOpen ? (
                  <ChevronUp className="w-5 h-5 text-zinc-500" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-zinc-500" aria-hidden="true" />
                )}
              </div>
            </div>
          </button>

          {isSizeDropdownOpen && (
            <ul
              role="listbox"
              aria-label="Available sizes"
              className="absolute z-10 w-full mt-1 bg-white border-2 border-zinc-200 rounded-xl shadow-lg overflow-hidden max-h-60 overflow-y-auto"
            >
              {allScores.map((item) => {
                const fit = fitAssessment[item.size];
                const isRecommended = item.size === recommendedSize;
                return (
                  <li key={item.size} role="option" aria-selected={selectedSize === item.size}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSize(item.size);
                        setIsSizeDropdownOpen(false);
                      }}
                      className={clsx(
                        "w-full px-4 py-3 text-left transition-colors hover:bg-zinc-50",
                        selectedSize === item.size
                          ? "bg-coral-50 text-coral-700"
                          : "text-zinc-900"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className={clsx(
                            "font-medium",
                            isRecommended ? "text-coral-600" : ""
                          )}>
                            {item.size}
                            {isRecommended && (
                              <span className="ml-2 px-1.5 py-0.5 text-xs bg-coral-100 text-coral-700 rounded">Recommended</span>
                            )}
                          </span>
                        </div>
                        {fit && (
                          <span className={clsx("px-2 py-0.5 rounded text-xs font-medium", fitColors[fit.fit])}>
                            {fitLabels[fit.fit]}
                          </span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Fit Details */}
      {currentFit && (
        <details className="group border border-zinc-200 rounded-xl overflow-hidden">
          <summary className="flex items-center justify-between p-4 bg-zinc-50 cursor-pointer list-none">
            <span className="font-medium text-zinc-900">Fit Details</span>
            <span className="text-zinc-500 transition-transform group-open:rotate-180">
              <ChevronDown className="w-5 h-5" aria-hidden="true" />
            </span>
          </summary>
          <div className="p-4 space-y-3 bg-white">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-zinc-500">Chest Ease</span>
                <div className="font-medium text-zinc-900">{currentFit.chestEase > 0 ? "+" : ""}{currentFit.chestEase} cm</div>
              </div>
              <div>
                <span className="text-zinc-500">Waist Ease</span>
                <div className="font-medium text-zinc-900">{currentFit.waistEase > 0 ? "+" : ""}{currentFit.waistEase} cm</div>
              </div>
              <div>
                <span className="text-zinc-500">Hip Ease</span>
                <div className="font-medium text-zinc-900">{currentFit.hipEase > 0 ? "+" : ""}{currentFit.hipEase} cm</div>
              </div>
              <div>
                <span className="text-zinc-500">Length</span>
                <div className="font-medium capitalize text-zinc-900">{currentFit.lengthFit}</div>
              </div>
            </div>
            <p className="text-sm text-zinc-600 border-t border-zinc-100 pt-3">{currentFit.note}</p>
          </div>
        </details>
      )}

      {/* Explanation */}
      <div className="bg-sand-50 border border-sand-200 rounded-xl p-4">
        <p className="text-sm text-zinc-700">{recommendedFit && typeof recommendedFit === "object" && "note" in recommendedFit ? recommendedFit.note : "Based on your measurements and body shape, this size provides the best overall fit."}</p>
      </div>

      {/* Estimated vs Garment Measurements */}
      {estimatedMeasurements && product && (
        <details className="group border border-zinc-200 rounded-xl overflow-hidden">
          <summary className="flex items-center justify-between p-4 bg-zinc-50 cursor-pointer list-none">
            <span className="font-medium text-zinc-900">Compare Measurements</span>
            <span className="text-zinc-500 transition-transform group-open:rotate-180">
              <ChevronDown className="w-5 h-5" aria-hidden="true" />
            </span>
          </summary>
          <div className="p-4 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200">
                    <th className="text-left pb-2 text-zinc-500 font-medium">Measurement</th>
                    <th className="text-right pb-2 text-zinc-500 font-medium">Your Estimate</th>
                    <th className="text-right pb-2 text-zinc-500 font-medium">Garment ({selectedSize})</th>
                    <th className="text-right pb-2 text-zinc-500 font-medium">Ease</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { key: "chest", label: "Chest", body: estimatedMeasurements.chest, garment: currentFit?.chestEase ? estimatedMeasurements.chest + currentFit.chestEase : null },
                    { key: "waist", label: "Waist", body: estimatedMeasurements.waist, garment: currentFit?.waistEase ? estimatedMeasurements.waist + currentFit.waistEase : null },
                    { key: "hips", label: "Hips", body: estimatedMeasurements.hips, garment: currentFit?.hipEase ? estimatedMeasurements.hips + currentFit.hipEase : null },
                  ].map((item) => (
                    <tr key={item.key} className="border-b border-zinc-100 last:border-0">
                      <td className="py-2 text-zinc-700">{item.label}</td>
                      <td className="py-2 text-right font-medium text-navy-600">{item.body} cm</td>
                      <td className="py-2 text-right font-medium text-zinc-900">{item.garment ? `${item.garment} cm` : "—"}</td>
                      <td className="py-2 text-right font-medium text-coral-600">
                        {currentFit && item.key === "chest" && currentFit.chestEase > 0 ? `+${currentFit.chestEase} cm` :
                         currentFit && item.key === "chest" && currentFit.chestEase < 0 ? `${currentFit.chestEase} cm` :
                         currentFit && item.key === "waist" && currentFit.waistEase > 0 ? `+${currentFit.waistEase} cm` :
                         currentFit && item.key === "waist" && currentFit.waistEase < 0 ? `${currentFit.waistEase} cm` :
                         currentFit && item.key === "hips" && currentFit.hipEase > 0 ? `+${currentFit.hipEase} cm` :
                         currentFit && item.key === "hips" && currentFit.hipEase < 0 ? `${currentFit.hipEase} cm` : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-zinc-500 mt-3 text-center">
              Positive ease = garment is larger than body (room to move). Negative = tight fit.
            </p>
          </div>
        </details>
      )}

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!selectedSize || addedToCart}
          className={clsx(
            "w-full py-3 px-6 rounded-xl font-semibold transition-all flex items-center justify-center gap-2",
            "focus:outline-none focus:ring-2 focus:ring-offset-2",
            addedToCart
              ? "bg-emerald-600 text-white cursor-default"
              : "bg-coral-500 text-white hover:bg-coral-600 focus:ring-coral-500 disabled:opacity-50 disabled:cursor-not-allowed"
          )}
          aria-label={addedToCart ? "Added to cart" : `Add ${product.name} size ${selectedSize} to cart`}
        >
          {addedToCart ? (
            <>
              <CheckCircle className="w-5 h-5" aria-hidden="true" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              Add to Cart — ${product.price.toFixed(2)}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={close}
          className="w-full py-3 px-6 rounded-xl font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-all focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2"
          aria-label="Close size advisor"
        >
          Continue Shopping
        </button>
      </div>

      {/* Navigation */}
      <div className="flex justify-start pt-4">
        <button
          type="button"
          onClick={prevStep}
          className="px-4 py-2 text-zinc-500 hover:text-zinc-700 text-sm font-medium flex items-center gap-1 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 rounded-lg"
          aria-label="Back to body shape"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back
        </button>
      </div>
    </div>
  );
}