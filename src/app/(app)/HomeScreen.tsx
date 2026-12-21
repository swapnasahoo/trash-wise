import { CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { ArrowRight, Maximize, Minimize } from "lucide-react-native";
import { useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RECENT_SCANS = [
  {
    id: "1",
    name: "Plastic Water Bottle",
    category: "Recyclable",
    scannedAt: "2m ago",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&q=80",
  },
];

const HomeScreen = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const cameraRef = useRef<CameraView>(null);

  async function takePicture() {
    try {
      if (cameraRef.current) {
        const photo = await cameraRef.current.takePictureAsync();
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

            {isFullscreen && (
              <Pressable
                className="size-16 bg-transparent rounded-full absolute bottom-24 left-1/2 -translate-x-1/2 items-center justify-center border-[4px] border-white/80"
                onPress={takePicture}
              >
                <View className="size-12 bg-white rounded-full" />
              </Pressable>
            )}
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
              onPress={() => {}}
            >
              <Text className="text-emerald-600 font-semibold text-base">
                View all
              </Text>

              <ArrowRight size={16} color="#047857" strokeWidth={2} />
            </Pressable>
          </View>

          <View className="gap-2 mt-3">
            {RECENT_SCANS.length === 0 ? (
              <View className="bg-white rounded-lg p-4 items-center">
                <Text className="text-sm text-gray-500">No recent scans</Text>
              </View>
            ) : (
              RECENT_SCANS.map((scan) => (
                <Pressable
                  key={scan.id}
                  className="flex-row items-center gap-3 bg-white shadow-xs elevation-xs rounded-lg p-2.5 transition-all ease-in active:scale-[0.98]"
                  onPress={() => {}}
                >
                  <Image
                    source={{ uri: scan.image }}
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
                      {scan.name}
                    </Text>
                    <Text className="text-xs text-emerald-700 font-medium mt-0.5">
                      {scan.category} ·{" "}
                      <Text className="text-gray-400 font-normal">
                        {scan.scannedAt}
                      </Text>
                    </Text>
                  </View>
                </Pressable>
              ))
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
