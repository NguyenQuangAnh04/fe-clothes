import { useEffect, useState } from "react";

const HeroBanner = () => {
  const content = [
    "Unreal Summer Deals from $12",
    "Free Shipping on orders over $75!*",
    "Sign in to enjoy faster checkout",
    "Unreal Summer Deals from $12",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animateOut, setAnimateOut] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleChange = (newIndex: number) => {
    if (animateOut) return;
    setAnimateOut(true);

    setTimeout(() => {
      setCurrentIndex(newIndex);
      setAnimateOut(false);
    }, 500);
  };
  const handlePrev = () => {
    const newIndex = currentIndex === 0 ? content.length - 1 : currentIndex - 1;
    handleChange(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex === content.length - 1 ? 0 : currentIndex + 1;

    handleChange(newIndex);
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimateOut(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev === content.length - 1 ? 0 : prev + 1));
        setAnimateOut(false);
      }, 500);
    }, 3000); // 3s đổi slide

    return () => clearInterval(interval);
  }, [content.length]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 1);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-white  overflow-hidden relative">
      <div
        className={`flex items-center justify-between max-w-4xl mx-auto px-4 py-2 ${
          isScrolled
            ? "-translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <button className="transform rotate-180 " onClick={() => handlePrev()}>
          {" "}
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
        <div className="relative h-6 w-80 overflow-hidden text-center ">
          <p
            className={`transform duration-500 ${
              animateOut
                ? "-translate-y-full opacity-0"
                : "translate-y-0 opacity-100"
            }`}
            key={currentIndex}
          >
            {content[currentIndex].toUpperCase()}
          </p>
        </div>
        <button className="" onClick={() => handleNext()}>
          {" "}
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      {/* Banner image */}
    </div>
  );
};

export default HeroBanner;
