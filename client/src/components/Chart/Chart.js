import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import classes from '../Chart/Chart.module.css';

export default function Chart ({ data }) {
   return (
    <div className={classes.chartContainer}>
    <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
                type="monotone"
                dataKey="studyTime"
                stroke="#8884d8"
                strokeWidth={2}
                activeDot={{ r: 8 }}
            />
        </LineChart>
    </ResponsiveContainer>

    </div>
   )
};