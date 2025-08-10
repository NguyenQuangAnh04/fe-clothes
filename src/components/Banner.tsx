import { ChevronDown } from "lucide-react";

const Banner = () => {
  return (
    <div className="cursor-pointer">
      <div className=" relative">
        <img
          src="https://www.forever21.com/cdn/shop/files/M1_-_Desktop.jpg?v=1753827210&width=2000"
          alt=""
          className="w-full h-full object-cover "
        />

        <div className="absolute -bottom-6 left-0 right-0 flex justify-center items-center">
          <button
            onClick={() => {
              const element = document.getElementById("category");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className={` w-10 h-10 rounded-full bg-white flex items-center justify-center cursor-pointer group shadow`}
          >
            <ChevronDown className="w-5 h-5 group-hover:animate-bounce transition-transform duration-300" />
          </button>
        </div>
      </div>
      <div className="h-6"></div>
    </div>
  );
};

export default Banner;
