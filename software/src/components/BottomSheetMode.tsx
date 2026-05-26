import { modeData } from "@/src/data/modeData" 
import ModeItem from "./ModeItem"
import { FlashList } from "@shopify/flash-list"
import { useBottomSheetScrollableCreator } from "@gorhom/bottom-sheet"
import { styles } from "../styles/BottomSheetMode"
import { useEffect } from "react"
import { fetch } from "expo/fetch"
import { backend } from "../constants/BackendInfo"
import { saveToStorage } from "../utils/storage"

type BottomSheetModeProps = {
    mode: number | undefined,
    setMode: Function
}

async function postModeData(mode: number | undefined) {
    const res = await fetch(backend.postUrlMode, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(mode)
    })
    const result = await res.text();
    console.log(result)
}

function BottomSheetMode({mode, setMode}: BottomSheetModeProps) {
    const bottomSheetFlatListScrollable = useBottomSheetScrollableCreator();

    useEffect(() => {
        if (typeof mode === "number") {
            postModeData(mode);
            saveToStorage({mode}, "mode");
        }
    }, [mode])

    useEffect(() => {
       if (mode)
            postModeData(mode); 
    },[])

   return(
        <FlashList style={styles.modeList}
            data={modeData}
            renderScrollComponent={bottomSheetFlatListScrollable}
            renderItem={({ item }) => <ModeItem name={item.name} onPress={() => {
                setMode(item.code)
                console.log(item.name)
            }} 
            />}
        />
   )
}

export default BottomSheetMode