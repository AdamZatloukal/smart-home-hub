import { Pressable, Text, View } from "react-native";
import { styles } from "../styles/ColorItem";
import { LightStateContext } from "./LightStateProvider";
import { useContext } from "react";

type ColorItemProps = {
    color: string,
    onPress?: () => void,
    borderWidth: number,
    text?: string
}

function ColorItem({ color, onPress, borderWidth, text }: ColorItemProps) {
    const lightState = useContext(LightStateContext)
    
        if (!lightState) {
            throw new Error("LightStateContext must be used inside LightStateProvider");
        }
    
        const { backendOnline } = lightState
    

    return (
        <Pressable
            onPress={onPress}
            disabled={!backendOnline}
        >
            <View style={[styles.container, {backgroundColor: color, borderWidth: borderWidth, opacity: backendOnline ? 1 : 0.4}]}>
                <Text
                    style={{alignSelf:"center"}}
                >{text}</Text>
            </View>
        </Pressable>
    );
}

export default ColorItem;