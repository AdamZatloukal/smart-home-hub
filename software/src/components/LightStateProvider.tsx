import { createContext, ReactNode, useState } from "react";

type LightStateContextType = {
    isEnabled: boolean;
    setIsEnabled: Function;
}

const LightStateContext = createContext<LightStateContextType | undefined>(undefined)

function LightStateProvider({ children }: { children: ReactNode }) {
    const [isEnabled, setIsEnabled] = useState(false);

    return (
    <LightStateContext.Provider value={{ isEnabled, setIsEnabled }}>
      {children}
    </LightStateContext.Provider>
  );

}

export { LightStateContext };
export default LightStateProvider;