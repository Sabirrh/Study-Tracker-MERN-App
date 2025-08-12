import classes from './styles/TimerPage.module.css';
import Layout from "../components/screens/Layout";
import Header from "../components/Header";
import useTimer from "../hooks/useTimer";

export default function TimerPage() {
  const { formatted, start, pause, reset } = useTimer();

  return (
    <Layout>
      <Header title="Study Timer" />
      <div className={classes.container}>
        <div className={classes.timerDisplay}>{formatted}</div>
        <div className={classes.buttonGroup}>
          <button onClick={start} className={`${classes.button} ${classes.start}`}>Start</button>
          <button onClick={pause} className={`${classes.button} ${classes.pause}`}>Pause</button>
          <button onClick={reset} className={`${classes.button} ${classes.reset}`}>Reset</button>
        </div>
      </div>
    </Layout>
  );
}
