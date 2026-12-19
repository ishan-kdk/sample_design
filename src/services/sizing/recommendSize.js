// SHOPORA Size Recommendation Service
// Pure, deterministic sizing logic - no ML, no fabricated measurements

import { getSizeChart } from "@/data/sizeCharts";

/**
 * Estimate body measurements from height, weight, and body profile
 * This is a rough heuristic - clearly labeled as estimates
 * Does NOT claim to know exact chest/waist/hip dimensions
 */
function estimateBodyMeasurements(heightCm, weightKg, bodyProfile, category) {
  // Simple BMI-based estimation with body profile adjustments
  // These are ROUGH ESTIMATES - not medical or precise measurements
  const bmi = weightKg / Math.pow(heightCm / 100, 2);

  // Base chest estimate from BMI and height (very rough)
  let baseChest = heightCm * 0.52 + bmi * 1.2;
  let baseWaist = heightCm * 0.43 + bmi * 1.0;
  let baseHip = heightCm * 0.54 + bmi * 1.1;

  // Adjust based on body profile descriptors
  const profileMultipliers = {
    chest: { narrow: 0.95, average: 1.0, fuller: 1.07 },
    stomach: { narrow: 0.93, average: 1.0, fuller: 1.1 },
    hips: { narrow: 0.95, average: 1.0, fuller: 1.07 },
  };

  const chest = Math.round(baseChest * profileMultipliers.chest[bodyProfile.chest]);
  const waist = Math.round(baseWaist * profileMultipliers.stomach[bodyProfile.stomach]);
  const hips = Math.round(baseHip * profileMultipliers.hips[bodyProfile.hips]);

  return { chest, waist, hips };
}

/**
 * Score a size based on how well estimated body measurements fit the garment
 */
function scoreSize(estimated, garment, bodyProfile) {
  const { chest, waist, hips } = estimated;
  let score = 0;
  let details = {};

  // Chest fit (most important for tops)
  const chestFit = chest >= garment.chestCm[0] && chest <= garment.chestCm[1];
  const chestRoom = garment.chestCm[0] - chest; // negative = tight, positive = loose
  details.chest = chestFit ? "Good" : chestRoom > 0 ? "Loose" : "Tight";
  score += chestFit ? 40 : chestRoom > 0 ? 20 : 10;

  // Waist fit
  const waistFit = waist >= garment.waistCm[0] && waist <= garment.waistCm[1];
  const waistRoom = garment.waistCm[0] - waist;
  details.waist = waistFit ? "Good" : waistRoom > 0 ? "Loose" : "Tight";
  score += waistFit ? 25 : waistRoom > 0 ? 15 : 5;

  // Hip fit
  const hipFit = hips >= garment.hipCm[0] && hips <= garment.hipCm[1];
  const hipRoom = garment.hipCm[0] - hips;
  details.hips = hipFit ? "Good" : hipRoom > 0 ? "Loose" : "Tight";
  score += hipFit ? 20 : hipRoom > 0 ? 10 : 5;

  // Length - assume average torso proportion
  // This is very approximate
  details.length = "Standard";

  return { score, details };
}

/**
 * Main recommendation function
 * Returns recommended size with explanation and fit assessment
 */
export function recommendSize({
  product,
  category = "menswear",
  heightCm,
  weightKg,
  bodyProfile = { chest: "average", stomach: "average", hips: "average" },
}) {
  const sizeChart = getSizeChart(product);

  if (!sizeChart) {
    return {
      recommendedSize: null,
      explanation:
        "Size chart not available for this product. Please refer to the size chart below or select your usual size.",
      fitAssessment: {},
      isEstimate: true,
      missingChart: true,
    };
  }

  // Estimate body measurements (clearly labeled as estimates)
  const estimated = estimateBodyMeasurements(
    heightCm,
    weightKg,
    bodyProfile,
    category
  );

  // Score each size
  const scoredSizes = sizeChart.sizes.map((garment) => ({
    size: garment.size,
    ...scoreSize(estimated, garment, bodyProfile),
    garment,
  }));

  // Sort by score descending
  scoredSizes.sort((a, b) => b.score - a.score);

  const recommended = scoredSizes[0];
  const recommendedSize = recommended.size;

  // Build explanation
  const explanationParts = [];
  explanationParts.push(
    `Based on your height (${heightCm}cm), weight (${weightKg}kg), and body shape preferences.`
  );
  explanationParts.push(
    `The ${recommendedSize} is recommended for a balanced fit across chest, waist, and hips.`
  );
  explanationParts.push(
    "Measurements are estimated from your inputs — consider the fit details below."
  );

  // Build fit assessment for the recommended size
  const fitAssessment = {
    chest: recommended.details.chest,
    waist: recommended.details.waist,
    hips: recommended.details.hips,
    length: recommended.details.length,
  };

  return {
    recommendedSize,
    explanation: explanationParts.join(" "),
    fitAssessment,
    isEstimate: true,
    estimatedMeasurements: estimated,
    allScores: scoredSizes.map((s) => ({
      size: s.size,
      score: s.score,
      details: s.details,
    })),
  };
}

/**
 * Get fit assessment for a specific size (used when user manually selects a size)
 */
export function getFitAssessment({
  product,
  selectedSize,
  heightCm,
  weightKg,
  bodyProfile = { chest: "average", stomach: "average", hips: "average" },
}) {
  const sizeChart = getSizeChart(product);
  if (!sizeChart) return null;

  const garment = sizeChart.sizes.find((s) => s.size === selectedSize);
  if (!garment) return null;

  const estimated = estimateBodyMeasurements(
    heightCm,
    weightKg,
    bodyProfile,
    sizeChart.category
  );
  const { details } = scoreSize(estimated, garment, bodyProfile);

  return {
    chest: details.chest,
    waist: details.waist,
    hips: details.hips,
    length: details.length,
  };
}