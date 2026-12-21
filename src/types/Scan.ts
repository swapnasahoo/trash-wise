export type WasteCategory =
  | "Recyclable"
  | "Compost"
  | "Landfill"
  | "Hazardous"
  | "E-Waste";

export interface ScanLifecycleInfo {
  currentState: string;
  recyclingProcess: string;
  futureReturn: string;
}

export interface Scan {
  id: string;
  imageUri: string;
  title: string;
  category: WasteCategory;
  description: string;
  reusabilityPercentage: number;
  disposalInstructions: string;
  cleaningGuidance?: string;
  moreInfo: ScanLifecycleInfo;
  scannedAt: string;
}
