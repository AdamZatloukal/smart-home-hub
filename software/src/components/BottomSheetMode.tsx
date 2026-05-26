import { modeData } from "@/src/data/modeData" 
import ModeItem from "./ModeItem"
import { FlashList } from "@shopify/flash-list"
import { useBottomSheetScrollableCreator } from "@gorhom/bottom-sheet"
import { styles } from "../styles/BottomSheetMode"
import { useEffect } from "react"
import { fetch } from "expo/fetch"
import { backend } from "../constants/BackendInfo"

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
        postModeData(mode);
    }, [mode])

   return(
        <FlashList style={styles.modeList}
            data={modeData}
            renderScrollComponent={bottomSheetFlatListScrollable}
            renderItem={({ item }) => <ModeItem name={item.name} onPress={() => {
                setMode(item.code)
                
            }} 
            />}
        />
   )
}

export default BottomSheetMode