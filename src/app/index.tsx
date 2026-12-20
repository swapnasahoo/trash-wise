import { useAuthStore } from "@/stores/authStore";
import { Redirect } from "expo-router";

const index = () => {
  const { isLoading, isLoggedIn } = useAuthStore();

  if (isLoading) {
    return null;
  }

  if (isLoggedIn) {
    return <Redirect href="/(app)/HomeScreen" />;
  }

  return <Redirect href="/(auth)/LoginScreen" />;
};

export default index;
