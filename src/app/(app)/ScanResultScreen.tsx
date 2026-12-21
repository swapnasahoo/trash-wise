import { analyzeScanImage } from "@/services/scanAnalysis";
import { uploadScanImage } from "@/services/scanRepository";
import { useAuthStore } from "@/stores/authStore";
import { useScanStore } from "@/stores/scanStore";
import { Scan, WasteCategory } from "@/types/Scan";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Trash2 } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BIN_BY_CATEGORY: Record<
  WasteCategory,
  { label: string; dotColor: string }
> = {
  Recyclable: { label: "Blue Bin", dotColor: "#2563eb" },
  Compost: { label: "Green Bin", dotColor: "#059669" },
  Landfill: { label: "Black Bin", dotColor: "#4b5563" },
  Hazardous: { label: "Hazardous Drop-off", dotColor: "#dc2626" },
  "E-Waste": { label: "E-Waste Drop-off", dotColor: "#d97706" },
};

const ScanResultScreen = () => {
  const { imageUri, scanId } = useLocalSearchParams<{
    imageUri?: string;
    scanId?: string;
  }>();

  const userId = useAuthStore((state) => state.user?.id);
  const saveScan = useScanStore((state) => state.saveScan);
  const getScanById = useScanStore((state) => state.getScanById);

  const existingScan = scanId ? getScanById(scanId) : undefined;
  const [scan, setScan] = useState<Scan | null>(existingScan ?? null);
  const [localDataUri, setLocalDataUri] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(!existingScan && !!imageUri);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!imageUri || !imageUri.startsWith("file://")) return;

    let cancelled = false;
    fetch(imageUri)
      .then((res) => res.blob())
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error("Failed to read image"));
            reader.onloadend = () => {
              if (typeof reader.result === "string") resolve(reader.result);
            };
            reader.readAsDataURL(blob);
          })
      )
      .then((dataUrl) => {
        if (!cancelled) setLocalDataUri(dataUrl);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [imageUri]);

  useEffect(() => {
    if (existingScan || !imageUri) return;

    let cancelled = false;

    async function processImage(uri: string) {
      try {
        setIsAnalyzing(true);
        setError(null);
        const targetUri =
          userId && !uri.startsWith("http")
            ? await uploadScanImage(userId, uri)
            : uri;
        const result = await analyzeScanImage(targetUri);
        if (cancelled) return;
        const saved = await saveScan(result, userId);
        if (!cancelled) {
          setScan(saved);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not analyze this image. Please try again."
          );
        }
      } finally {
        if (!cancelled) {
          setIsAnalyzing(false);
        }
      }
    }

    processImage(imageUri);

    return () => {
      cancelled = true;
    };
  }, [imageUri, existingScan, saveScan, userId]);

  // Use local data URI (fixes Expo Go Android %40/%2F cache path ENOENT) or fallback to imageUri/scan.imageUri
  const displayImage = localDataUri ?? imageUri ?? scan?.imageUri;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-emerald-50/40">
        {/* Top bar with back button */}
        <View className="px-6 py-3 flex-row items-center">
          <Pressable
            onPress={() => router.back()}
            className="size-10 rounded-full bg-white items-center justify-center shadow-xs"
            hitSlop={8}
          >
            <ArrowLeft size={20} color="#064e3b" />
          </Pressable>
        </View>

        <ScrollView
          className="flex-1 px-6"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Clicked object image */}
          {displayImage ? (
            <Image
              source={{ uri: displayImage }}
              style={{
                width: "100%",
                height: 260,
                borderRadius: 12,
                backgroundColor: "#ecfdf5",
              }}
              contentFit="cover"
            />
          ) : null}

          {isAnalyzing ? (
            <View className="bg-white rounded-xl p-6 mt-4 items-center gap-3">
              <ActivityIndicator size="large" color="#059669" />
              <Text className="text-base font-semibold text-emerald-900">
                Analyzing object...
              </Text>
              <Text className="text-xs text-gray-500 text-center">
                Identifying material, waste category, and recycling lifecycle
              </Text>
            </View>
          ) : error ? (
            <View className="bg-white rounded-xl p-5 mt-4 items-center gap-2">
              <Text className="text-sm text-red-600 text-center">{error}</Text>
            </View>
          ) : scan ? (
            <View className="mt-4 gap-4">
              {/* Title, Category & Description */}
              <View className="bg-white rounded-xl p-4 gap-2">
                <View className="flex-row flex-wrap items-center gap-2">
                  <View className="bg-emerald-100 px-2.5 py-1 rounded-full">
                    <Text className="text-xs font-semibold text-emerald-800">
                      {scan.category}
                    </Text>
                  </View>

                  <View className="flex-row items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-full">
                    <Trash2
                      size={12}
                      color={BIN_BY_CATEGORY[scan.category].dotColor}
                    />
                    <Text className="text-xs font-semibold text-gray-700">
                      {BIN_BY_CATEGORY[scan.category].label}
                    </Text>
                  </View>
                </View>

                <Text className="text-xl font-bold text-gray-900">
                  {scan.title}
                </Text>

                <Text className="text-sm text-gray-600 leading-5">
                  {scan.description}
                </Text>
              </View>

              {/* Reusability & Disposal */}
              <View className="bg-white rounded-xl p-4 gap-3">
                <View className="gap-1.5">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                      Reusability
                    </Text>
                    <Text className="text-sm font-bold text-emerald-800">
                      {scan.reusabilityPercentage}%
                    </Text>
                  </View>
                  <View className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <View
                      className="h-full bg-emerald-600 rounded-full"
                      style={{
                        width: `${Math.min(100, Math.max(0, scan.reusabilityPercentage))}%`,
                      }}
                    />
                  </View>
                </View>

                <InfoRow
                  label="Disposal instructions"
                  value={scan.disposalInstructions}
                />

                {scan.cleaningGuidance ? (
                  <InfoRow
                    label="Cleaning & separation"
                    value={scan.cleaningGuidance}
                  />
                ) : null}
              </View>

              {/* More Information */}
              <View className="bg-white rounded-xl p-4 gap-3">
                <Text className="text-base font-bold text-emerald-900">
                  More information
                </Text>

                <InfoRow
                  label="Current state"
                  value={scan.moreInfo.currentState}
                />
                <InfoRow
                  label="How it's refined & recycled"
                  value={scan.moreInfo.recyclingProcess}
                />
                <InfoRow
                  label="How it might reach you again"
                  value={scan.moreInfo.futureReturn}
                />
              </View>
            </View>
          ) : null}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="gap-1 border-t border-gray-100 pt-3">
      <Text className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
        {label}
      </Text>
      <Text className="text-sm text-gray-600 leading-5">{value}</Text>
    </View>
  );
}

export default ScanResultScreen;
