import { useContext, useEffect } from "react";
import { Image, Pressable, Switch, Text, View } from "react-native";
import { colorDataType } from "../data/colorData";
import { styles } from "../styles/DashboardLight";
import { loadFromStorage, saveToStorage } from "../utils/storage";
import { backend } from "../constants/BackendInfo";
import { LightStateContext } from "./LightStateProvider";

type DashboardProps = {
    catchphrase: string
    colorHex: string | undefined,
    data: colorDataType
    setData: Function
}

function getColor(colorHex: string | undefined, data: colorDataType) {
    return data.find((item) => item.color === colorHex)
}

async function postDataBool(val: boolean) {

    const res = await fetch(backend.postUrlOnOff, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(val)
    })
    const result = await res.text()
    console.log(result) // debug
}

function DashboardLight({ catchphrase, colorHex, data, setData }: DashboardProps) {
    const lightState = useContext(LightStateContext)

    if (!lightState) {
        throw new Error("LightStateContext must be used inside LightStateProvider");
    }

    const { isEnabled, setIsEnabled } = lightState

    useEffect(() => {
        async function loadBool() {
            const res = await loadFromStorage("isEnabled")
            if (typeof res === "object" && "isEnabled" in res) {
                console.log(res.isEnabled)
                return res.isEnabled;
            }
            else {
                return false
            }
        }

        async function init() {
            const res = await loadBool()
            setIsEnabled(res)
            postDataBool(res)    
        }

        init()
    },[])

    const heartImages = {
        empty: require("../assets/images/heart-empty.png"),
        filled: require("../assets/images/heart-filled.png")
    };

    function toggleSwitch() {
        // add fetch
        const nextValue = !isEnabled
        setIsEnabled(nextValue)
        postDataBool(nextValue)
        saveToStorage({isEnabled: nextValue}, "isEnabled")
    }

    return (
        <View style={styles.dashboard}>
            <View style={styles.titleContainer}>
                <Text style={styles.catchphrase}>{catchphrase}</Text>
                <View style={styles.dashboardContainer}>
                    <View style={styles.dashboardMain}>
                        <Text style={styles.colorTitleText}>Aktuální barva</Text>
                        <Text style={styles.colorText}>{colorHex?.toUpperCase() ?? "Nelze načíst"}</Text>
                    </View>
                    <View style={[styles.dashboardColor, { backgroundColor: colorHex }]}>
                        <View style={styles.heartContainer}>
                            <Pressable
                                onPress={() => {
                                    const newData = data.map((item) =>
                                        item.color === colorHex ? { ...item, isFavourite: !item.isFavourite } : item
                                    )

                                    setData(newData)
                                    saveToStorage(newData, "colors")
                                }}
                            >
                                <Image source={heartImages[getColor(colorHex, data)?.isFavourite ? "filled" : "empty"]}></Image>
                            </Pressable>
                        </View>
                        <View style={styles.switchContainer}>
                            <Switch
                                onValueChange={toggleSwitch}
                                value={isEnabled}
                                style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default DashboardLight;