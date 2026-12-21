import { supabase } from "@/supabase/supabase";
import { Scan, ScanLifecycleInfo, WasteCategory } from "../types/Scan";

export type AnalyzedScanData = Omit<Scan, "id" | "scannedAt">;

interface EdgeFunctionResponse {
  title: string;
  category: WasteCategory;
  description: string;
  reusabilityPercentage: number;
  disposalInstructions: string;
  cleaningGuidance?: string | null;
  moreInfo: ScanLifecycleInfo;
}

async function localUriToBase64(localUri: string): Promise<string> {
  const response = await fetch(localUri);
  const blob = await response.blob();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onloadend = () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== "string") {
        reject(new Error("Unexpected image read result."));
        return;
      }
      const commaIndex = dataUrl.indexOf(",");
      resolve(commaIndex !== -1 ? dataUrl.slice(commaIndex + 1) : dataUrl);
    };
    reader.readAsDataURL(blob);
  });
}

export async function analyzeScanImage(
  imageUri: string
): Promise<AnalyzedScanData> {
  const body = imageUri.startsWith("http")
    ? { imageUrl: imageUri }
    : {
        imageBase64: await localUriToBase64(imageUri),
        mimeType: "image/jpeg",
      };

  const { data, error } = await supabase.functions.invoke<EdgeFunctionResponse>(
    "analyze-scan",
    { body }
  );

  if (error) {
    throw new Error(error.message || "Failed to analyze scan image.");
  }

  if (!data) {
    throw new Error("No analysis returned from AI.");
  }

  return {
    imageUri,
    title: data.title,
    category: data.category,
    description: data.description,
    reusabilityPercentage: data.reusabilityPercentage,
    disposalInstructions: data.disposalInstructions,
    cleaningGuidance: data.cleaningGuidance ?? undefined,
    moreInfo: data.moreInfo,
  };
}
