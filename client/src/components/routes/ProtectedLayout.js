import { useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";

export default function ProtectedLayout() {
  // const sessionActive = useRef(false); // Will reset on tab close/reopen

  // useEffect(() => {
  //   let inactivityTimeout;

  //   const logout = () => {
  //     console.log("Logging out...");
  //     localStorage.removeItem("token");
  //     localStorage.removeItem("lastActiveTime");
  //     navigator.sendBeacon(`${API_URL}/logout`);
  //     window.location.href = "/login";
  //   };

  //   const resetInactivityTimer = () => {
  //     clearTimeout(inactivityTimeout);
  //     const now = Date.now();
  //     localStorage.setItem("lastActiveTime", now.toString());
  //     inactivityTimeout = setTimeout(logout, 20 * 60 * 1000); // 20 minutes
  //     console.log("Activity detected. Timer reset:", new Date(now).toLocaleTimeString());
  //   };

  //   // On load: detect if this is a new session (tab reopened)
  //   const lastActiveStr = localStorage.getItem("lastActiveTime");
  //   const lastActiveTime = lastActiveStr ? parseInt(lastActiveStr, 10) : null;

  //   const now = Date.now();
  //   const elapsed = lastActiveTime ? now - lastActiveTime : Infinity;

  //   // ⚠️ If session is NOT active and last activity was over 20 mins ago → logout immediately
  //   if (!sessionActive.current && elapsed > 20 * 60 * 1000) {
  //     console.log("Returning after 20 mins. Logging out.");
  //     logout();
  //     return;
  //   }

  //   // ⚠️ If session is NOT active but it's within 20 mins → allow
  //   if (!sessionActive.current) {
  //     console.log("Returning within 20 mins. Session allowed.");
  //   }

  //   sessionActive.current = true;

  //   const activityEvents = [
  //     "mousemove",
  //     "mousedown",
  //     "keydown",
  //     "scroll",
  //     "touchstart",
  //   ];

  //   activityEvents.forEach((event) =>
  //     window.addEventListener(event, resetInactivityTimer)
  //   );

  //   resetInactivityTimer(); // Start initial timer

  //   return () => {
  //     clearTimeout(inactivityTimeout);
  //     activityEvents.forEach((event) =>
  //       window.removeEventListener(event, resetInactivityTimer)
  //     );
  //   };
  // }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* <Navbar /> */}
      <div className="flex-1 p-4">
        <Outlet />
      </div>
    </div>
  );
}

