import React, { useState } from "react";
import { motion } from "motion/react";

export type RadioSize = "small" | "middle" | "large";
export type RadioStatus = "off" | "on" | "hover" | "onInactive" | "disable";

interface DSRadioProps {
  size?: RadioSize;
  status?: RadioStatus;
  label?: string;
  onClick?: () => void;
}

export function DSRadio({ size = "middle", status: initialStatus = "off", label, onClick }: DSRadioProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Resolve interactive hover status if we are not disabled
  let status = initialStatus;
  if (initialStatus === "off" && isHovered) {
    status = "hover";
  }

  // Map sizes
  const sizeMap = {
    small: { outer: 12, inner: 6, outerRadius: 4, innerRadius: 2 },
    middle: { outer: 18, inner: 12, outerRadius: 6, innerRadius: 4 },
    large: { outer: 24, inner: 16, outerRadius: 8, innerRadius: 6 },
  };

  const { outer, inner, outerRadius, innerRadius } = sizeMap[size];

  // Determine styles based on status
  // Supporting both light mode (hardcoded SVG colors) and dark mode (CSS variables)
  let outerBorderClass = "";
  let innerBgClass = "";
  let containerBgClass = "bg-transparent dark:bg-transparent";
  let opacityClass = "";
  let isInnerVisible = false;

  switch (status) {
    case "off":
      outerBorderClass = "border-[#BDBEC0] dark:border-[var(--ds-lineStrong)]";
      isInnerVisible = false;
      break;
    case "hover":
      outerBorderClass = "border-[#121213] dark:border-[var(--ds-primary)]";
      isInnerVisible = false;
      break;
    case "on":
      outerBorderClass = "border-[#121213] dark:border-[var(--ds-primary)]";
      innerBgClass = "bg-[#121213] dark:bg-[var(--ds-primary)] dark:[background-image:var(--ds-button)]";
      isInnerVisible = true;
      break;
    case "onInactive":
      outerBorderClass = "border-[#121213] dark:border-[var(--ds-primary)]";
      innerBgClass = "bg-[#121213] dark:bg-[var(--ds-primary)] dark:[background-image:var(--ds-button)]";
      opacityClass = "opacity-30";
      isInnerVisible = true;
      break;
    case "disable":
      containerBgClass = "bg-[#D7D7D8] dark:bg-[var(--ds-interactive-disabled)]";
      outerBorderClass = "border-[#EDEEF0] dark:border-[var(--ds-interactive-disabled)]";
      innerBgClass = "bg-[#EDEEF0] dark:bg-[var(--ds-t_disabled)]";
      isInnerVisible = true;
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
        className={`flex items-center justify-center box-border transition-colors duration-200 ${outerBorderClass} ${containerBgClass}`}
        style={{
          width: outer,
          height: outer,
          borderRadius: outerRadius,
          borderWidth: "1px",
          borderStyle: "solid",
        }}
      >
        <motion.div
          initial={false}
          animate={{ scale: isInnerVisible ? 1 : 0, opacity: isInnerVisible ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`${innerBgClass}`}
          style={{
            width: inner,
            height: inner,
            borderRadius: innerRadius,
          }}
        />
      </div>
      {label && (
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-label)",
            color: "var(--ds-t_primay)",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
