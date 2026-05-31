import { createContext, ReactNode, useEffect, useState } from "react";
import { getConfig, getHealth } from "../utils/getData";
import { loadBrightness, loadMode, loadSelectedColor, loadSpeed } from "../utils/loadStorage";
import { postDataBrightness, postDataColor, postDataSpeed, postModeData } from "../utils/postData";
import { Popup, Toast } from '@sekizlipenguen/react-native-popup-confirm-toast'
import Feather from "@expo/vector-icons/Feather";


type LightStateContextType = {
  isEnabled: boolean;
  setIsEnabled: (value: boolean) => void;
  backendOnline: boolean;
  setBackendOnline: (value: boolean) => void;
}

type BackendLight = {
  color?: string;
  brightness: number;
  speed: number;
  mode: number;
};

function isBackendLight(obj: any): obj is BackendLight {
  return (
    obj &&
    typeof obj.color === "string" &&
    ["brightness", "speed", "mode"].every((key) => typeof obj[key] === "number")
  );
}

async function checkSync() {
  const online = await getHealth();
  if (!online) {
    return;
  }

  const text = await getConfig();
  const parsed = JSON.parse(text);

  const localColor = await loadSelectedColor();
  const localBrightness = await loadBrightness();
  const localSpeed = await loadSpeed();
  const localMode = await loadMode();

  if (isBackendLight(parsed)) {

    if (parsed.color !== (localColor.toUpperCase())) {
      console.log(parsed.color)
      console.log(localColor.toUpperCase)
      console.log("CONFIG SYNC: Color mismatch. posting frontend colors");
      await postDataColor(localColor);
    }
    if (parsed.brightness !== localBrightness) {
      console.log("CONFIG SYNC:  Brightness mismatch. posting frontend brightness");
      await postDataBrightness(localBrightness);
    }
    if (parsed.speed !== localSpeed) {
      console.log("CONFIG SYNC:  Speed mismatch. posting frontend speed");
      await postDataSpeed(localSpeed);
    }
    if (parsed.mode !== localMode) {
      console.log("CONFIG SYNC:  Mode mismatch. posting frontend mode");
      await postModeData(localMode);
    }

  } else {
    console.log("Synchronization failed. Using posting frontend data...");
    await postDataColor(localColor);
    await postDataBrightness(localBrightness);
    await postDataSpeed(localSpeed);
    await postModeData(localMode);
  }
}

export const LightStateContext = createContext<LightStateContextType | undefined>(undefined)

function LightStateProvider({ children }: { children: ReactNode }) {
  const [isEnabled, setIsEnabled] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);
  const [startupDone, setStartupDone] = useState(false);

  useEffect(() => {
    let mounted = true;
    let stableOnline: boolean | undefined;
    let pendingOnline: boolean | undefined;
    let pendingCount = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    async function checkHealth() {
      const online: boolean = await getHealth();
      if (!mounted) {
        return online;
      }

      if (stableOnline === undefined) {
        stableOnline = online;
        setBackendOnline(online);
        setStartupDone(true);
        return online;
      }

      if (online === stableOnline) {
        pendingOnline = undefined;
        pendingCount = 0;
        return online;
      }

      if (pendingOnline !== online) {
        pendingOnline = online;
        pendingCount = 1;
        return online;
      }

      pendingCount += 1;
      if (pendingCount >= 2) {
        stableOnline = online;
        pendingOnline = undefined;
        pendingCount = 0;
        setBackendOnline(online);
      }

      return online;
    }
    const checks = async () => {
      await checkSync();
    }

    intervalId = setInterval(checkHealth, 3000);
    checks();

    return () => {
      mounted = false;
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);

useEffect(() => {
  if (!startupDone) {
    return;
  }

  const check = async () => {
    await checkSync();
  }

  if (backendOnline === true) {
    check()
    Toast.show({
      title: "Spojení bylo ustáleno",
      text: "Připojení ke krabičce bylo úspěšné",
      backgroundColor: "#19ad0c",
      timeColor: '#440f5f',
      timing: 1500,
      icon: <Feather name="rss" size={25} color="#fff" />,
      position: "bottom"
    })
  }

  if (!backendOnline) {
    Popup.show({
      type: "danger",
      title: "Zařízení je vypnuté",
      textBody: "Pro nastavení světel je nutné mít zaplou krabičku.",
      buttonText: "OK",
      callback: () => Popup.hide()
    })
  }

},[backendOnline, startupDone])

  return (
    <LightStateContext.Provider value={{ isEnabled, setIsEnabled, backendOnline, setBackendOnline }}>
      {children}
    </LightStateContext.Provider>
  );

}

export default LightStateProvider;