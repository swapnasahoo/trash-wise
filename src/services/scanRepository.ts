import { supabase } from "@/supabase/supabase";
import { Scan, ScanLifecycleInfo, WasteCategory } from "@/types/Scan";

interface ScanRow {
  id: string;
  user_id: string;
  image_url: string;
  title: string;
  category: WasteCategory;
  description: string;
  reusability_percentage: number;
  disposal_instructions: string;
  cleaning_guidance: string | null;
  more_info: ScanLifecycleInfo;
  created_at: string;
}

function mapRowToScan(row: ScanRow): Scan {
  return {
    id: row.id,
    imageUri: row.image_url,
    title: row.title,
    category: row.category,
    description: row.description,
    reusabilityPercentage: row.reusability_percentage,
    disposalInstructions: row.disposal_instructions,
    cleaningGuidance: row.cleaning_guidance ?? undefined,
    moreInfo: row.more_info,
    scannedAt: row.created_at,
  };
}

export async function uploadScanImage(
  userId: string,
  localUri: string
): Promise<string> {
  const response = await fetch(localUri);
  const arrayBuffer = await response.arrayBuffer();
  const filePath = `${userId}/${Date.now()}.jpg`;

  const { error } = await supabase.storage
    .from("scan-images")
    .upload(filePath, arrayBuffer, {
      contentType: "image/jpeg",
      upsert: false,
    });

  if (error) throw error;

  const {
    data: { publicUrl },
  } = supabase.storage.from("scan-images").getPublicUrl(filePath);

  return publicUrl;
}

export async function createScanInDb(
  userId: string,
  scan: Omit<Scan, "id" | "scannedAt">
): Promise<Scan> {
  const imageUrl = scan.imageUri.startsWith("http")
    ? scan.imageUri
    : await uploadScanImage(userId, scan.imageUri);

  const { data, error } = await supabase
    .from("scans")
    .insert({
      user_id: userId,
      image_url: imageUrl,
      title: scan.title,
      category: scan.category,
      description: scan.description,
      reusability_percentage: scan.reusabilityPercentage,
      disposal_instructions: scan.disposalInstructions,
      cleaning_guidance: scan.cleaningGuidance ?? null,
      more_info: scan.moreInfo,
    })
    .select()
    .single<ScanRow>();

  if (error) throw error;

  return mapRowToScan(data);
}

export async function fetchUserScans(userId: string): Promise<Scan[]> {
  const { data, error } = await supabase
    .from("scans")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .returns<ScanRow[]>();

  if (error) throw error;

  return (data ?? []).map(mapRowToScan);
}
