import { Pressable, Text } from "react-native";
import { styles } from "../styles/ModeItem";

type ModeItemProps = {
    name: string;
    onPress?: () => void;
};

function ModeItem({ name, onPress }: ModeItemProps) {
    return (
        <Pressable onPress={onPress} style={styles.container}>
            <Text style={styles.text}>{name}</Text>
        </Pressable>
    );
}

export default ModeItem;