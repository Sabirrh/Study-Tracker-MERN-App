import { useEffect, useRef, useState } from "react";
import classes from "./styles/TimerDisplay.module.css";

export default function TimerDisplay() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isActive]);

  const format = (s) =>
    `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(
      Math.floor((s % 3600) / 60)
    ).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className={classes.container}>
      <div className={classes.timeDisplay}>{format(seconds)}</div>
      <div className={classes.buttonGroup}>
        <button
          onClick={() => setIsActive(true)}
          className={`${classes.button} ${classes.start}`}
        >
          Start
        </button>
        <button
          onClick={() => setIsActive(false)}
          className={`${classes.button} ${classes.pause}`}
        >
          Pause
        </button>
        <button
          onClick={() => {
            setIsActive(false);
            setSeconds(0);
          }}
          className={`${classes.button} ${classes.reset}`}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
