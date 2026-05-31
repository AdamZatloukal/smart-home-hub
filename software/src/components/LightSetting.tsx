import Feather from '@expo/vector-icons/Feather';
import { ComponentProps, ReactNode, RefObject } from "react";
import { Pressable, Text, View } from "react-native";
import { styles } from "../styles/LightSetting";

// add flatlist of fav colors, color picker in botoom sheet, other options

type LightSettingProps = {
    name: string
    bottomSheetRef?: RefObject<any>
    children?: ReactNode,
    setWidget: Function
    iconName: ComponentProps<typeof Feather>["name"]
}

function LightSetting({ name, bottomSheetRef, children, setWidget, iconName }: LightSettingProps) {

    return (
        <View style={styles.settingContainer}>
            <View style={styles.settingContainerInner}>
                <View style={styles.titleRow}>
                    <Feather name={iconName} size={20} color="black" />
                    <Text style={styles.settingName}>{name}</Text>
                </View>
                {children}
                <Pressable
                    onPress={() => {
                        setWidget(name)
                        bottomSheetRef?.current?.snapToIndex(1)
                    }}
                    style={styles.expandIcon}
                >
                    <Feather name="arrow-right" size={32} color="black" />
                </Pressable>
            </View>
        </View>
    )
}

export default LightSetting