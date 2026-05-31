import { Colors } from "../constants/Colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    colorPickerContainer: {
        width: "100%",
        alignItems: "center"
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#111",
        alignSelf: "flex-start",
        marginBottom: 4
    },
    subtitle: {
        fontSize: 13,
        color: "#4a4a4a",
        alignSelf: "flex-start",
        marginBottom: 12
    },
    pickerCard: {
        width: "100%",
        borderRadius: 28,
        padding: 14,
        backgroundColor: "transparent"
    },
    colorPicker: {
        width: "100%"
    },
    preview: {
        marginTop: 4,
        marginBottom: 12,
        borderRadius: 18,
        height: 56
    },
    rowContainer: {
        flexDirection: "row",
        alignItems: "stretch",
        gap: 12
    },
    hueSlider: {
        borderRadius: 18,
        width: 34,
        marginVertical: 4
    },
    panel: {
        flex: 1,
        minHeight: 220,
        borderRadius: 18,
        marginVertical: 4,
        overflow: "hidden"
    },
    actionRow: {
        width: "100%",
        flexDirection: "row",
        gap: 12,
        marginTop: 14
    },
    actionButton: {
        flex: 1,
        minHeight: 48,
        borderRadius: 18,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 16,
        borderWidth: 0
    },
    addButton: {
        backgroundColor: "#deb006",
    },
    removeButton: {
        backgroundColor: "#f49629",
    },
    actionButtonPressed: {
        opacity: 0.8,
        transform: [{ scale: 0.99 }]
    },
    addButtonText: {
        color: "#ffffff",
        fontSize: 14,
        fontWeight: "600"
    },
    removeButtonText: {
        color: "#ffffff",
        fontSize: 14,
        fontWeight: "600"
    }

});