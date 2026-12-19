// SHOPORA Size Charts - Product-specific garment measurements
// Replace with actual measured garment data from SHOPORA

export const sizeCharts = {
  "SHOPORA-HOODIE-001": {
    productSku: "SHOPORA-HOODIE-001",
    chartVersion: "2026-01",
    category: "menswear",
    sizes: [
      {
        size: "XS",
        chestCm: [88, 94],
        waistCm: [72, 78],
        hipCm: [88, 94],
        garmentLengthCm: 66,
      },
      {
        size: "S",
        chestCm: [94, 100],
        waistCm: [78, 84],
        hipCm: [94, 100],
        garmentLengthCm: 68,
      },
      {
        size: "M",
        chestCm: [100, 106],
        waistCm: [84, 90],
        hipCm: [100, 106],
        garmentLengthCm: 70,
      },
      {
        size: "L",
        chestCm: [106, 112],
        waistCm: [90, 96],
        hipCm: [106, 112],
        garmentLengthCm: 72,
      },
      {
        size: "XL",
        chestCm: [112, 118],
        waistCm: [96, 102],
        hipCm: [112, 118],
        garmentLengthCm: 74,
      },
      {
        size: "XXL",
        chestCm: [118, 124],
        waistCm: [102, 108],
        hipCm: [118, 124],
        garmentLengthCm: 76,
      },
    ],
  },
  "SHOPORA-TSHIRT-001": {
    productSku: "SHOPORA-TSHIRT-001",
    chartVersion: "2026-01",
    category: "unisex",
    sizes: [
      {
        size: "XS",
        chestCm: [84, 90],
        waistCm: [76, 82],
        hipCm: [84, 90],
        garmentLengthCm: 64,
      },
      {
        size: "S",
        chestCm: [90, 96],
        waistCm: [82, 88],
        hipCm: [90, 96],
        garmentLengthCm: 66,
      },
      {
        size: "M",
        chestCm: [96, 102],
        waistCm: [88, 94],
        hipCm: [96, 102],
        garmentLengthCm: 68,
      },
      {
        size: "L",
        chestCm: [102, 108],
        waistCm: [94, 100],
        hipCm: [102, 108],
        garmentLengthCm: 70,
      },
      {
        size: "XL",
        chestCm: [108, 114],
        waistCm: [100, 106],
        hipCm: [108, 114],
        garmentLengthCm: 72,
      },
    ],
  },
};

export function getSizeChart(productSku) {
  return sizeCharts[productSku] || null;
}

export function getAvailableSizes(productSku) {
  const chart = getSizeChart(productSku);
  return chart ? chart.sizes.map((s) => s.size) : [];
}