import { useState } from 'react';
import classes from './styles/ReminderSetter.module.css';
export default function ReminderSetter({onSetReminder}) {

     const now = new Date();
  const formattedTime = now.toISOString().substring(11, 16); // "HH:mm"
  const [reminderTime, setReminderTime] = useState(formattedTime);

    const timeChangeHandler = (event) => {
        setReminderTime(event.target.value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        onSetReminder(reminderTime);
    }

    return (
        <form onSubmit={handleSubmit} className={classes.form}>
            <input className={classes.input}
              type='time'
              value={reminderTime}
              onChange={timeChangeHandler}
            />
            <button className={classes.button} type='submit'>Set Reminder</button>
        </form>
    )
} 