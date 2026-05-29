import { useContext } from "react";
import { Pressable, Text } from "react-native";
import { LightStateContext } from "./LightStateProvider";
import { styles } from "../styles/ModeItem";

type ModeItemProps = {
    name: string;
    onPress?: () => void;
};

function ModeItem({ name, onPress }: ModeItemProps) {
    const lightState = useContext(LightStateContext)

    if (!lightState) {
        throw new Error("LightStateContext must be used inside LightStateProvider");
    }

    const { backendOnline } = lightState

    return (
        <Pressable
            onPress={onPress}
            disabled={!backendOnline}
            style={({ pressed }) => [
                styles.container,
                {
                    opacity: backendOnline ? (pressed ? 0.8 : 1) : 0.4
                }
            ]}
        >
            <Text style={styles.text}>{name}</Text>
        </Pressable>
    );
}

export default ModeItem;