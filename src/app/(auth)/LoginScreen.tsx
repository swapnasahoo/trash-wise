import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LoginScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-emerald-50/40 px-6 py-4">
        <Text className="text-4xl font-bold">
          <Text className="text-emerald-900">Trash</Text>
          <Text className="text-emerald-600">Wise</Text>
        </Text>

        <View className="mt-auto mb-4 gap-2">
          <Pressable className="flex-row gap-2 border border-emerald-600 h-14 px-4 py-3 justify-center items-center rounded-lg">
            <Image
              source={{
                uri: "https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png",
              }}
              className="size-6"
            />

            <Text className="text-emerald-600 font-semibold">
              Continue with Google
            </Text>
          </Pressable>

          <Pressable className="bg-emerald-600 h-14 px-4 py-3 justify-center items-center rounded-lg">
            <Text className="text-white font-semibold">Continue as Guest</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
