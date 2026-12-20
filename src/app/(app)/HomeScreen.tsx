import { CameraView, useCameraPermissions } from "expo-camera";
import { Maximize, Minimize } from "lucide-react-native";
import { useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
