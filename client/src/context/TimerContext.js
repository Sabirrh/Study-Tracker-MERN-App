import { createContext, useContext, useState } from "react";

export const TimerContext = createContext();

export function TimerProvider({ children }) {
  const [totalSeconds, setTotalSeconds] = useState(0);

  return (
    <TimerContext.Provider value={{ totalSeconds, setTotalSeconds }}>
      {children}
    </TimerContext.Provider>
  );
}

export function useTimerContext() {
  return useContext(TimerContext);
}
