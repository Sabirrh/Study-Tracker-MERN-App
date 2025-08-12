import { useEffect, useState } from "react";
import Layout from "../components/screens/Layout";
import Header from "../components/Header";
import classes from "./styles/ProfilePage.module.css";
import { useAuth } from "../context/AuthContext";

const API_URL = process.env.REACT_APP_API_URL; // e.g. "http://localhost:4000/api"

export default function ProfilePage() {
  const { user } = useAuth();
  const token = user?.token;

  const [profile, setProfile] = useState(null);
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || !API_URL) {
      setError("Missing authentication or server config.");
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/users/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.message || `Error ${res.status}`);
        }

        const data = await res.json();
        setProfile(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleImageUpload = async () => {
    if (!image.trim()) {
      alert("Please enter a valid image URL.");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/users/profile/image`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ imageUrl: image }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Image update failed");
      }

      const data = await res.json();
      setProfile(data);
      setImage("");
      alert("✅ Profile picture updated!");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <Layout><p>Loading...</p></Layout>;
  if (error) return <Layout><p style={{ color: "red" }}>⚠️ {error}</p></Layout>;

  return (
    <Layout>
      <Header  title="Your Profile" />
      <div className={classes.container}>
        {profile?.imageUrl && (
          <img src={profile.imageUrl} alt="Profile" className={classes.profileImage} />
        )}

        <h2>{profile?.fullname?.firstname} {profile?.fullname?.lastname}</h2>
        <p><strong>Email:</strong> {profile?.email}</p>

        <div className={classes.progressSection}>
          <p><strong>Current Goal:</strong> {profile.goal || "Not set"}</p>
          <p><strong>Streak:</strong> {profile.streak || 0} days</p>
          <p><strong>Completed Hours:</strong> {profile.completedHours || 0}</p>
          <p><strong>Daily Target:</strong> {profile.dailyTarget || "Not set"}</p>
          <p><strong>Joined:</strong> {new Date(profile.createdAt).toLocaleDateString()}</p>
        </div>

        <input
          type="text"
          placeholder="New profile image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className={classes.input}
        />
        <button onClick={handleImageUpload} className={classes.button}>
          Update Image
        </button>

        {image && (
          <div className={classes.preview}>
            <p>Preview:</p>
            <img src={image} alt="Preview" className={classes.previewImage} />
          </div>
        )}
      </div>
    </Layout>
  );
}
