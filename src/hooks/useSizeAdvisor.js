// SHOPORA Size Advisor Hook
// Manages all state for the size advisor drawer

import { useState, useCallback, useEffect } from "react";
import { recommendSize, getFitAssessment } from "@/services/sizing/recommendSize";

/** @typedef {{chest: string, stomach: string, hips: string}} BodyProfile */

/** @type {("cm" | "ft-in")} */
const initialHeightUnit = "cm";

/** @type {("kg" | "lb")} */
const initialWeightUnit = "kg";

const initialState = {
  isOpen: false,
  step: 1,
  category: "menswear",
  heightCm: 180,
  weightKg: 80,
  units: {
    height: initialHeightUnit,
    weight: initialWeightUnit,
  },
  bodyProfile: {
    chest: "average",
    stomach: "average",
    hips: "average",
  },
  recommendedSize: null,
  selectedSize: null,
  product: null,
  explanation: "",
  fitAssessment: {
    overall: "",
    chest: "",
    waist: "",
    hips: "",
    length: "",
  },
  estimatedMeasurements: null,
  allScores: [],
};

const HEIGHT_LIMITS = { cm: { min: 140, max: 220 }, "ft-in": { min: 4 * 12 + 7, max: 7 * 12 + 3 } };
const WEIGHT_LIMITS = { kg: { min: 40, max: 180 }, lb: { min: 88, max: 397 } };

export function useSizeAdvisor(config = {}) {
  const [state, setState] = useState({
    ...initialState,
    product: config.productId ? {
      id: config.productId,
      name: config.productName,
      price: config.productPrice,
      image: config.productImage,
    } : null,
  });

  // Open the advisor for a specific product
  const open = useCallback((product) => {
    setState((prev) => ({
      ...prev,
      isOpen: true,
      product,
      step: 1,
      selectedSize: null,
    }));
    // Prevent background scroll
    document.body.style.overflow = "hidden";
  }, []);

  // Close the advisor
  const close = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
    document.body.style.overflow = "";
  }, []);

  // Go to next step
  const nextStep = useCallback(() => {
    setState((prev) => {
      const nextStep = Math.min(prev.step + 1, 3);

      // If moving to step 3, calculate recommendation
      if (nextStep === 3) {
        const recommendation = recommendSize({
          product: prev.product,
          category: prev.category,
          heightCm: prev.heightCm,
          weightKg: prev.weightKg,
          bodyProfile: prev.bodyProfile,
        });
        return {
          ...prev,
          step: nextStep,
          recommendedSize: recommendation.recommendedSize,
          selectedSize: recommendation.recommendedSize,
          explanation: recommendation.explanation,
          fitAssessment: recommendation.fitAssessment,
          estimatedMeasurements: recommendation.estimatedMeasurements,
          allScores: recommendation.allScores,
        };
      }
      return { ...prev, step: nextStep };
    });
  }, []);

  // Go to previous step
  const prevStep = useCallback(() => {
    setState((prev) => ({ ...prev, step: Math.max(prev.step - 1, 1) }));
  }, []);

  // Go to specific step
  const goToStep = useCallback((step) => {
    setState((prev) => ({ ...prev, step: Math.max(1, Math.min(3, step)) }));
  }, []);

  // Set category
  const setCategory = useCallback((category) => {
    setState((prev) => ({ ...prev, category }));
  }, []);

  // Set height
  const setHeight = useCallback((heightCm) => {
    setState((prev) => ({ ...prev, heightCm: Math.max(HEIGHT_LIMITS.cm.min, Math.min(HEIGHT_LIMITS.cm.max, heightCm)) }));
  }, []);

  // Set weight
  const setWeight = useCallback((weightKg) => {
    setState((prev) => ({ ...prev, weightKg: Math.max(WEIGHT_LIMITS.kg.min, Math.min(WEIGHT_LIMITS.kg.max, weightKg)) }));
  }, []);

  // Set height unit
  const setHeightUnit = useCallback((unit) => {
    setState((prev) => {
      // Convert existing value
      let newHeightCm = prev.heightCm;
      if (prev.units.height === "cm" && unit === "ft-in") {
        newHeightCm = Math.round(prev.heightCm / 2.54);
      } else if (prev.units.height === "ft-in" && unit === "cm") {
        newHeightCm = Math.round(prev.heightCm * 2.54);
      }
      return { ...prev, units: { ...prev.units, height: unit }, heightCm: newHeightCm };
    });
  }, []);

  // Set weight unit
  const setWeightUnit = useCallback((unit) => {
    setState((prev) => {
      let newWeightKg = prev.weightKg;
      if (prev.units.weight === "kg" && unit === "lb") {
        newWeightKg = Math.round(prev.weightKg * 2.20462);
      } else if (prev.units.weight === "lb" && unit === "kg") {
        newWeightKg = Math.round(prev.weightKg / 2.20462);
      }
      return { ...prev, units: { ...prev.units, weight: unit }, weightKg: newWeightKg };
    });
  }, []);

  // Set body profile option
  const setBodyProfile = useCallback((area, value) => {
    setState((prev) => ({
      ...prev,
      bodyProfile: { ...prev.bodyProfile, [area]: value },
    }));
  }, []);

  // Select a size manually
  const selectSize = useCallback((size) => {
    setState((prev) => {
      const fitAssessment = getFitAssessment({
        product: prev.product,
        selectedSize: size,
        heightCm: prev.heightCm,
        weightKg: prev.weightKg,
        bodyProfile: prev.bodyProfile,
      });
      return {
        ...prev,
        selectedSize: size,
        fitAssessment: fitAssessment || prev.fitAssessment,
      };
    });
  }, []);

  // Reset all data
  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  // Format height for display
  const formatHeight = useCallback(() => {
    const { heightCm, units } = state;
    if (units.height === "cm") {
      return `${heightCm} cm`;
    }
    const totalInches = Math.round(heightCm / 2.54);
    const feet = Math.floor(totalInches / 12);
    const inches = totalInches % 12;
    return `${feet}'${inches}"`;
  }, [state.heightCm, state.units.height]);

  // Format weight for display
  const formatWeight = useCallback(() => {
    const { weightKg, units } = state;
    if (units.weight === "kg") {
      return `${weightKg} kg`;
    }
    return `${Math.round(weightKg * 2.20462)} lb`;
  }, [state.weightKg, state.units.weight]);

  // Get height value in current unit
  const getHeightValue = useCallback(() => {
    const { heightCm, units } = state;
    if (units.height === "cm") return heightCm;
    return Math.round(heightCm / 2.54);
  }, [state.heightCm, state.units.height]);

  // Get weight value in current unit
  const getWeightValue = useCallback(() => {
    const { weightKg, units } = state;
    if (units.weight === "kg") return weightKg;
    return Math.round(weightKg * 2.20462);
  }, [state.weightKg, state.units.weight]);

  // Get height limits for current unit
  const getHeightLimits = useCallback(() => {
    return HEIGHT_LIMITS[state.units.height];
  }, [state.units.height]);

  // Get weight limits for current unit
  const getWeightLimits = useCallback(() => {
    return WEIGHT_LIMITS[state.units.weight];
  }, [state.units.weight]);

  // Computed measurements object for the drawer
  const measurements = {
    height: getHeightValue(),
    weight: getWeightValue(),
    heightUnit: state.units.height,
    weightUnit: state.units.weight,
  };

  return {
    // State
    ...state,
    measurements,
    // Actions (aliases for backward compatibility)
    openDrawer: open,
    closeDrawer: close,
    nextStep,
    prevStep,
    goToStep,
    setCategory,
    setHeight,
    setWeight,
    setHeightUnit,
    setWeightUnit,
    setBodyProfile,
    selectSize,
    reset,
    // Handlers
    handleMeasurementsChange: (area, value) => setBodyProfile(area, value),
    handleBodyProfileChange: setBodyProfile,
    handleStepChange: goToStep,
    handleSizeSelect: selectSize,
    handleAddToCart: (size) => {
      console.log("Adding to cart:", size || state.selectedSize);
      // Reset drawer after adding to cart
      close();
    },
    // Helpers
    formatHeight,
    formatWeight,
    getHeightValue,
    getWeightValue,
    getHeightLimits,
    getWeightLimits,
  };
}