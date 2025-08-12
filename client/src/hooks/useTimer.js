import { useEffect, useRef, useState } from "react";

export default function useTime() {

    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const intervalRef = useRef(null);


    const formatTime = (s) => {
        const hrs = String(Math.floor(s / 3600)).padStart(2, "0");
        const mins = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
        const secs = String(s % 60).padStart(2, "0");
        return `${hrs}:${mins}:${secs}`;
    }


    useEffect(() => {
        if (isActive) {
            intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [isActive]);

    const start = () => setIsActive(true);
    const pause = () => setIsActive(false);
    const reset = () => {
        setIsActive(false);
        setSeconds(0);
    }

    return {
        seconds,
        isActive,
        start,
        pause,
        reset,
        formatted: formatTime(seconds),
    }



}