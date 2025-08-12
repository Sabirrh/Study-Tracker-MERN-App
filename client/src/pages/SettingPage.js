import { useState , useEffect} from 'react';
import Layout from '../components/screens/Layout';
import Header from '../components/Header';
import ReminderSetter from '../components/ReminderSetter';
import classes from "./styles/SettingPage.module.css";




export default function SettingPage() {
    const [reminderTime, setReminderTime] = useState('');

    useEffect(() => {
        const savedReminder = localStorage.getItem("studyReminder");
        if(savedReminder){
            setReminderTime(savedReminder);
        }
    },[])

    const handleSetReminder = (time) => {
        setReminderTime(time);
        localStorage.setItem('studyReminder', time);
        // Here you would typically send the reminder time to your backend
        alert(`Reminder set for: ${time}`);

    }

    return(
        <Layout>
            <Header title="Settings" />
            <div className={classes.container}>
                <h2 className={classes.heading}>Set a Reminder</h2>
                <ReminderSetter onSetReminder={handleSetReminder} />
                {reminderTime && (
                    <p className={classes.reminderMessage}>
                        Reminder is set for: {reminderTime}
                    </p>
                )}
            </div>
        </Layout>
    )
};