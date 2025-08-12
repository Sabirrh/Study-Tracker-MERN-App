// // jshint esversion:6

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import classes from "../styles/LoginPage.module.css";
// import { Link } from "react-router-dom";
// const API_URL = process.env.REACT_APP_API_URL;

// export default function LoginPage() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [user, setUser] = useState();
//     const navigate = useNavigate();
//     const { login } = useAuth();

//     const emailHandler = (e) => {
//         setEmail(e.target.value);
//     }

//     const passwordHandler = (e) => {
//         setPassword(e.target.value);
//     }

//     // const submitHandler = async (e) => {
//     //     e.preventDefault();
//     //     if (!email || !password) {
//     //         alert("Please fill in all fields");
//     //         return;
//     //     }
//     //     try {
//     //         const res = await fetch(`${API_URL}/users/login`, {
//     //             method: "POST",
//     //             headers: {
//     //                 "Content-Type": "application/json"
//     //             },
//     //             body: JSON.stringify({ email, password })
//     //         });
//     //         const data = await res.json();
//     //           console.log("Raw response:", data);
//     //         console.log("Response Data:", data);
//     //         setUser({
//     //             _id: data.user._id,
//     //             fullname: data.user?.fullname || "User",
//     //             email: data.user.email,
//     //             token: data.token, // <== make sure this is set!
//     //         });

//     //         if (res.ok) {
//     //             login(data.user, data.token);
//     //             navigate("/dashboard");
//     //         } else {
//     //             alert(data.message || "Login failed");
//     //             console.log("Response Status:", res.status);
//     //             // console.log("API Login Response:", data);
//     //         }
//     //     } catch (err) {
//     //         console.error(err);
//     //         alert("An error occurred. Please try again later.");
//         // } 

//     // }.

//     const submitHandler = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//         alert("Please fill in all fields");
//         return;
//     }

//     try {
//         const res = await fetch(`${API_URL}/users/login`, {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({ email, password })
//         });

//         const text = await res.text();  // get raw response text
//         console.log("Raw response text:", text);

//         let data;
//         try {
//             data = JSON.parse(text);
//         } catch (jsonErr) {
//             console.error("Failed to parse JSON:", jsonErr);
//             alert("Server returned invalid data.");
//             return;
//         }

//         if (!res.ok) {
//             alert(data.message || "Login failed");
//             console.error("Server error:", data);
//             return;
//         }

//         // Success path
//         login(data.user, data.token);
//         navigate("/dashboard");

//     } catch (err) {
//         console.error("Network or unexpected error:", err);
//         alert("An error occurred. Please try again later.");
//     }
// };


//     return (
//         <div className={classes.container}>
//             <form onSubmit={submitHandler} className={classes.form}>
//                 <h2 className={classes.title}>Login</h2>

//                 <input
//                     type="email"
//                     placeholder="Enter Valid Email"
//                     value={email}
//                     onChange={emailHandler}
//                     className={classes.fullWidth}
//                 />
//                 <input
//                     type="password"
//                     placeholder="Enter Valid Password"
//                     value={password}
//                     onChange={passwordHandler}
//                     className={classes.fullWidth}
//                 />
//                 <button type="submit" className={classes.buttonn}>
//                     Login
//                 </button>
//                 <p>
//                     Don't have an account? <Link to="/signup">Sign up</Link>
//                 </p>
//             </form>
//         </div>
//     )
// }.

// pages/LoginPage.js

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import classes from "../styles/LoginPage.module.css";
import { Link } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const emailHandler = (e) => setEmail(e.target.value);
  const passwordHandler = (e) => setPassword(e.target.value);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
       const data =await res.json();
      if (res.ok) {
        login(data.token, data.user); // Use login with token and user
        navigate("/dashboard");
      } else {
        alert(data.message || "Login failed");
      }

    } catch (err) {
      console.error("Network or unexpected error:", err);
      alert("An error occurred. Please try again later.");
    }
  };

  return (
    <div className={classes.container}>
      <form onSubmit={submitHandler} className={classes.form}>
        <h2 className={classes.title}>Login</h2>

        <input
          type="email"
          placeholder="Enter Valid Email"
          value={email}
          onChange={emailHandler}
          className={classes.fullWidth}
        />
        <input
          type="password"
          placeholder="Enter Valid Password"
          value={password}
          onChange={passwordHandler}
          className={classes.fullWidth}
        />
        <button type="submit" className={classes.buttonn}>
          Login
        </button>
        <p>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}
