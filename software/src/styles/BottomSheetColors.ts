import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    colorPickerContainer: {
        width: "100%",
        alignItems: "center"
    },
    colorPicker: {
        width: "80%"
    },
    rowContainer: {
        flexDirection: "row"
    },
    hueSlider: {
        borderRadius: 20,
        marginTop: 10,
        marginBottom: 10,
        marginRight: 20
    },
    panel: {
        flex: 4,
        borderRadius: 20,
        marginTop: 10, marginBottom: 10
    },
    actionRow: {
        width: "100%",
        flexDirection: "row",
        gap: 12,
        marginTop: 12,
        paddingHorizontal: 4
    },
    actionButton: {
        flex: 1,
        minHeight: 44,
        borderRadius: 16,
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