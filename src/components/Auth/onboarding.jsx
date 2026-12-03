
import { useState, useRef } from "react";
import { onboardingData } from "../../data";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Onboarding() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const minSwipeDistance = 50;
  const isLastSlide = current === onboardingData.length - 1;
  const activeItem = onboardingData[current];

  // Move forward by exactly one slide
  const handleNext = () => {
    if (current < onboardingData.length - 1) {
      setCurrent((prev) => Math.min(prev + 1, onboardingData.length - 1));
    } else {
      navigate("/auth/login");
    }
  };

  // Move backward by exactly one slide
  const handlePrevious = () => {
    setCurrent((prev) => Math.max(prev - 1, 0));
  };

  // Skip onboarding
  const handleSkip = () => {
    navigate("/auth/login");
  };

  // Touch controls
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrevious();
    }

    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  // Prevent rendering an invalid slide
  if (!onboardingData || onboardingData.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white flex flex-col relative">

      {/* Background Decorations */}
      <div className="absolute top-[-180px] right-[-150px] w-[350px] h-[350px] rounded-full bg-[#F6EDF7] blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-150px] left-[-150px] w-[300px] h-[300px] rounded-full bg-[#F6EDF7] blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-7 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
            <img
              src="/logo1.png"
              alt="Campus Ride"
              className="w-[85%] h-[85%] object-contain"
            />
          </div>

          <span className="font-bold text-[#4A0E4E] text-lg tracking-tight">
            Campus Ride
          </span>
        </div>

        {/* Skip */}
        <button
          type="button"
          onClick={handleSkip}
          className="text-sm font-semibold text-gray-400 hover:text-[#4A0E4E] transition-colors"
        >
          Skip
        </button>
      </header>

      {/* Main Content */}
      <main
        className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 py-8"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-16">

          {/* Illustration */}
          <div className="relative flex items-center justify-center">

            {/* Illustration Background */}
            <motion.div
              key={`background-${current}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="absolute w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#F8F0F9]"
            />

            <div className="absolute w-[240px] h-[240px] sm:w-[360px] sm:h-[360px] rounded-full border border-[#4A0E4E]/10" />

            {/* Onboarding Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.title}
                draggable={false}
                initial={{ opacity: 0, scale: 0.88, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -15 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative z-10 w-full max-w-[320px] sm:max-w-[460px] h-[300px] sm:h-[440px] object-contain select-none"
              />
            </AnimatePresence>
          </div>

          {/* Text Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl mx-auto lg:mx-0">

            {/* Label */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#F8F0F9] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#7A3A7D]">
              <span className="w-2 h-2 rounded-full bg-[#7A3A7D]" />
              Discover Campus Ride
            </div>

            {/* Heading */}
            <AnimatePresence mode="wait">
              <motion.h1
                key={`title-${current}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45 }}
                className="text-[32px] sm:text-4xl lg:text-[48px] font-extrabold leading-[1.15] tracking-tight text-[#251329] mb-5"
              >
                {activeItem.title}{" "}
                <span className="text-[#7A3A7D]">
                  {activeItem.add}
                </span>
              </motion.h1>
            </AnimatePresence>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`description-${current}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="max-w-md text-[15px] sm:text-base leading-8 text-gray-500"
              >
                {activeItem.description}
              </motion.p>
            </AnimatePresence>

            {/* Pagination Indicators */}
            <div className="flex items-center gap-2.5 mt-9 mb-9">
              {onboardingData.map((item, index) => (
                <div
                  key={item.id}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    current === index
                      ? "w-10 bg-[#4A0E4E]"
                      : "w-2.5 bg-[#E5D8E8]"
                  }`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="w-full flex items-center gap-3">

              {current > 0 && (
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous slide"
                  className="w-14 h-14 shrink-0 rounded-full border border-[#4A0E4E]/15 text-[#4A0E4E] flex items-center justify-center hover:bg-[#F8F0F9] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleNext}
                className="flex-1 h-14 rounded-full bg-[#4A0E4E] text-white font-bold text-base shadow-xl shadow-[#4A0E4E]/20 hover:bg-[#5D1B62] transition-colors flex items-center justify-center gap-3"
              >
                {isLastSlide ? "Get Started" : "Continue"}

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </motion.button>
            </div>

            {/* Slide Counter */}
            <p className="mt-5 text-xs font-medium tracking-wide text-gray-400">
              {String(current + 1).padStart(2, "0")}{" "}
              <span className="mx-1 text-[#B58BB9]">/</span>{" "}
              {String(onboardingData.length).padStart(2, "0")}
            </p>

          </div>
        </div>
      </main>
    </div>
  );
}
