import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import ColorPicker, { ColorFormatsObject, HueSlider, Panel1, Preview } from "reanimated-color-picker";
import { colorDataType } from "../data/colorData";
import { styles } from "../styles/BottomSheetColors";
import { saveToStorage } from "../utils/storage";
import ColorList from "./ColorList";
import Separator from "./Separator";

type BottomSheetColorsProps = {
    selectedId: string | undefined;
    setSelectedId: Function;
    data: colorDataType;
    setData: Function;
}

function BottomSheetColors({ selectedId, setSelectedId, data, setData }: BottomSheetColorsProps) {
    const [selectedColor, setSelectedColor] = useState<string>();

    const onSelectColor = ({ hex }: ColorFormatsObject) => {
        setSelectedColor(hex);
    };

    const canAddColor = Boolean(selectedColor);

    return (
        <View>
            <View style={styles.colorPickerContainer}>
                <Text style={styles.title}>Vyber barvu</Text>
                <Text style={styles.subtitle}>Dotykem nastavíš přesný odstín i jas.</Text>
                <View style={styles.pickerCard}>
                    <ColorPicker style={styles.colorPicker} value={selectedId} onCompleteJS={onSelectColor}>
                        <Preview hideText={true} disableOpacityTexture={true} hideInitialColor={true} style={styles.preview} />
                        <View style={styles.rowContainer}>
                            <HueSlider style={styles.hueSlider} vertical={true} />
                            <Panel1 style={styles.panel} />
                        </View>
                        <View style={styles.actionRow}>
                            <Pressable
                                style={({ pressed }) => [
                                    styles.actionButton,
                                    styles.addButton,
                                    (!canAddColor || pressed) && styles.actionButtonPressed,
                                ]}
                                disabled={!canAddColor}
                                onPress={async () => {
                                    if (data.find((value) => value.color === selectedColor) === undefined) {
                                        if (!selectedColor) {
                                            return;
                                        }

                                        const newData = [
                                            ...data,
                                            {
                                                color: selectedColor,
                                                isFavourite: false
                                            }
                                        ];

                                        setData(newData);
                                        await saveToStorage(newData, "colors");
                                    }
                                }}
                            >
                                <Text style={styles.addButtonText}>Přidat barvu</Text>
                            </Pressable>

                            <Pressable
                                style={({ pressed }) => [
                                    styles.actionButton,
                                    styles.removeButton,
                                    pressed && styles.actionButtonPressed,
                                ]}
                                onPress={async () => {
                                    const newData = data.filter((item) => item.color !== selectedId);
                                    setData(newData);
                                    await saveToStorage(newData, "colors");
                                }}
                            >
                                <Text style={styles.removeButtonText}>Smazat barvu</Text>
                            </Pressable>
                        </View>
                    </ColorPicker>
                </View>
            </View>
            <Separator />
            <ColorList
                enableScroll={true}
                width={320}
                marginBottom={0}
                selectedId={selectedId}
                setSelectedId={setSelectedId}
                onlyRenderFavourite={false}
                data={data}
            />
            <Separator />
        </View>
    );
}

export default BottomSheetColors;