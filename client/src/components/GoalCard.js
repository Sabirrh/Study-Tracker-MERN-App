import classes from "./styles/GoalCard.module.css";

export default function GoalCard({ goal }) {
  return (
    <div className={classes.card}>
      Today's Goal: <span className={classes.bold}>{goal} hrs</span>
    </div>
  );
}
