
import React from "react";

export default function ProfileSection({ title, children }) {
  return (
    <section className="w-full">
      <h2 className="text-[14px] font-extrabold text-[#241C26] mb-3 px-1">
        {title}
      </h2>

      <div className="bg-white rounded-[20px] border border-[#F0E8F3] shadow-[0_4px_18px_rgba(36,28,38,0.025)] px-4 sm:px-5 divide-y divide-[#F3EDF5]">
        {children}
      </div>
    </section>
  );
}
