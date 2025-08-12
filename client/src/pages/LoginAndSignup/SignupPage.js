import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import classes from "../styles/Signup.module.css";
import { Link } from "react-router-dom";
const API_URL = process.env.REACT_APP_API_URL;

export default function SignupPage() {
  const [form, setForm] = useState({ firstname: "", lastname: "", email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.firstname || !form.email || !form.password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullname: {
            firstname: `${form.firstname}`,
            lastname: `${form.lastname}`
          },
          email: form.email,
          password: form.password
        })
      });

      const data = await res.json();
      // let data;
      // try {
      //   data = await res.json();
      // } catch (jsonError) {
      //   console.error("Invalid JSON returned:", jsonError);
      //   throw new Error("Invalid server response");
      // }

      if (res.ok) {
        // login(data.user);
        login(data.token, data.user);
        alert("Signup successful");
        navigate("/login");
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Error during signup:", error);
      alert("An error occurred. Please try again later.");
    }

    // Clear form after submission
    setForm({
      firstname: "",
      lastname: "",
      email: "",
      password: ""
    });

  };

  return (
    <div className={classes.container}>
      <form onSubmit={handleSubmit} className={classes.form}>
        {/* <img src="" /> */}
        <h2 className={classes.title}>Sign Up</h2>
        <input name="firstname" type="text" placeholder="First Name" value={form.firstname} onChange={handleChange} className={classes.input} />
        <input name="lastname" type="text" placeholder="Last Name" value={form.lastname} onChange={handleChange} className={classes.input} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} className={classes.input} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} className={classes.input} />
        <button type="submit" className={classes.buttonn}>Create Account</button>
        <p className={classes.text}>
          Already have an account? <Link to="/login" className={classes.link}>Login</Link>
        </p>
      </form>
    </div>
  );
}
