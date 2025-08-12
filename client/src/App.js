import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginAndSignup/LoginPage";
import SignupPage from "./pages/LoginAndSignup/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import TimerPage from "./pages/TimerPage";
import GoalsPage from "./pages/GoalsPage";
import ProgressPage from "./pages/ProgressPage";
import SettingsPage from "./pages/SettingPage";
// import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider } from "./context/AuthContext";
import ProtectedLayout from "./components/routes/ProtectedLayout"; // New
import Navbar from "./components/screens/Navbar"; // New
import ProfilePage from "./pages/ProfilePage"
function App() {
  return (
    <AuthProvider>
      <Router>
      {/* <Navbar /> */}
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Protected Routes */}
          {/* <Route element={<PrivateRoute />}> */}
            <Route element={<ProtectedLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/timer" element={<TimerPage />} />
              <Route path="/goals" element={<GoalsPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/profile" element={<ProfilePage />}/>
            </Route>
          {/* </Route> */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;