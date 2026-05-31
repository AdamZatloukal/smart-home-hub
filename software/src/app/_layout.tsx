import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, useFonts } from "@expo-google-fonts/inter";
import { Stack } from "expo-router";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {Root as PopupRootProvider} from '@sekizlipenguen/react-native-popup-confirm-toast';
import { NavigationBar } from "expo-navigation-bar";
import LightStateProvider from "../components/LightStateProvider";
import changeNavigationBarColor from "react-native-navigation-bar-color";
import { NativeModules, Platform, StatusBar } from "react-native";
import { useEffect } from "react";

const APP_BACKGROUND = "#dcdde1";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold });

  useEffect(() => {
    if (Platform.OS !== "android") {
      return;
    }

    NavigationBar.setStyle("light");

    if (NativeModules.NavigationBarColor) {
      try {
        changeNavigationBarColor(APP_BACKGROUND, true, true);
      } catch {
        // Native module is not available in Expo Go or an unbuilt binary.
      }
    }
  }, []);

  if (!fontsLoaded) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <PopupRootProvider>
        <BottomSheetModalProvider>
          <LightStateProvider>
            <Stack screenOptions={{animation: "ios_from_left", headerShown: false }} />
          </LightStateProvider>
        </BottomSheetModalProvider>
      </PopupRootProvider>
    </GestureHandlerRootView>
  );
}
