import { useAuthStore } from "@/stores/authStore";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LoginScreen = () => {
  const { signInWithGoogle, loginAsGuest } = useAuthStore();
  const router = useRouter();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isGuestSigningIn, setIsGuestSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogleSignIn() {
    setError(null);
    setIsSigningIn(true);
    const result = await signInWithGoogle();
    setIsSigningIn(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.signedIn) {
      router.replace("/(app)/HomeScreen");
    }
  }

  async function handleGuestSignIn() {
    setError(null);
    setIsGuestSigningIn(true);
    const result = await loginAsGuest();
    setIsGuestSigningIn(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.signedIn) {
      router.replace("/(app)/HomeScreen");
    }
  }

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
          {error ? (
            <Text className="text-xs text-red-600 text-center mb-1">
              {error}
            </Text>
          ) : null}

          <Pressable
            className="flex-row gap-2 border border-emerald-600 h-14 px-4 py-3 justify-center items-center rounded-lg"
            disabled={isSigningIn || isGuestSigningIn}
            onPress={handleGoogleSignIn}
          >
            {isSigningIn ? (
              <ActivityIndicator size="small" color="#059669" />
            ) : (
              <Image
                source={{
                  uri: "https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png",
                }}
                style={{ height: 24, width: 24 }}
              />
            )}

            <Text className="text-emerald-600 font-semibold">
              {isSigningIn ? "Signing in..." : "Continue with Google"}
            </Text>
          </Pressable>

          <Pressable
            className="bg-emerald-600 h-14 px-4 py-3 justify-center items-center rounded-lg flex-row gap-2"
            disabled={isSigningIn || isGuestSigningIn}
            onPress={handleGuestSignIn}
          >
            {isGuestSigningIn ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : null}
            <Text className="text-white font-semibold">
              {isGuestSigningIn ? "Starting guest..." : "Continue as Guest"}
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
