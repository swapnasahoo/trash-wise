import { Scan } from "../types/Scan";

export type AnalyzedScanData = Omit<Scan, "id" | "scannedAt">;

const MOCK_RESULTS: Omit<AnalyzedScanData, "imageUri">[] = [
  {
    title: "PET Plastic Water Bottle",
    category: "Recyclable",
    description:
      "Clear polyethylene terephthalate (PET #1) single-use beverage bottle. Empty any remaining liquid and keep the cap on before placing it in your recycling bin.",
    moreInfo: {
      currentState:
        "Post-consumer PET plastic—lightweight, uncontaminated, and high-grade for mechanical recycling.",
      recyclingProcess:
        "Sorted optically by resin type, shredded into flakes, washed to remove labels and adhesives, then melted and extruded into clean rPET pellets.",
      futureReturn:
        "Commonly spun into polyester fiber for clothing, backpacks, and carpets, or remolded into new beverage bottles and food containers.",
    },
  },
  {
    title: "Corrugated Cardboard Box",
    category: "Recyclable",
    description:
      "Multi-layer kraft paperboard packaging. Flatten the box and remove heavy plastic packing tape if possible before recycling.",
    moreInfo: {
      currentState:
        "Dry, unsoiled cellulose fiber—retains strong paper fibers suitable for repulping.",
      recyclingProcess:
        "Pulped in water, screened to remove staples and tape, de-inked if needed, and pressed through heated rollers into new paperboard sheets.",
      futureReturn:
        "Returns as shipping boxes, cereal cartons, paper bags, or molded pulp packaging trays.",
    },
  },
  {
    title: "Aluminum Beverage Can",
    category: "Recyclable",
    description:
      "Thin-walled aluminum alloy can. Give it a quick rinse so food residue doesn't attract pests or contaminate paper in mixed recycling.",
    moreInfo: {
      currentState:
        "Pure post-consumer aluminum—infinitely recyclable without losing structural quality.",
      recyclingProcess:
        "Shredded into small pieces, de-coated in a furnace to burn off paint and liners, melted into molten aluminum, and cast into large ingots.",
      futureReturn:
        "Rolled into thin sheets and stamped into new beverage cans—often back on store shelves in as little as 60 days.",
    },
  },
];

/**
 * Simulates AI image analysis for a captured photo.
 * Replace the body with a Supabase Edge Function / AI API call when integrating backend.
 */
export async function analyzeScanImage(
  imageUri: string
): Promise<AnalyzedScanData> {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const template =
    MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];

  return {
    imageUri,
    ...template,
  };
}
