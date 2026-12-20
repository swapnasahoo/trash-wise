import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-emerald-50/40 px-6 py-4">
        <Text className="text-3xl font-bold tracking-tight">
          <Text className="text-emerald-900">Trash</Text>
          <Text className="text-emerald-600">Wise</Text>
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
