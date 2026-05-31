const IP = "unasdoma.local";

export const backend = {
    backEndIP: IP,
    postUrlColor: `http://${IP}/set/color`,
    postUrlBrightness: `http://${IP}/set/brightness`,
    postUrlSpeed: `http://${IP}/set/speed`,
    postUrlMode: `http://${IP}/set/mode`,
    postUrlOnOff:   `http://${IP}/turnonoff`,
    getUrlHealth: `http://${IP}/get?health`,
    getUrlConfig: `http://${IP}/get?config`
} 