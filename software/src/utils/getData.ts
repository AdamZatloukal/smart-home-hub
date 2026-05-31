import { backend } from "../constants/BackendInfo";

export async function getHealth(): Promise<boolean> {
    const timeoutMs = 2000;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const res = await fetch(backend.getUrlHealth, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        },
        signal: controller.signal
        })
        if (!res.ok) {
            return false;
        }

        const text = await res.text();
        console.log("HEALTH:", text);
        return true;
    }
    catch (error) {
        console.log("Backend is offline", error)
        return false;
    }
    finally {
        clearTimeout(timeoutId);
    }
}

export async function getConfig() {
    const res = await fetch(backend.getUrlConfig, {
    method: "GET",
    headers: {
        "Content-Type": "application/json"
    }
    })
    const text = await res.text();
    console.log(text);
    return text;
}