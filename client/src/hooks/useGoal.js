import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL

export default function useGoal(token) {
  const [goal, setGoal] = useState(null);

  useEffect(() => {
  if (!token) {
    console.warn("Token missing: cannot fetch or update goal");
    return;
  }
  (async () => {
    try {
      const res = await axios.get(`${API_URL}/goals`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGoal(res.data.hour); // if goal found
    } catch (error) {
      if (error.response?.status === 404) {
        // No goal found — not an error, just no data yet
        console.warn("No goal set for this user yet.");
        setGoal(null);
      } else {
        setGoal(null);
        console.error("Error fetching goal", error.response?.data || error.message);
      }
    }
  })();
}, [token]);


  const updateGoal = async (newGoal) => {
    if (!token) throw new Error("No token provided");
try{
      const res = await axios.put(`${API_URL}/goals`, { hour: newGoal }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setGoal(res.data.hour);
}catch(err){
        console.error("Error updating goal", err.response?.data || err.message);
        alert("An error occurred while updating the goal. Please try again later.");
    }
     
  };

  return { goal, updateGoal };
  // return(
  // <div>
  //   {goal === null ? (
  //     <>
  //       <p>You haven’t set a goal yet.</p>
  //       <button onClick={() => updateGoal(1)}>Set 1-hour goal</button>
  //     </>
  //   ) : (
  //     <h1>Your Goal: {goal} hour(s)</h1>
  //   )}
  // </div>
// )


}
