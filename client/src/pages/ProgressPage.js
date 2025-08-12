import Layout from "../components/screens/Layout";
import Header from "../components/Header";
import Chart from "../components/Chart/Chart";
import classes from "./styles/ProgressPage.module.css";

const mockMonthlyData = [
    {day:"Week 1", hours: 10},
    {day:"Week 2", hours: 15},
    {day:"Week 3", hours: 20},
    {day:"Week 4", hours: 25},
]

export default function ProgressPage() {
    return(
     <Layout>
        <Header title="Study Progress"/>
        <Chart data={mockMonthlyData} />
     </Layout>
    )
}