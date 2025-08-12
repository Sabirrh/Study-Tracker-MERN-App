import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../screens/Navbar";

const PublicLayout = () => {
  const { user } = useAuth(); 

  return (
    <>
      {user && <Navbar />}
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default PublicLayout;
