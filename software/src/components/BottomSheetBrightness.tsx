import Slider from '@react-native-community/slider';
import { useContext, useEffect, useState } from 'react';
import { Text, View } from "react-native";
import { Fonts } from '../constants/Fonts';
import Separator from './Separator';
import { saveToStorage } from '../utils/storage';
import { LightStateContext } from './LightStateProvider';
import { postDataBrightness, postDataSpeed } from '../utils/postData';
import { loadBrightness, loadSpeed } from '../utils/loadStorage';

function BottomSheetBrightness() {
    const [brightness, setBrightness] = useState<number>(255)
    const [speed, setSpeed] = useState<number>(0)
    const lightState = useContext(LightStateContext)

    if (!lightState) {
        throw new Error("LightStateContext must be used inside LightStateProvider");
    }

    const { backendOnline } = lightState


    useEffect(() => {
        async function init() {
            const loadedSpeed = await loadSpeed()
            const loadedBrightness = await loadBrightness()

            setSpeed(loadedSpeed)
            postDataSpeed(loadedSpeed)

            setBrightness(loadedBrightness)
            postDataBrightness(loadedBrightness)
        }

        init()
    },[])

    return (
        <View style={{flex:1, alignItems:"flex-start", justifyContent:"center"}}>
            <Text style={{fontFamily: Fonts.mediumText, fontSize: 20}}>Jas</Text>
            <Text style={{fontFamily: Fonts.semiboldText, fontSize: 30}}>{brightness}</Text>
            <View style={{ opacity: backendOnline ? 1 : 0.4, width: "100%" }}>
                <Slider
                    style={{width: "70%", height: 60, alignSelf:"center", transform:[{scale: 1.5}], margin: 20}}
                    minimumValue={0}
                    maximumValue={255}
                    onValueChange={(brightness) => {
                            setBrightness(brightness)
                            postDataBrightness(brightness)
                            saveToStorage({brightness}, "brightness")
                        }}
                        value={brightness}
                        step={1}
                        disabled={!backendOnline}
                />
            </View>
            <Separator />
            <Text style={{fontFamily: Fonts.mediumText, fontSize: 20}}>Rychlost</Text>
            <Text style={{fontFamily: Fonts.semiboldText, fontSize: 30}}>{speed}</Text>
            <View style={{ opacity: backendOnline ? 1 : 0.4, width: "100%" }}>
                <Slider
                    style={{width: "70%", height: 60, alignSelf:"center", transform:[{scale: 1.5}], margin: 20}}
                    minimumValue={2}
                    maximumValue={65536}
                    onValueChange={(speed) => {
                        setSpeed(Math.floor(speed))
                        postDataSpeed(speed);
                        saveToStorage({speed}, "speed")
                    }}
                    value={speed}
                    step={1}
                    disabled={!backendOnline}
                />
            </View>
        </View>
    )
}

export default BottomSheetBrightness