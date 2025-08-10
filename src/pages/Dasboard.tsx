import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import TopBar from "../components/dashboard/TopBar";

const Dasboard = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex bg-[#f6f7fb]  overflow-y-hidden">
      <div className="flex h-screen max-w-sm">
        <Sidebar isMenuOpen={isMenuOpen} />
      </div>
      <div className="flex-1 h-screen overflow-hidden overflow-x-hidden flex flex-col">
        <TopBar setIsMenuOpen={setIsMenuOpen} isMenuOpen={isMenuOpen} />
        <Outlet />
      </div>
    </div>
  );
};

export default Dasboard;
