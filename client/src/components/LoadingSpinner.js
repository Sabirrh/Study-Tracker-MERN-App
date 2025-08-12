import classes from "./LoadingSpinner.module.css";
export default function LoadingSpinner() {
  return (
    <div className={classes.loadingspinner}>
      <div className={classes.spinner}></div>
      <p>Loading...</p>
    </div>
  );
}