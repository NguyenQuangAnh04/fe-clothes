import { Menu } from "lucide-react";
import type React from "react";

const TopBar = ({
  setIsMenuOpen,
  isMenuOpen,
}: {
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isMenuOpen: boolean;
}) => {
  return (
    <div className="bg-white shadow">
      <div className="flex gap-3 py-2 justify-between items-center">
        <div className="flex  gap-4 ">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="ml-3 cursor-pointer  transition-transform hover:scale-105 duration-300"
          >
            <Menu size={30} />
          </button>

          {/* <div className="relative w-[223px]">
            <input
              type="text"
              placeholder="Search..."
              name=""
              id=""
              className="px-2 py-1 rounded-xl focus:ring=0 focus:outline-none bg-[#f3f6fb] w-full"
            />
            <button className="absolute right-2 top-1">
              <Search size={20} />
            </button>
          </div> */}
        </div>
        <p className="mr-3">Xin chào Nguyễn Quang Anh</p>
      </div>
    </div>
  );
};

export default TopBar;
