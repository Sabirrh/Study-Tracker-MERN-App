import { useState, useEffect } from "react";
// import Layout from "../components/screens/Layout";
import Header from "../components/Header";
import classes from "./styles/GoalPage.module.css";
import Input from "../components/Input";
import Button from "../components/Button";
import useGoal from "../hooks/useGoal";
import Layout from "../components/screens/Layout";
import { useAuth } from "../context/AuthContext";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

export default function GoalsPage() {
  // const [goal, updateGoal] = useGoal("");
  const { user } = useAuth();
  const token = user?.token;
  console.log("Token:", token);
  const { goal, updateGoal } = useGoal(token);
  const [input, setInput] = useState("");
  if (!token) {
    return (
      <Layout>
        <Header title="Set Daily Goal" />
        <p style={{ padding: "1rem" }}>You must be logged in to set a goal.</p>
      </Layout>
    );
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("You must be logged in to set a goal.");
      return;
    }
    const num = Number(input);
    if (!num || num <= 0) return alert("Please enter a valid positive number");

    console.log("Submitting goal:", num);
    try {
      await updateGoal(num);
      alert("Goal updated successfully!");
    } catch (error) {
      console.error("Final catch:", error.response?.data ?? error.message);
      alert("An error occurred while updating the goal. Please try again later.");
    }
  };


  return (
    <Layout>
      <Header title="Set Daily Goal" />
      <form onSubmit={handleSubmit} className={classes.container}>
        <Input
          className={classes.input}
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your daily study goal in hours"
        />
        <Button type="submit">Set Goal</Button>
        {goal && (
          <p className={classes.currentGoal}>
            Current goal: <strong>{goal} hour(s)</strong> per day
          </p>
        )}
      </form>
    </Layout>
  )
}

