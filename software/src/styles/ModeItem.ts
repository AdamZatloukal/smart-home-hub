import { StyleSheet } from "react-native";
import { Fonts } from "../constants/Fonts";

export const styles = StyleSheet.create({
    container: {
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#d0d5dd"
    },
    text: {
        fontFamily: Fonts.normalText,
        fontSize: 16,
        color: "#111827"
    }
});