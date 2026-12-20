import { useAuthStore } from "@/stores/authStore";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LoginScreen = () => {
  const { login } = useAuthStore();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-emerald-50/40 px-6 py-4">
        <Text className="text-4xl font-bold">
          <Text className="text-emerald-900">Trash</Text>
          <Text className="text-emerald-600">Wise</Text>
        </Text>

        {/* Animation */}
        <View className="flex-1">
          <Image
            source={require("../../../assets/images/login-intro.gif")}
            style={{ width: "100%", height: "100%" }}
            contentFit="contain"
            autoplay={true}
          />
        </View>

        <View className="mt-auto mb-4 gap-2">
          <Pressable
            className="flex-row gap-2 border border-emerald-600 h-14 px-4 py-3 justify-center items-center rounded-lg"
            onPress={() => {
              login({
                id: "1",
                name: "John Doe",
                email: "john.doe@example.com",
              });
              router.replace("/(app)/HomeScreen");
            }}
          >
            <Image
              source={{
                uri: "https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png",
              }}
              style={{ height: 24, width: 24 }}
            />

            <Text className="text-emerald-600 font-semibold">
              Continue with Google
            </Text>
          </Pressable>

          <Pressable
            className="bg-emerald-600 h-14 px-4 py-3 justify-center items-center rounded-lg"
            onPress={() => router.replace("/(app)/HomeScreen")}
          >
            <Text className="text-white font-semibold">Continue as Guest</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
