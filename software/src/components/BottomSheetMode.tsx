import { modeData } from "@/src/data/modeData" 
import ModeItem from "./ModeItem"
import { FlashList } from "@shopify/flash-list"
import { useBottomSheetScrollableCreator } from "@gorhom/bottom-sheet"
import { styles } from "../styles/BottomSheetMode"
import { useEffect } from "react"
import { postModeData } from "../utils/postData"
import { saveToStorage } from "../utils/storage"

type BottomSheetModeProps = {
    mode: number | undefined,
    setMode: Function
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