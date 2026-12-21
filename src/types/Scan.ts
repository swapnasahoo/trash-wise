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
  moreInfo: ScanLifecycleInfo;
  scannedAt: string;
}
