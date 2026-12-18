import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "../../global.css";

export default function Home() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <View className="flex-1 items-center justify-center bg-brandDark p-6">
        <View className="w-full max-w-sm items-center rounded-2xl p-6 shadow-lg bg-white">
          <Text className="mb-2 text-2xl font-bold text-primary-900">
            Doc Converter Pro
          </Text>
          <Text className="mb-4 text-center text-sm text-slate-600">
            Convert Your Important Document !
          </Text>
          <View className="rounded-xl bg-primary-600 px-5 py-2.5">
            <Text className="font-semibold text-white">
              Environment Verified
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  );
}
