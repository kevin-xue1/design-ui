import React, { useState } from "react";
import { motion } from "motion/react";

export type CheckboxSize = "small" | "middle" | "large";
export type CheckboxStatus = "off" | "on" | "hover" | "onInactive" | "disable";

interface DSCheckboxProps {
  size?: CheckboxSize;
  status?: CheckboxStatus;
  label?: string;
  onClick?: () => void;
  indeterminate?: boolean;
  labelClassName?: string;
}

const checkPaths = {
  large: [
    "M16.8626 6.5L19 8.65896L10.2215 17.5L8.12073 15.3602L16.8626 6.5Z",
    "M5 12.1953L7.13738 10.0363L11.8936 14.8614L9.75622 17.0203L5 12.1953Z"
  ],
  middle: [
    "M12.473 5.07141L14 6.61352L7.73 12.9286L6.229 11.4002L12.473 5.07141Z",
    "M4 9.13946L5.527 7.59734L8.924 11.0438L7.397 12.5859L4 9.13946Z"
  ],
  small: [
    "M8.084 3.64288L9 4.56815L5.238 8.35717L4.337 7.44013L8.084 3.64288Z",
    "M3 6.08371L3.916 5.15844L5.954 7.22633L5.038 8.1516L3 6.08371Z"
  ]
};

const indeterminatePaths = {
  large: "M17 11C17.5523 11 18 11.4477 18 12C18 12.5523 17.5523 13 17 13H7C6.44772 13 6 12.5523 6 12C6 11.4477 6.44772 11 7 11H17Z",
  middle: "M13.286 8.14288C13.759 8.14288 14.143 8.52664 14.143 9.00003C14.143 9.47341 13.759 9.85717 13.286 9.85717H4.714C4.241 9.85717 3.857 9.47341 3.857 9.00003C3.857 8.52664 4.241 8.14288 4.714 8.14288H13.286Z",
  small: "M8.857 5.42859C9.173 5.42859 9.428 5.68443 9.428 6.00002C9.428 6.31561 9.173 6.57145 8.857 6.57145H3.143C2.827 6.57145 2.571 6.31561 2.571 6.00002C2.571 5.68443 2.827 5.42859 3.143 5.42859H8.857Z"
};

export function DSCheckbox({ size = "middle", status: initialStatus = "off", label, onClick, indeterminate, labelClassName }: DSCheckboxProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  // Resolve interactive hover status if we are not disabled
  let status = initialStatus;
  if (initialStatus === "off" && isHovered) {
    status = "hover";
  }

  // Map sizes according to SVG exact values
  const sizeMap = {
    small: { box: 12, radius: 4 },
    middle: { box: 18, radius: 6 },
    large: { box: 24, radius: 8 },
  };

  const { box, radius } = sizeMap[size];

  // Colors and opacities based on state
  let opacityClass = "";
  let isChecked = false;

  let showBg = false;
  let showBorder = false;
  let showHoverBorder = false;
  let disabledBg = false;
  
  let iconColorClass = "text-white dark:text-[#121213]";

  switch (status) {
    case "off":
      if (indeterminate) {
        showBg = true;
        isChecked = true;
      } else {
        showBorder = true;
        isChecked = false;
      }
      break;
    case "hover":
      if (indeterminate) {
        showBg = true;
        isChecked = true;
      } else {
        showHoverBorder = true;
        isChecked = false;
      }
      break;
    case "on":
      showBg = true;
      isChecked = true;
      break;
    case "onInactive":
      showBg = true;
      opacityClass = "opacity-30";
      isChecked = true;
      break;
    case "disable":
      if (initialStatus === "disable") {
        isChecked = true;
        disabledBg = true;
        iconColorClass = "text-[#EDEEF0] dark:text-[var(--ds-t_disabled)]";
      }
      break;
  }
  
  return (
    <div
      className={`inline-flex items-center gap-[10px] ${status === "disable" ? "cursor-not-allowed" : "cursor-pointer"} ${opacityClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        if (status !== "disable" && status !== "onInactive" && onClick) {
          onClick();
        }
      }}
      style={{ userSelect: "none" }}
    >
      <div
        className="relative flex items-center justify-center box-border transition-all duration-200"
        style={{
          width: box,
          height: box,
          borderRadius: radius,
        }}
      >
        {/* Base Border (Off) */}
        <div 
          className={`absolute inset-0 rounded-[inherit] transition-opacity duration-200 border-[#BDBEC0] bg-transparent dark:border-[var(--ds-lineStrong)] dark:bg-[var(--ds-interactive-bg)] ${showBorder ? "opacity-100" : "opacity-0"}`} 
          style={{ borderWidth: "1px" }} 
        />

        {/* Hover Gradient Border (Hover) - Dark Mode */}
        <div 
          className={`absolute inset-0 rounded-[inherit] transition-opacity duration-200 hidden dark:block ${showHoverBorder ? "opacity-100" : "opacity-0"}`}
          style={{ 
            background: "linear-gradient(278.03deg, #FFEDCE 0.01%, #F0CBA4 84.78%)",
            padding: "1px"
          }}
        >
          <div 
            className="w-full h-full bg-[var(--ds-interactive-bg)]" 
            style={{ borderRadius: Math.max(0, radius - 1) }} 
          />
        </div>
        {/* Hover Solid Border (Hover) - Light Mode */}
        <div 
          className={`absolute inset-0 rounded-[inherit] transition-opacity duration-200 block dark:hidden border-[#121213] bg-transparent ${showHoverBorder ? "opacity-100" : "opacity-0"}`} 
          style={{ borderWidth: "1px" }} 
        />

        {/* Checked Background (On / OnInactive) */}
        <div 
          className={`absolute inset-0 rounded-[inherit] transition-opacity duration-200 bg-[#121213] dark:bg-[linear-gradient(278.03deg,#FFEDCE_0.01%,#F0CBA4_84.78%)] ${showBg ? "opacity-100" : "opacity-0"}`}
        />

        {/* Disabled Background (Disable) */}
        <div 
          className={`absolute inset-0 rounded-[inherit] transition-opacity duration-200 bg-[#D7D7D8] border-[#EDEEF0] border dark:bg-[var(--ds-interactive-disabled)] dark:border-transparent ${disabledBg ? "opacity-100" : "opacity-0"}`}
        />

        {/* Checkmark or Indeterminate Icon */}
        <motion.div
          className={`relative z-10 flex items-center justify-center pointer-events-none ${iconColorClass}`}
          initial={false}
          animate={{ scale: isChecked || indeterminate ? 1 : 0, opacity: isChecked || indeterminate ? 1 : 0 }}
          transition={{ duration: 0.2, type: "spring", stiffness: 500, damping: 30 }}
        >
          <svg width={box} height={box} viewBox={`0 0 ${box} ${box}`} fill="none" xmlns="http://www.w3.org/2000/svg">
            {indeterminate ? (
              <path d={indeterminatePaths[size]} fill="currentColor" />
            ) : (
              checkPaths[size].map((d, i) => (
                <path key={i} d={d} fill="currentColor" />
              ))
            )}
          </svg>
        </motion.div>
      </div>

      {label && (
        <span
          className={labelClassName}
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-label)",
            color: labelClassName ? undefined : "var(--ds-t_primay)",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}