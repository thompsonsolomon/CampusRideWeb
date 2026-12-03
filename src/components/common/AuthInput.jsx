
import { useState } from "react";

export default function AuthInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  autoComplete,
  required = true,
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="w-full flex flex-col gap-2">
      <label
        htmlFor={name || label}
        className="text-sm font-semibold text-[#302433]"
      >
        {label}
      </label>

      <div className="relative group">
        <input
          id={name || label}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          className="w-full h-[56px] bg-[#FAF8FB] border border-[#E8DFE9] rounded-xl px-4 pr-14 text-[15px] text-[#302433] placeholder:text-gray-400 outline-none transition-all duration-200 hover:border-[#C8A9CA] focus:bg-white focus:border-[#7A3A7D] focus:ring-4 focus:ring-[#7A3A7D]/10 disabled:opacity-60 disabled:cursor-not-allowed"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7A3A7D] hover:text-[#4A0E4E] transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}
