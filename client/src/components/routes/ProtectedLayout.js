import { useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";

export default function ProtectedLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* <Navbar /> */}
      <div className="flex-1 p-4">
        <Outlet />
      </div>
    </div>
  );
}

