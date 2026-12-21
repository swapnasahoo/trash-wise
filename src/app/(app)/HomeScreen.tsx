import { SAMPLE_SCANS } from "@/data/sampleScans";
import { useAuthStore } from "@/stores/authStore";
import { formatRelativeTime, useScanStore } from "@/stores/scanStore";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { router } from "expo-router";
import { ArrowRight, Maximize, Minimize } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const user = useAuthStore((state) => state.user);
  const scans = useScanStore((state) => state.scans);
  const loadScans = useScanStore((state) => state.loadScans);
  const displayedScans = (scans.length > 0 ? scans : SAMPLE_SCANS).slice(0, 5);

  useEffect(() => {
    if (user?.id) {
      loadScans(user.id);
    }
  }, [user?.id, loadScans]);

  const cameraRef = useRef<CameraView>(null);

  async function takePicture() {
    try {
      if (cameraRef.current) {
        const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
        if (photo?.uri) {
          setIsFullscreen(false);
          router.push({
            pathname: "/(app)/ScanResultScreen",
            params: { imageUri: photo.uri },
          });
        }
      }
    } catch (error) {
      console.error("Failed to take picture:", error);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-emerald-50/40 px-6 py-4">
        <Text className="text-3xl font-bold tracking-tight">
          <Text className="text-emerald-900">Trash</Text>
          <Text className="text-emerald-600">Wise</Text>
        </Text>

        {permission?.granted ? (
          <View
            style={{
              height: isFullscreen ? "100%" : "40%",
              width: "100%",
              position: "relative",
              marginVertical: 16,
            }}
          >
            <CameraView
              ref={cameraRef}
              style={{
                flex: 1,
                borderRadius: 8,
              }}
            />

            <Pressable
              className="absolute top-4 right-4"
              onPress={() => setIsFullscreen((prev) => !prev)}
            >
              {isFullscreen ? (
                <Minimize size={24} color="white" />
              ) : (
                <Maximize size={24} color="white" />
              )}
            </Pressable>

            <Pressable
              className={`bg-transparent rounded-full absolute left-1/2 -translate-x-1/2 items-center justify-center border-[4px] border-white/80 ${
                isFullscreen ? "size-16 bottom-24" : "size-12 bottom-3"
              }`}
              onPress={takePicture}
            >
              <View
                className={`bg-white rounded-full ${
                  isFullscreen ? "size-12" : "size-9"
                }`}
              />
            </Pressable>
          </View>
        ) : (
          <View className="h-[40%] w-full bg-black rounded-lg my-4">
            <Pressable
              className="bg-emerald-600 mt-auto mb-6 self-center px-4 py-3 justify-center rounded-lg"
              onPress={requestPermission}
            >
              <Text className="text-center font-semibold text-white">
                Grant permission
              </Text>
            </Pressable>
          </View>
        )}

        <View className="mt-2">
          <View className="flex-row items-center justify-between">
            <Text className="text-black font-bold text-lg">Recent scans</Text>

            <Pressable
              className="flex-row items-center gap-0.5"
              onPress={() => router.push("/(app)/ScanHistoryScreen")}
            >
              <Text className="text-emerald-600 font-semibold text-base">
                View all
              </Text>

              <ArrowRight size={16} color="#047857" strokeWidth={2} />
            </Pressable>
          </View>

          <View className="gap-2 mt-3">
            {displayedScans.map((scan) => (
              <Pressable
                key={scan.id}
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
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
