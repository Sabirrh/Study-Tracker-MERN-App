import classes from "./styles/Header.module.css";

export default function Header({ title }) {
    return (
        <header>
            <h1 className={classes.title}>{title}</h1>
        </header>
    )
}