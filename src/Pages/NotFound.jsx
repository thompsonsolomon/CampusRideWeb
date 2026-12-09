
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaHome,
  FaCompass,
  FaRoute,
} from "react-icons/fa";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-[100dvh] w-full overflow-hidden bg-[#FDFBFE] flex items-center justify-center px-5 py-12">

      {/* Background decoration */}
      <div className="absolute -top-32 -right-32 w-[380px] h-[380px] rounded-full border-[1px] border-[#F0E5F4]" />
      <div className="absolute -bottom-40 -left-32 w-[420px] h-[420px] rounded-full border-[1px] border-[#F0E5F4]" />

      <div className="absolute top-20 left-[12%] w-3 h-3 rounded-full bg-[#EAD9F2]" />
      <div className="absolute bottom-28 right-[15%] w-2 h-2 rounded-full bg-[#7A3A7D]/30" />

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[520px] text-center"
      >

        {/* Brand */}
        <div className="flex items-center justify-center gap-2 mb-12">
          <img
            src="/logo.png"
            alt="Campus Ride"
            className="w-9 h-9 object-contain"
          />
          <span className="text-[16px] font-extrabold tracking-tight text-[#241C26]">
            Campus <span className="text-[#4A0E4E]">Ride</span>
          </span>
        </div>

        {/* Illustration */}
        <div className="relative w-full max-w-[300px] h-[210px] mx-auto mb-8">

          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="relative w-[190px] h-[190px] rounded-full bg-[#F3E9FA] flex items-center justify-center">

              <div className="absolute inset-4 rounded-full border border-dashed border-[#C9A6D7]" />

              <div className="text-center">
                <h1 className="text-[76px] leading-none font-black tracking-[-5px] text-[#4A0E4E]">
                  404
                </h1>
                <div className="w-12 h-1 rounded-full bg-[#7A3A7D] mx-auto mt-3" />
              </div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-[-15px] rounded-full border border-transparent border-t-[#7A3A7D]/50"
              />

              <div className="absolute -right-3 top-7 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
                <FaCompass className="text-[#7A3A7D] text-lg" />
              </div>

              <div className="absolute -left-3 bottom-8 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
                <FaRoute className="text-[#7A3A7D] text-lg" />
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ x: [0, 7, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 bottom-2 text-[#7A3A7D] text-2xl"
          >
            <FaCompass />
          </motion.div>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <span className="inline-flex items-center gap-2 bg-[#F3E9FA] text-[#4A0E4E] rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7A3A7D]" />
            Still under construction
          </span>

          <h2 className="text-[27px] sm:text-[32px] font-extrabold tracking-tight leading-tight text-[#241C26]">
            Looks like this
            <br />
            page hasn't arrived yet.
          </h2>

          <p className="max-w-[370px] mx-auto text-[13px] sm:text-sm leading-7 text-[#817581]">
            We're still putting this part of Campus Ride together.
            Our team is working behind the scenes to make your
            experience even better. Check back soon!
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9">

          <button
            onClick={() => navigate("/")}
            className="w-full sm:w-auto min-w-[175px] flex items-center justify-center gap-2 rounded-full bg-[#4A0E4E] px-6 py-3.5 text-[12px] font-bold text-white shadow-[0_7px_20px_rgba(74,14,78,0.18)] hover:bg-[#5B185F] active:scale-[0.97] transition"
          >
            <FaHome />
            Back to Dashboard
          </button>

          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto min-w-[145px] flex items-center justify-center gap-2 rounded-full border border-[#EADDEE] bg-white px-6 py-3.5 text-[12px] font-bold text-[#4A0E4E] hover:bg-[#F8F4FA] active:scale-[0.97] transition"
          >
            <FaArrowLeft />
            Go Back
          </button>

        </div>

        {/* Footer */}
        <div className="mt-14">
          <div className="w-12 h-[2px] bg-[#EADDEE] mx-auto mb-4" />
          <p className="text-[10px] text-[#A69BA8] font-medium">
            CAMPUS RIDE · YOUR CAMPUS, YOUR JOURNEY.
          </p>
        </div>

      </motion.section>
    </main>
  );
}
