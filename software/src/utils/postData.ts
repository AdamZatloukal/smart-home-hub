import { backend } from "../constants/BackendInfo";
import { saveToStorage } from "./storage";
import { hexToRGB } from "./hexrgb";


async function postJson(path: string, payload: object) {
    try {
        const res = await fetch(path, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })

        if (!res.ok) {
            throw new Error(`Request failed with status ${res.status}`)
        }

        return res.text()
    }
    catch (error) {
        throw error
    }
}

export async function postDataBool(val: boolean) {
    try {
        const result = await postJson(backend.postUrlOnOff, { val })
        console.log(result)
        return true
    }
    catch (error) {
        if (error instanceof Error && error.message.includes("Host unreachable")) {
            console.log("Backend is offline", error)
            saveToStorage({ isEnabled: false }, "isEnabled")
        }

        return false
    }
}

export async function postDataBrightness(brightness: number) {
    try {
        const result = await postJson(backend.postUrlBrightness, { brightness })
        console.log(result)
        return true
    }
    catch (error) {
        console.error("postDataBrightness failed", error)
        return false
    }
}

export async function postDataSpeed(speed: number) {
    try {
        const result = await postJson(backend.postUrlSpeed, { speed })
        console.log(result)
        return true
    }
    catch (error) {
        console.error("postDataSpeed failed", error)
        return false
    }
}

export async function postModeData(mode: number | undefined) {
    try {
        const result = await postJson(backend.postUrlMode, { mode })
        console.log(result)
        return true
    }
    catch (error) {
        console.error("postModeData failed", error)
        return false
    }
}

export async function postDataColor(hex: string) {
    try {
        const result = await postJson(backend.postUrlColor, hexToRGB(hex))
        console.log(result)
        return true
    }
    catch (error) {
        console.error("postDataColor failed", error)
        return false
    }
}