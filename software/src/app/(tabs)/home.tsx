import Dashboard from "@/src/components/Dashboard";
import RoomAddButton from "@/src/components/RoomAddButton";
import RoomButton from "@/src/components/RoomButton";
import { View } from "react-native";
import ApplianceCard from "../../components/ApplianceCard";
import { styles } from "../../styles/home";

function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 10) {
        return "Dobré ráno,";
    }

    if (hour < 12) {
        return "Dobré dopoledne";
    }

    if (hour < 18) {
        return "Dobré odpoledne";
    }

    return "Dobrý večer";
}

function Home() {
    const greeting = getGreeting();

    return (
        <View style={styles.screen}>
            <Dashboard welcomeTitle="Ahoj," catchphrase={greeting}/>
            <View style={styles.roomsContainer}>
                <RoomButton roomName="Kuchyně" />
                <RoomAddButton />
            </View>
            <View style={styles.appliances}>
                <ApplianceCard name="Světlo" href="/light" />
            </View>
        </View>
    )
}

export default Home;