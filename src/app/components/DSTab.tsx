import React, { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { motion as Motion } from "motion/react";

export type TabSize = "14px" | "12px";
export type TabState = "default" | "hover" | "selected" | "disabled";

export interface DSTabProps {
  label: string;
  size?: TabSize;
  state?: TabState;
  hasDot?: boolean;
  hasDropdown?: boolean;
  hasMove?: boolean;
  badgeCount?: number;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
  rounded?: "none" | "left" | "right" | "all";
  layoutId?: string;
}

export function DSTab({
  label,
  size = "14px",
  state = "default",
  hasDot = false,
  hasDropdown = false,
  hasMove = false,
  badgeCount,
  className = "",
  onClick,
  interactive = true,
  rounded = "none",
  layoutId,
}: DSTabProps) {
  const [isHovered, setIsHovered] = useState(false);
  const currentState = interactive && state !== "disabled" && state !== "selected" && isHovered ? "hover" : state;

  const is14 = size === "14px";
  
  const hPadding = is14 ? "px-[16px]" : "px-[12px]";

  const roundedClasses = {
    none: "rounded-none",
    left: "rounded-l-[12px]",
    right: "rounded-r-[12px]",
    all: "rounded-[12px]",
  };

  const containerClasses = [
    "relative flex flex-row justify-center items-center gap-[4px] cursor-pointer transition-colors duration-200 select-none",
    is14 ? "h-[42px]" : "h-[32px]",
    hPadding,
    roundedClasses[rounded],
    currentState === "selected" ? "z-10" : "z-0",
    className
  ].join(" ");

  const textColors = {
    selected: "var(--ds-highlight)",
    default: "var(--ds-t_third)",
    hover: "var(--ds-t_primay)",
    disabled: "var(--ds-t_disabled)",
  };

  const textStyle = {
    color: textColors[currentState],
    fontWeight: currentState === "selected" ? "var(--font-weight-medium)" : "var(--font-weight-normal)",
    fontSize: size,
    lineHeight: is14 ? "21px" : "18px",
    fontFamily: "var(--font-family)",
  };

  return (
    <div
      className={containerClasses}
      style={{ opacity: currentState === "disabled" ? 0.7 : 1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={currentState !== "disabled" ? onClick : undefined}
    >
      {currentState === "selected" && (
        <div
          className="absolute inset-0 z-0 rounded-[inherit]"
          style={{
            background: "var(--ds-tab-selected-bg)",
            boxShadow: "var(--ds-tab-selected-shadow)",
          }}
        />
      )}
      <div className="relative z-10 flex flex-row items-center gap-[4px]">
        {/* Text and Optional Dot Frame */}
        <div className="flex flex-row items-start relative">
          <div className="relative flex items-center justify-center">
            {/* Invisible text reserves max width to prevent layout shifts */}
            <span
              style={{
                ...textStyle,
                fontWeight: "var(--font-weight-medium)",
                visibility: "hidden",
                pointerEvents: "none"
              }}
              aria-hidden="true"
            >
              {label}
            </span>
            {/* Visible text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span 
                className="whitespace-nowrap"
                style={textStyle}
              >
                {label}
              </span>
            </div>
          </div>
          {hasDot && (
            <div 
              className="w-[4px] h-[4px] rounded-full ml-[2px] mt-[2px]"
              style={{ backgroundColor: "var(--ds-t_error)" }}
            />
          )}
        </div>

        {/* Dropdown Icon */}
        {hasDropdown && (
          <ChevronDown 
            size={16} 
            color={textColors[currentState]} 
          />
        )}

        {/* Move/Hamburger Icon */}
        {hasMove && (
          <Menu 
            size={16} 
            color={textColors[currentState]} 
          />
        )}

        {/* Badge */}
        {badgeCount !== undefined && (
          <div 
            className="flex flex-row justify-center items-center px-[4px] min-w-[14px] h-[14px] rounded-[28px]"
            style={{ backgroundColor: "var(--ds-t_error)" }}
          >
            <span style={{
              color: "var(--ds-t_black)",
              fontSize: "10px",
              lineHeight: "14px",
              fontWeight: "var(--font-weight-normal)",
              fontFamily: "var(--font-family)",
            }}>
              {badgeCount}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}