import { Colors } from "@/src/constants/Colors";
import { Href, useRouter } from "expo-router";
import React, { useContext, useEffect } from "react";
import { Image, Pressable, Switch, Text, View } from "react-native";
import { PressableProps } from "react-native/Libraries/Components/Pressable/Pressable";
import { Styles } from "../styles/ApplianceCard";
import { LightStateContext } from "./LightStateProvider";
import { saveToStorage, loadFromStorage } from "../utils/storage";
import { backend } from "../constants/BackendInfo";


type ApplianceCardProps = PressableProps & {
    name: string,
    href: Href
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

function ApplianceCard({ name, href, ...pressableProps }: ApplianceCardProps) {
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

    const router = useRouter();

    function toggleSwitch() {
        const nextValue = !isEnabled
                setIsEnabled(nextValue)
                postDataBool(nextValue)
                saveToStorage({isEnabled: nextValue}, "isEnabled")
    }


    return (
        <Pressable
            style={({ pressed }) => [
                Styles.card,
                {
                    backgroundColor: pressed ? Colors.applianceCardPressed : Colors.applianceCard,
                    opacity: pressed ? 0.8 : 1
                }]
            }
            onPress={() => {
                router.push(href);
             }}
        >
            <View style={Styles.iconContainer}>
                <Image
                    source={require("../assets/images/light-icon.png")}
                    style={Styles.icon}
                ></Image>
            </View>
            <Text style={Styles.title}>{name}</Text>
            <View style={Styles.visualElement}>
                <View style={Styles.visualElementInner1} />
                <View style={Styles.visualElementInner2} />
            </View>
            <View style={Styles.switchContainer}>
                <Switch
                    onValueChange={toggleSwitch}
                    value={isEnabled}
                    style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                />
            </View>
        </Pressable>
    )
}

export default ApplianceCard;