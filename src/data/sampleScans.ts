import { Scan } from "@/types/Scan";

export const SAMPLE_SCANS: Scan[] = [
  {
    id: "sample-1",
    imageUri:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80",
    title: "PET Plastic Water Bottle",
    category: "Recyclable",
    description:
      "Clear polyethylene terephthalate (PET #1) single-use beverage bottle. Lightweight and widely accepted in curbside recycling.",
    reusabilityPercentage: 88,
    disposalInstructions:
      "Place in your Blue Recycling Bin with the cap screwed back on so small caps aren't lost during sorting.",
    cleaningGuidance:
      "Empty any remaining liquid and give a quick shake-out. Labels can stay on—they are separated during washing.",
    moreInfo: {
      currentState:
        "Post-consumer PET plastic—lightweight, uncontaminated, and high-grade for mechanical recycling.",
      recyclingProcess:
        "Sorted optically by resin type, shredded into flakes, washed to remove labels and adhesives, then melted and extruded into clean rPET pellets.",
      futureReturn:
        "Commonly spun into polyester fiber for clothing, backpacks, and carpets, or remolded into new beverage bottles.",
    },
    scannedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: "sample-2",
    imageUri:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80",
    title: "Coffee Grounds & Paper Filter",
    category: "Compost",
    description:
      "Organic spent coffee grounds and unbleached paper filter rich in nitrogen for composting.",
    reusabilityPercentage: 100,
    disposalInstructions:
      "Place directly into your Green Compost / Organics Bin alongside food scraps.",
    moreInfo: {
      currentState:
        "Moist, biodegradable organic matter—breaks down rapidly in aerobic composting.",
      recyclingProcess:
        "Mixed with carbon-rich yard trimmings in municipal compost windrows and naturally decomposed by microbes over 8–12 weeks.",
      futureReturn:
        "Returns as nutrient-dense compost and soil amendment for local farms, parks, and home gardens.",
    },
    scannedAt: new Date(Date.now() - 28 * 60 * 1000).toISOString(),
  },
  {
    id: "sample-3",
    imageUri:
      "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?w=400&q=80",
    title: "Aluminum Beverage Can",
    category: "Recyclable",
    description:
      "Thin-walled aluminum alloy can that retains full material quality across infinite recycling loops.",
    reusabilityPercentage: 98,
    disposalInstructions:
      "Drop directly into the Blue Recycling Bin—avoid crushing if your city uses optical sorting.",
    cleaningGuidance:
      "Give a quick water rinse to remove sugary residue so it doesn't contaminate paper in mixed recycling.",
    moreInfo: {
      currentState:
        "Pure post-consumer aluminum—infinitely recyclable without losing structural quality.",
      recyclingProcess:
        "Shredded into small pieces, de-coated in a furnace, melted into molten aluminum, and cast into ingots.",
      futureReturn:
        "Rolled into thin sheets and stamped into new beverage cans—often back on store shelves in as little as 60 days.",
    },
    scannedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
];
