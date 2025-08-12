// jshint esversion:6
import classes from "./styles/Input.module.css";

export default function Input({ className = "", ...props }) {
  return <input className={`${classes.input} ${className}`} {...props} />;
}
