
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Ride Smart.",
    highlight: "Travel Happy.",
    description: "Your safe, reliable and affordable campus ride partner.",
    button: "Book a Ride",
    image: "/promoslides/banner-1.png",
    link: "/book-ride",
  },
  {
    id: 2,
    title: "Good Rides.",
    highlight: "Shared Costs.",
    description: "Share your journey with fellow students and save more.",
    button: "Join a Ride",
    image: "/promoslides/banner-2.png",
    link: "/join-ride",
  },
  {
    id: 3,
    title: "Your Journey.",
    highlight: "Your Time.",
    description: "Plan ahead and schedule your next campus trip with ease.",
    button: "Schedule Now",
    image: "/promoslides/banner-3.png",
    link: "/schedule-ride",
  },
  {
    id: 4,
    title: "Move Around.",
    highlight: "With Confidence.",
    description: "Enjoy a smarter and more convenient campus experience.",
    button: "Explore Campus",
    image: "/promoslides/banner-4.png",
    link: "/map",
  },
];

export default function PromoBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const activeSlide = slides[activeIndex];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
<section className="relative w-full px-5 mt-6 flex justify-center flex-col">
      <div className="relative w-full overflow-hidden rounded-[22px] bg-[#4A0E4E] min-h-[175px] shadow-sm">

        {/* Banner artwork */}
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.id}
            src={activeSlide.image}
            alt=""
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Text and button */}
        <div className="relative z-10 w-[65%] min-h-[175px] flex flex-col items-start justify-center p-4 sm:p-6">

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-white text-[17px] sm:text-[21px] font-extrabold leading-tight tracking-tight">
                {activeSlide.title}
              </p>

              <h2 className="text-[#F5D000] text-[19px] sm:text-[23px] font-extrabold leading-tight tracking-tight">
                {activeSlide.highlight}
              </h2>

              <p className="text-white/85 text-[10px] sm:text-xs leading-relaxed mt-2 max-w-[210px]">
                {activeSlide.description}
              </p>

              <button
                type="button"
                onClick={() => navigate(activeSlide.link)}
                className="mt-3 bg-[#F5D000] text-[#4A0E4E] px-3.5 py-2 rounded-full text-[10px] sm:text-xs font-bold flex items-center gap-1.5 hover:bg-white transition-colors"
              >
                {activeSlide.button}
                <ArrowUpRight size={14} />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Previous and next controls */}
        {/* <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous promotion"
          className="absolute right-3 top-3 z-20 w-7 h-7 rounded-full bg-black/20 text-white flex items-center justify-center hover:bg-black/40 transition"
        >
          <ChevronLeft size={16} />
        </button> */}

        {/* <button
          type="button"
          onClick={nextSlide}
          aria-label="Next promotion"
          className="absolute right-3 bottom-3 z-20 w-7 h-7 rounded-full bg-black/20 text-white flex items-center justify-center hover:bg-black/40 transition"
        >
          <ChevronRight size={16} />
        </button> */}


      </div>
      {/* Slide indicators */}
      <div className="flex items-center gap-1.5  justify-center p-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to promotion ${index + 1}`}
            onClick={() => setActiveIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === index
                ? "w-5 bg-[#4A0E4E]"
                : "w-1.5 bg-gray-300"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
