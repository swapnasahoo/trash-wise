import { SAMPLE_SCANS } from "@/data/sampleScans";
import { formatRelativeTime, useScanStore } from "@/stores/scanStore";
import { Image } from "expo-image";
import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ScanHistoryScreen = () => {
  const scans = useScanStore((state) => state.scans);
  const allScans = scans.length > 0 ? scans : SAMPLE_SCANS;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-emerald-50/40 px-6 py-4">
        {/* Header */}
        <View className="flex-row items-center gap-3 mb-4">
          <Pressable
            onPress={() => router.back()}
            className="size-10 rounded-full bg-white items-center justify-center shadow-xs"
            hitSlop={8}
          >
            <ArrowLeft size={20} color="#064e3b" />
          </Pressable>
          <Text className="text-xl font-bold text-emerald-900">All scans</Text>
        </View>

        <FlatList
          data={allScans}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingBottom: 24 }}
          renderItem={({ item: scan }) => (
            <Pressable
              className="flex-row items-center gap-3 bg-white shadow-xs elevation-xs rounded-lg p-2.5 transition-all ease-in active:scale-[0.98]"
              onPress={() =>
                router.push({
                  pathname: "/(app)/ScanResultScreen",
                  params: { scanId: scan.id },
                })
              }
            >
              <Image
                source={{ uri: scan.imageUri }}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  backgroundColor: "#ecfdf5",
                }}
                contentFit="cover"
              />

              <View className="flex-1">
                <Text
                  className="text-sm font-semibold text-gray-900"
                  numberOfLines={1}
                >
                  {scan.title}
                </Text>
                <Text className="text-xs text-emerald-700 font-medium mt-0.5">
                  {scan.category} ·{" "}
                  <Text className="text-gray-400 font-normal">
                    {formatRelativeTime(scan.scannedAt)}
                  </Text>
                </Text>
              </View>

              {scan.id.startsWith("sample-") ? (
                <View className="bg-gray-100 px-2 py-0.5 rounded-full">
                  <Text className="text-[11px] font-medium text-gray-500">
                    Sample
                  </Text>
                </View>
              ) : null}
            </Pressable>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default ScanHistoryScreen;
