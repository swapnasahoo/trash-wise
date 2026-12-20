import { CameraView, useCameraPermissions } from "expo-camera";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  const [permission, requestPermission] = useCameraPermissions();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-emerald-50/40 px-6 py-4">
        <Text className="text-3xl font-bold tracking-tight">
          <Text className="text-emerald-900">Trash</Text>
          <Text className="text-emerald-600">Wise</Text>
        </Text>

        {permission?.granted ? (
          <View className="h-[40%] w-full my-4">
            <CameraView
              style={{
                flex: 1,
                borderRadius: 8,
              }}
            />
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
