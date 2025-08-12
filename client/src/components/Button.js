// components/Button.jsx
import classes from "./styles/Button.module.css"
export default function Button({ className={}, children, ...props }) {
  return (
    <button className={`button ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
