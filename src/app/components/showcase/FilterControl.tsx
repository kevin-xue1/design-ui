import React, { useState } from "react";

export type FilterSize = "large" | "middle" | "small";
export type FilterState = "default" | "hover" | "pressed" | "selected" | "disabled";

interface DSFilterControlProps {
  size?: FilterSize;
  state?: FilterState;
  children: React.ReactNode;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
}

export function DSFilterControl({
  size = "large",
  state,
  children,
  onClick,
  selected = false,
  disabled = false,
}: DSFilterControlProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const activeState = state || (disabled ? "disabled" : selected ? "selected" : isPressed ? "pressed" : isHovered ? "hover" : "default");

  /* ── Size tokens ────────────────────────────── */
  let height: number;
  let paddingX: number;
  let fontSize: string;
  let lineHeight: string;
  let borderRadius: string;

  if (size === "large") {
    height = 36; paddingX = 12; fontSize = "var(--text-label)"; lineHeight = "21px"; borderRadius = "8px";
  } else if (size === "middle") {
    height = 24; paddingX = 12; fontSize = "var(--text-table-header)"; lineHeight = "18px"; borderRadius = "6px";
  } else {
    height = 22; paddingX = 8; fontSize = "var(--text-table-header)"; lineHeight = "18px"; borderRadius = "20px";
  }

  /* ── State styles ────────────────────────────── */
  let bg: string;
  let color: string;
  let borderStyle: string = "none";
  let opacityVal: number = 1;
  let selectedBorderRadius = borderRadius;
  let showGradientBorder = false;
  let showCheckmark = false;

  switch (activeState) {
    case "default":
      if (size === "small") {
        bg = "transparent"; color = "var(--ds-t_third)";
      } else {
        bg = "var(--ds-interactive-02)"; color = "var(--ds-t_secondary)";
      }
      break;
    case "hover":
      if (size === "small") {
        bg = "transparent"; color = "var(--ds-t_primay)";
      } else {
        bg = "var(--ds-interactive-03)"; color = "var(--ds-t_secondary)";
      }
      break;
    case "pressed":
      if (size === "small") {
        bg = "transparent"; color = "var(--ds-t_third)";
      } else {
        bg = "var(--ds-interactive-01)"; color = "var(--ds-t_secondary)";
      }
      break;
    case "selected":
      if (size === "large") {
        bg = "rgba(230, 188, 139, 0.15)";
        color = "var(--ds-primary)";
        showGradientBorder = true;
        showCheckmark = true;
      } else {
        bg = "rgba(230, 188, 139, 0.15)";
        color = "var(--ds-primary)";
        selectedBorderRadius = "6px";
        showGradientBorder = true;
      }
      break;
    case "disabled":
      if (size === "small") {
        bg = "transparent"; color = "var(--ds-t_disabled)";
      } else {
        bg = "var(--ds-interactive-02)"; color = "var(--ds-t_disabled)"; opacityVal = 0.5;
      }
      break;
    default:
      bg = "var(--ds-interactive-02)"; color = "var(--ds-t_secondary)";
  }

  const finalRadius = activeState === "selected" ? selectedBorderRadius : borderRadius;

  return (
    <div
      className="relative inline-flex items-center justify-center cursor-pointer transition-colors duration-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onClick={activeState !== "disabled" ? onClick : undefined}
      style={{
        height: `${height}px`,
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
        fontSize,
        lineHeight,
        background: bg,
        color,
        border: borderStyle,
        borderRadius: finalRadius,
        opacity: opacityVal,
        userSelect: "none",
        fontFamily: "var(--font-family)",
        fontWeight: "var(--font-weight-normal)",
        whiteSpace: "nowrap",
        boxSizing: "border-box",
      }}
    >
      {children}

      {/* Gradient border overlay — uses mask technique for 0.5px gradient stroke */}
      {showGradientBorder && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: activeState === "selected" && size !== "large" ? selectedBorderRadius : finalRadius,
            padding: "0.5px",
            background: "var(--ds-filter-selected-broderline)",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Checkmark badge — Large selected only, 1:1 SVG match */}
      {showCheckmark && (
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            pointerEvents: "none",
            opacity: 0.7,
          }}
        >
          {/* Corner shape matching the button's border-radius */}
          <path
            d="M6 0C10.4183 0 14 3.58172 14 8V14H8C3.58172 14 0 10.4183 0 6V0H6Z"
            fill="var(--ds-primary)"
          />
          {/* Checkmark — two bars */}
          <path
            d="M9.084 4.534L10 5.459L6.238 9.248L5.337 8.331L9.084 4.534Z"
            fill="var(--ds-bg1)"
          />
          <path
            d="M4 6.975L4.916 6.050L6.954 8.117L6.038 9.043L4 6.975Z"
            fill="var(--ds-bg1)"
          />
        </svg>
      )}
    </div>
  );
}
