import AsyncStorage from '@react-native-async-storage/async-storage';
import { colorDataType, defaultData } from '../data/colorData';

async function loadJson<T>(key: string): Promise<T | null> {
    const jsonData = await AsyncStorage.getItem(key);
    return jsonData ? JSON.parse(jsonData) as T : null;
}

export async function loadIsEnabled(defaultValue = false) {
    const stored = await loadJson<{ isEnabled: boolean }>("isEnabled");
    return stored?.isEnabled ?? defaultValue;
}

export async function loadColors(defaultValue: colorDataType = defaultData) {
    return await loadJson<colorDataType>("colors") ?? defaultValue;
}

export async function loadSelectedColor(defaultValue = defaultData[0].color) {
    const stored = await loadJson<{ selectedId: string }>("selectedColor");
    return stored?.selectedId ?? defaultValue;
}

export async function loadMode(defaultValue = 0) {
    const stored = await loadJson<{ mode: number }>("mode");
    return stored?.mode ?? defaultValue;
}

export async function loadBrightness(defaultValue = 255) {
    const stored = await loadJson<{ brightness: number }>("brightness");
    return stored?.brightness ?? defaultValue;
}

export async function loadSpeed(defaultValue = 0) {
    const stored = await loadJson<{ speed: number }>("speed");
    return stored?.speed ?? defaultValue;
}