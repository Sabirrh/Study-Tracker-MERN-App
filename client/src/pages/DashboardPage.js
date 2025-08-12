import classes from './styles/DashboardPage.module.css';
import Layout from "../components/screens/Layout";
import GoalCard from "../components/GoalCard";
import Chart from "../components/Chart/Chart";
import Header from "../components/Header";
import useGoal from "../hooks/useGoal";

const mockData = [
  { day: "Mon", hours: 2 },
  { day: "Tue", hours: 3 },
  { day: "Wed", hours: 4 },
  { day: "Thu", hours: 1 },
  { day: "Fri", hours: 3 },
];

export default function DashboardPage() {
  const { goal } = useGoal();
  return (
    <Layout>
      <Header title="Dashboard" />
      <div className={classes.goalCard}>
        <GoalCard goal={goal || 2} />
      </div>
      <div className={classes.progressSection}>
        <h3 className={classes.progressTitle}>Weekly Progress</h3>
        <div className={classes.chartWrapper}>
          <Chart data={mockData} />
        </div>
      </div>
    </Layout>
  );
}
