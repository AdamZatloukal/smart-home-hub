import BottomSheetBrightness from "@/src/components/BottomSheetBrightness";
import BottomSheetColors from "@/src/components/BottomSheetColors";
import { default as ColorList } from "@/src/components/ColorList";
import DashboardLight from "@/src/components/DashboardLight";
import LightSetting from "@/src/components/LightSetting";
import { styles } from "@/src/styles/light";
import { loadColors, loadMode, loadSelectedColor } from "@/src/utils/loadStorage";
import Feather from "@expo/vector-icons/Feather";
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colorDataType } from "../../data/colorData";
import BottomSheetMode from "@/src/components/BottomSheetMode";
import { modeData } from "@/src/data/modeData";


// add removing colors from color list and setting color straight from color picker
// add fetch for current color at startup (stored in esp - its better when we fetch it from the esp to keep it synced)


function renderWidget(
    widget: string | undefined,
    selectedId: string |undefined,
    setSelectedId: Function,
    data: colorDataType,
    setData: Function,
    mode: number | undefined,
    setMode: Function    
) {
    switch (widget) {
        case "Oblíbené":
            return <BottomSheetColors selectedId={selectedId} setSelectedId={setSelectedId} data={data} setData={setData} />
        case "Jas a rychlost":
            return <BottomSheetBrightness />
        case "Přizpůsobit":
            return <BottomSheetMode mode={mode} setMode={setMode} />
        default:
            return null
    }
}

function Light() {
    const router = useRouter();
    const [data, setData] = useState<colorDataType>([]);

    useEffect(() => {
        async function fetchData() {
            const colorData: colorDataType = await loadColors()
            setData(colorData)
        }
        fetchData()
    }, [])

    const bottomSheetRef = useRef<any>(null);

    const [widget, setWidget] = useState<string>()
    const [selectedColorId, setSelectedColorId] = useState<string>();
    const [mode, setMode] = useState<number>();

    
    useEffect(() => {
        async function loadSelectedId() {            
            const selectedId = await loadSelectedColor()
            setSelectedColorId(selectedId);
        }
        async function loadModeValue() {
            const loadedMode = await loadMode()
            setMode(loadedMode);
        }
        loadSelectedId()
        loadModeValue()
    }, [])

    /*
    const handleSheetChanges = useCallback((index: number) => {
        console.log("handleSheetChanges", index)
    }, []);
    */
   
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={[styles.screen, { position: "relative" }]}>
                <Pressable
                    onPress={() => router.replace("/")}
                    style={styles.backButton}
                    hitSlop={12}
                >
                    <Feather name="arrow-left" size={28} color="#111" />
                </Pressable>
                <DashboardLight catchphrase="Řídící panel" colorHex={selectedColorId} data={data} setData={setData} />
                <ScrollView
                    contentContainerStyle={styles.container}
                    showsVerticalScrollIndicator={false}
                >
                    <LightSetting name="Oblíbené" iconName="heart" bottomSheetRef={bottomSheetRef} setWidget={setWidget}>
                        <View style={styles.colorListContainer}>
                            <Text style={styles.favouriteText}>Nastav oblíbené barvy nebo přidej novou barvu</Text>
                            <ColorList enableScroll={true}
                                setSelectedId={setSelectedColorId}
                                selectedId={selectedColorId}
                                onlyRenderFavourite={true}
                                data={data} />
                        </View>
                    </LightSetting>
                    <LightSetting name="Jas a rychlost" iconName="sliders" bottomSheetRef={bottomSheetRef} setWidget={setWidget}>
                        <View style={styles.brightnessContainer}>
                            <Text style={styles.brightnessText}>
                                Jas nelze nastavit při některých režimech
                                Rychlost nelze nastavit v režimu Static
                            </Text>
                        </View>
                    </LightSetting>
                    <LightSetting name="Přizpůsobit" iconName="settings" bottomSheetRef={bottomSheetRef} setWidget={setWidget} >
                        <View style={styles.brightnessContainer}>
                            <Text style={styles.brightnessText}>Režim: {(modeData.find((item) => item.code === mode))?.name ?? "-"}</Text>
                        </View>
                    </LightSetting>
                    <LightSetting name="Přizpůsobit" iconName="settings" bottomSheetRef={bottomSheetRef} setWidget={setWidget} />
                </ScrollView>
                <BottomSheet
                    ref={bottomSheetRef}
                    snapPoints={["1%","25%", "60%", "80%", "89%"]}
                    enableDynamicSizing={false}
                    enablePanDownToClose={true}
                    backgroundStyle={styles.backgroundStyles}
                    handleIndicatorStyle={styles.handleStyle}
                    index={0}
                    animateOnMount={true}
                    enableContentPanningGesture={false}
                >
                    <BottomSheetView style={styles.contentContainer}>
                        {
                            renderWidget(widget, selectedColorId, setSelectedColorId, data, setData, mode, setMode)
                        }
                    </BottomSheetView>
                </BottomSheet>
            </View>
        </GestureHandlerRootView >
    )
}

export default Light;