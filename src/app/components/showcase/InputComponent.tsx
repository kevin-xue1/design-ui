import { useState, useRef } from "react";
import type React from "react";

/* ═══════════════════════════════════════════════════════════
   DS Input — 1:1 pixel-perfect from design spec CSS
   Sizes: huge(56), large(48), middle(40), small(32), tiny(24)
   ═══════════════════════════════════════════════════════════ */

export type InputSize = "huge" | "large" | "middle" | "small" | "tiny";
export type InputStatus = "default" | "hover" | "focus" | "error" | "disabled";

/* ── Label sub-component (optional title + info icon + subtitle) ── */

/** Info ⓘ icon — size adapts to label variant, 1:1 from SVG */
function InfoIcon({ size = 16 }: { size?: number }) {
  /* Regular (16×16) uses paths from icon-3.svg lines 3-5, Tiny (12×12) uses lines 13-15 */
  if (size <= 12) {
    /* Tiny: 12×12 — paths extracted from icon-3.svg (translated to 0,0 origin) */
    return (
      <svg width={size} height={size} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
        {/* "i" body */}
        <path d="M5.5 8L6.5 8L6.5 5.5L5.5 5.5L5.5 8Z" fill="var(--ds-t_third)" />
        {/* "i" dot */}
        <path d="M5.5 5L6.5 5L6.5 4L5.5 4L5.5 5Z" fill="var(--ds-t_third)" />
        {/* circle */}
        <path d="M3.17157 3.17157C1.60948 4.73367 1.60948 7.26633 3.17157 8.82843C4.73367 10.3905 7.26633 10.3905 8.82843 8.82843C10.3905 7.26633 10.3905 4.73367 8.82843 3.17157L9.53553 2.46447C11.4882 4.41709 11.4882 7.58291 9.53553 9.53553C7.58291 11.4882 4.41709 11.4882 2.46447 9.53553C0.511845 7.58291 0.511845 4.41709 2.46447 2.46447C4.41709 0.511845 7.58291 0.511845 9.53553 2.46447L8.82843 3.17157C7.26633 1.60948 4.73367 1.60948 3.17157 3.17157Z" fill="var(--ds-t_third)" />
      </svg>
    );
  }
  /* Regular: 16×16 — paths extracted from icon-3.svg (translated to 0,0 origin) */
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      {/* "i" body */}
      <path d="M7.3337 10.1667L8.667 10.1667L8.667 6.83334L7.3337 6.83334L7.3337 10.1667Z" fill="var(--ds-t_third)" />
      {/* "i" dot */}
      <path d="M7.3337 6.16667L8.667 6.16667L8.667 4.83334L7.3337 4.83334L7.3337 6.16667Z" fill="var(--ds-t_third)" />
      {/* circle */}
      <path d="M4.22913 3.72877C2.14633 5.81157 2.14633 9.18843 4.22913 11.2712C6.31193 13.354 9.68877 13.354 11.7716 11.2712C13.8544 9.18843 13.8544 5.81157 11.7716 3.72877L12.7144 2.78596C15.3179 5.38946 15.3179 9.61055 12.7144 12.214C10.1109 14.8175 5.88977 14.8175 3.28627 12.214C0.682773 9.61055 0.682773 5.38945 3.28627 2.78596C5.88977 0.182457 10.1109 0.182467 12.7144 2.78596L11.7716 3.72877C9.68877 1.64597 6.31193 1.64597 4.22913 3.72877Z" fill="var(--ds-t_third)" />
    </svg>
  );
}

/** Chevron-down icon for subtitle dropdown — 1:1 from SVG */
function ChevronIcon({ size = 16 }: { size?: number }) {
  if (size <= 12) {
    /* Tiny: 12×12 — path from icon-3.svg line 17 (translated to 0,0 origin) */
    return (
      <svg width={size} height={size} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
        <path d="M6 7.921L2.34375 4.5L1.5 5.289L6 9.5L10.5 5.289L9.65625 4.5L6 7.921Z" fill="var(--ds-t_third)" />
      </svg>
    );
  }
  /* Regular: 16×16 — path from icon-3.svg line 11 (translated to 0,0 origin) */
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M8 11.7281L3.125 7.16667L2 8.21933L8 13.8333L14 8.21933L12.875 7.16667L8 11.7281Z" fill="var(--ds-t_third)" />
    </svg>
  );
}

/** Close / X icon — 1:1 from logo-57.svg (fill-based, var(--ds-t_third) → var(--ds-t_primay) on hover) */
function CloseIcon({ size = 24 }: { size?: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M5.41075 6.00006L0.991211 10.4195L1.58054 11.0088L5.99987 6.58939L10.4192 11.0088L11.0085 10.4195L6.589 6.00006L11.0085 1.58069L10.4192 0.991363L5.99987 5.41074L1.58054 0.991363L0.991211 1.58069L5.41075 6.00006Z"
          fill={hovered ? "var(--ds-t_primay)" : "var(--ds-t_third)"}
          style={{ transition: "fill 0.15s ease" }}
        />
      </svg>
    </div>
  );
}

/* ── Size config ─────────────────────────────────────── */
interface SizeConfig {
  height: number;
  radius: number;
  paddingX: number;
  gap: number;
  fontSize: string;
  lineHeight: string;
  /** Label font size */
  labelFontSize: string;
  labelLineHeight: string;
  /** Label info icon size */
  labelIconSize: number;
  /** Hint/error font size */
  hintFontSize: string;
  hintLineHeight: string;
  /** Prefix icon size */
  prefixIconSize: number;
  /** Close/suffix icon size */
  suffixIconSize: number;
}

function getSizeConfig(size: InputSize): SizeConfig {
  /* 1:1 from logo-59.svg / logo-58.svg pixel measurements:
     Huge  (56px): rx=16, text=16px, X icon=12×12, hint=14px/21px
     Large (48px): rx=12, text=16px, X icon=12×12, hint=14px/21px
     Middle(40px): rx=8,  text=14px, X icon=10×10, hint=14px/21px
     Small (32px): rx=8,  text=14px, X icon=9×9,   hint=14px/21px
     Tiny  (24px): rx=6,  text=12px, X icon=7×7,   hint=12px/18px */
  switch (size) {
    case "huge":
      return {
        height: 56, radius: 16, paddingX: 18, gap: 8,
        fontSize: "var(--text-base)", lineHeight: "var(--line-height-body1)",
        labelFontSize: "var(--text-label)", labelLineHeight: "var(--line-height-body2)", labelIconSize: 16,
        hintFontSize: "var(--text-label)", hintLineHeight: "var(--line-height-body2)",
        prefixIconSize: 24, suffixIconSize: 12,
      };
    case "large":
      return {
        height: 48, radius: 12, paddingX: 16, gap: 8,
        fontSize: "var(--text-base)", lineHeight: "var(--line-height-body1)",
        labelFontSize: "var(--text-label)", labelLineHeight: "var(--line-height-body2)", labelIconSize: 16,
        hintFontSize: "var(--text-label)", hintLineHeight: "var(--line-height-body2)",
        prefixIconSize: 20, suffixIconSize: 12,
      };
    case "middle":
      return {
        height: 40, radius: 8, paddingX: 16, gap: 8,
        fontSize: "var(--text-label)", lineHeight: "var(--line-height-body2)",
        labelFontSize: "var(--text-label)", labelLineHeight: "var(--line-height-body2)", labelIconSize: 16,
        hintFontSize: "var(--text-label)", hintLineHeight: "var(--line-height-body2)",
        prefixIconSize: 16, suffixIconSize: 10,
      };
    case "small":
      return {
        height: 32, radius: 8, paddingX: 16, gap: 8,
        fontSize: "var(--text-label)", lineHeight: "var(--line-height-body2)",
        labelFontSize: "var(--text-label)", labelLineHeight: "var(--line-height-body2)", labelIconSize: 16,
        hintFontSize: "var(--text-label)", hintLineHeight: "var(--line-height-body2)",
        prefixIconSize: 14, suffixIconSize: 9,
      };
    case "tiny":
      return {
        height: 24, radius: 6, paddingX: 12, gap: 4,
        fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)",
        labelFontSize: "var(--text-caption1)", labelLineHeight: "var(--line-height-caption1)", labelIconSize: 12,
        hintFontSize: "var(--text-caption1)", hintLineHeight: "var(--line-height-caption1)",
        prefixIconSize: 12, suffixIconSize: 7,
      };
  }
}

/* ── Label component ─────────────────────────────────── */
interface DSLabelProps {
  /** Primary title text */
  title?: string;
  /** Show info icon next to title */
  showInfoIcon?: boolean;
  /** Subtitle text (shown after gap) */
  subtitle?: string;
  /** Show chevron next to subtitle */
  showSubtitleChevron?: boolean;
  /** Size variant controls font & icon sizing */
  size?: InputSize;
  /** Custom prefix icon (replaces info icon) */
  icon?: React.ReactNode;
}

export function DSLabel({
  title,
  showInfoIcon = false,
  subtitle,
  showSubtitleChevron = false,
  size = "huge",
  icon,
}: DSLabelProps) {
  const cfg = getSizeConfig(size);
  const isTiny = size === "tiny";

  if (!title) return null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        padding: 0,
        gap: subtitle ? "12px" : "2px",
        width: "100%",
        height: cfg.labelLineHeight,
      }}
    >
      {/* Title group: title + icon */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "2px",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: cfg.labelFontSize,
            lineHeight: cfg.labelLineHeight,
            color: "var(--ds-t_third)",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </span>
        {(showInfoIcon || icon) && (
          icon || <InfoIcon size={cfg.labelIconSize} />
        )}
      </div>

      {/* Subtitle group */}
      {subtitle && (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: "2px",
            flex: 1,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontWeight: "var(--font-weight-normal)",
              fontSize: cfg.labelFontSize,
              lineHeight: cfg.labelLineHeight,
              color: "var(--ds-t_secondary)",
              whiteSpace: "nowrap",
            }}
          >
            {subtitle}
          </span>
          {showSubtitleChevron && (
            <ChevronIcon size={isTiny ? 12 : 16} />
          )}
        </div>
      )}
    </div>
  );
}

/* ── Main Input component ────────────────────────────── */
interface DSInputProps {
  /** Input size */
  size?: InputSize;
  /** Label title (optional) */
  title?: string;
  /** Show info icon in label */
  showInfoIcon?: boolean;
  /** Label subtitle */
  subtitle?: string;
  /** Show chevron after subtitle */
  showSubtitleChevron?: boolean;
  /** Custom label icon (overrides info icon) */
  labelIcon?: React.ReactNode;
  /** Placeholder text */
  placeholder?: string;
  /** Input type */
  type?: string;
  /** Controlled value */
  value?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Error message — triggers error border + error text */
  error?: string;
  /** Hint text below input */
  hint?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Prefix node (icon etc.) inside input */
  prefix?: React.ReactNode;
  /** Suffix node (icon etc.) inside input */
  suffix?: React.ReactNode;
  /** Show clear (X) button when there is value */
  showClear?: boolean;
  /** Force a visual status for showcase */
  forceStatus?: InputStatus;
}

export function DSInput({
  size = "huge",
  title,
  showInfoIcon = false,
  subtitle,
  showSubtitleChevron = false,
  labelIcon,
  placeholder = "Placeholder",
  type = "text",
  value: controlledValue,
  onChange,
  error,
  hint,
  disabled = false,
  prefix,
  suffix,
  showClear = false,
  forceStatus,
}: DSInputProps) {
  const cfg = getSizeConfig(size);
  const [internalValue, setInternalValue] = useState(controlledValue ?? "");
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const hasValue = value.length > 0;

  /* Determine visual status */
  const status: InputStatus = forceStatus
    ? forceStatus
    : disabled
      ? "disabled"
      : error
        ? "error"
        : focused
          ? "focus"
          : hovered
            ? "hover"
            : "default";

  /* Border color */
  const borderColor = (() => {
    switch (status) {
      case "hover":
      case "focus":
        return "var(--ds-primary)";
      case "error":
        return "var(--ds-t_error)";
      default:
        return "transparent";
    }
  })();

  /* Input text color */
  const inputColor = (() => {
    if (status === "disabled") return "var(--ds-t_disabled)";
    if (hasValue) return "var(--ds-t_primay)";
    return "var(--ds-t_placeholder)";
  })();

  /* Background */
  const bgColor = status === "disabled" ? "var(--ds-interactive-disabled)" : "var(--ds-interactive-01)";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setInternalValue(v);
    onChange?.(v);
  };

  const handleClear = () => {
    setInternalValue("");
    onChange?.("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", padding: 0, gap: "4px", width: "100%" }}>
      {/* Label */}
      {title && (
        <DSLabel
          title={title}
          showInfoIcon={showInfoIcon}
          subtitle={subtitle}
          showSubtitleChevron={showSubtitleChevron}
          size={size}
          icon={labelIcon}
        />
      )}

      {/* Input box */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: `0 ${cfg.paddingX}px`,
          gap: `${cfg.gap}px`,
          width: "100%",
          height: `${cfg.height}px`,
          background: bgColor,
          border: `1px solid ${borderColor}`,
          borderRadius: `${cfg.radius}px`,
          transition: "border-color 0.15s ease",
          cursor: disabled ? "not-allowed" : "text",
        }}
      >
        {/* Prefix icon */}
        {prefix && (
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {prefix}
          </span>
        )}

        {/* Input element */}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: cfg.fontSize,
            lineHeight: cfg.lineHeight,
            color: inputColor,
            caretColor: "var(--ds-primary)",
            padding: 0,
            minWidth: 0,
            cursor: disabled ? "not-allowed" : "text",
          }}
        />

        {/* Clear button */}
        {showClear && hasValue && !disabled && (
          <div onClick={handleClear}>
            <CloseIcon size={cfg.suffixIconSize} />
          </div>
        )}

        {/* Suffix */}
        {suffix && (
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {suffix}
          </span>
        )}
      </div>

      {/* Error message */}
      {error && (
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: cfg.hintFontSize,
            lineHeight: cfg.hintLineHeight,
            color: "var(--ds-t_error)",
            width: "100%",
          }}
        >
          {error}
        </span>
      )}

      {/* Hint text */}
      {hint && (
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: cfg.hintFontSize,
            lineHeight: cfg.hintLineHeight,
            color: status === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-t_third)",
            width: "100%",
          }}
        >
          {hint}
        </span>
      )}
    </div>
  );
}

/* ── Static (non-interactive) showcase version ──────── */
export function DSInputStatic({
  size = "huge",
  status = "default",
  title,
  showInfoIcon = false,
  value = "",
  placeholder = "Placeholder",
  hint,
  error,
  prefix,
  suffix,
  showClear = false,
}: {
  size?: InputSize;
  status?: InputStatus;
  title?: string;
  showInfoIcon?: boolean;
  value?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  showClear?: boolean;
}) {
  const cfg = getSizeConfig(size);
  const hasValue = value.length > 0;

  const borderColor = (() => {
    switch (status) {
      case "hover":
      case "focus":
        return "var(--ds-primary)";
      case "error":
        return "var(--ds-t_error)";
      default:
        return "transparent";
    }
  })();

  const inputColor = (() => {
    if (status === "disabled") return "var(--ds-t_disabled)";
    if (hasValue) return "var(--ds-t_primay)";
    return "var(--ds-t_placeholder)";
  })();

  const bgColor = status === "disabled" ? "var(--ds-interactive-disabled)" : "var(--ds-interactive-01)";
  const displayText = hasValue ? value : placeholder;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", padding: 0, gap: "4px", width: "100%" }}>
      {title && (
        <DSLabel title={title} showInfoIcon={showInfoIcon} size={size} />
      )}

      <div
        style={{
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: `0 ${cfg.paddingX}px`,
          gap: `${cfg.gap}px`,
          width: "100%",
          height: `${cfg.height}px`,
          background: bgColor,
          border: `1px solid ${borderColor}`,
          borderRadius: `${cfg.radius}px`,
        }}
      >
        {prefix && (
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {prefix}
          </span>
        )}

        <span
          style={{
            flex: 1,
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: cfg.fontSize,
            lineHeight: cfg.lineHeight,
            color: inputColor,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            display: "flex",
            alignItems: "center",
          }}
        >
          {displayText}
          {status === "focus" && (
            <span
              style={{
                display: "inline-block",
                width: "1px",
                height: "1em",
                background: "var(--ds-primary)",
                marginLeft: "1px",
                animation: "ds-cursor-blink 1s step-end infinite",
              }}
            />
          )}
        </span>

        {showClear && hasValue && (
          <CloseIcon size={cfg.suffixIconSize} />
        )}

        {suffix && (
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {suffix}
          </span>
        )}
      </div>

      {error && (
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: cfg.hintFontSize,
            lineHeight: cfg.hintLineHeight,
            color: "var(--ds-t_error)",
          }}
        >
          {error}
        </span>
      )}

      {hint && (
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: cfg.hintFontSize,
            lineHeight: cfg.hintLineHeight,
            color: status === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-t_third)",
          }}
        >
          {hint}
        </span>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   DS Number Input — PIN/OTP style 6-cell input
   1:1 from icon-set-4.svg:
   Cell: 45×48, rx=12, gap=15px, total 345px
   ═══════════════════════════════════════════════════════════ */

export type NumberInputStatus = "default" | "focus" | "error" | "disabled";

/** Static (non-interactive) Number Input for showcase grids */
export function DSNumberInputStatic({
  status = "default",
  title,
  showInfoIcon = false,
  filledCount = 0,
  focusIndex = -1,
  hint,
  error,
  showDots = true,
  digits,
}: {
  status?: NumberInputStatus;
  title?: string;
  showInfoIcon?: boolean;
  filledCount?: number;
  focusIndex?: number;
  hint?: string;
  error?: string;
  showDots?: boolean;
  digits?: string[];
}) {
  const cellCount = 6;

  const getCellBorder = (i: number) => {
    if (status === "error") return "1px solid var(--ds-t_error)";
    if (i === focusIndex || (status === "focus" && i === 0 && focusIndex < 0))
      return "1px solid var(--ds-primary)";
    return "1px solid transparent";
  };

  const getCellBg = () => {
    if (status === "disabled") return "var(--ds-interactive-disabled)";
    return "var(--ds-interactive-01)";
  };

  const dotColor = status === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-t_primay)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
      {title && <DSLabel title={title} showInfoIcon={showInfoIcon} size="large" />}
      <div style={{ display: "flex", gap: "15px", width: "345px" }}>
        {Array.from({ length: cellCount }).map((_, i) => (
          <div
            key={i}
            style={{
              width: "45px",
              height: "48px",
              borderRadius: "12px",
              background: getCellBg(),
              border: getCellBorder(i),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxSizing: "border-box",
            }}
          >
            {digits && digits[i] ? (
              <span style={{
                fontFamily: "var(--font-family)",
                fontWeight: "var(--font-weight-medium)",
                fontSize: "var(--text-h3)",
                lineHeight: "1",
                color: dotColor,
              }}>
                {digits[i]}
              </span>
            ) : i < filledCount ? (
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="4" cy="4" r="4" fill={dotColor} />
              </svg>
            ) : (i === focusIndex || (status === "focus" && i === 0 && focusIndex < 0)) ? (
              <span style={{
                display: "inline-block",
                width: "1px",
                height: "20px",
                background: "var(--ds-primary)",
                animation: "ds-cursor-blink 1s step-end infinite",
              }} />
            ) : null}
          </div>
        ))}
      </div>
      {error && (
        <span style={{
          fontFamily: "var(--font-family)",
          fontWeight: "var(--font-weight-normal)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--line-height-body2)",
          color: "var(--ds-t_error)",
        }}>
          {error}
        </span>
      )}
      {hint && !error && (
        <span style={{
          fontFamily: "var(--font-family)",
          fontWeight: "var(--font-weight-normal)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--line-height-body2)",
          color: status === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-t_third)",
        }}>
          {hint}
        </span>
      )}
    </div>
  );
}

/** Interactive Number Input — 6-cell PIN/OTP */
export function DSNumberInput({
  title,
  showInfoIcon = false,
  hint,
  error,
  disabled = false,
}: {
  title?: string;
  showInfoIcon?: boolean;
  hint?: string;
  error?: string;
  disabled?: boolean;
}) {
  const cellCount = 6;
  const [values, setValues] = useState<string[]>(Array(cellCount).fill(""));
  const [focusIdx, setFocusIdx] = useState(-1);
  const cellRefs = useRef<(HTMLInputElement | null)[]>(Array(6).fill(null));

  const status: NumberInputStatus = disabled
    ? "disabled"
    : error
      ? "error"
      : focusIdx >= 0
        ? "focus"
        : "default";

  const getCellBorder = (i: number) => {
    if (status === "error") return "1px solid var(--ds-t_error)";
    if (i === focusIdx) return "1px solid var(--ds-primary)";
    return "1px solid transparent";
  };

  const getCellBg = () => {
    if (status === "disabled") return "var(--ds-interactive-disabled)";
    return "var(--ds-interactive-01)";
  };

  const handleChange = (i: number, v: string) => {
    const digit = v.replace(/\D/g, "").slice(-1);
    const next = [...values];
    next[i] = digit;
    setValues(next);
    if (digit && i < cellCount - 1) {
      cellRefs.current[i + 1]?.focus();
    }
  };

  /* Long-press delete timer ref */
  const longPressRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace") {
      /* If current cell empty, move to previous */
      if (!values[i] && i > 0) {
        cellRefs.current[i - 1]?.focus();
      }
      /* Long-press: if key repeats (held down), clear ALL cells */
      if (e.repeat) {
        e.preventDefault();
        setValues(Array(cellCount).fill(""));
        cellRefs.current[0]?.focus();
      }
    }
    if (e.key === "Delete" && e.repeat) {
      e.preventDefault();
      setValues(Array(cellCount).fill(""));
      cellRefs.current[0]?.focus();
    }
  };

  const handleKeyUp = (_i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" || e.key === "Delete") {
      if (longPressRef.current) {
        clearTimeout(longPressRef.current);
        longPressRef.current = null;
      }
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
      {title && <DSLabel title={title} showInfoIcon={showInfoIcon} size="large" />}
      <div style={{ display: "flex", gap: "15px" }}>
        {Array.from({ length: cellCount }).map((_, i) => (
          <div
            key={i}
            style={{
              width: "45px",
              height: "48px",
              borderRadius: "12px",
              background: getCellBg(),
              border: getCellBorder(i),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxSizing: "border-box",
              transition: "border-color 0.15s ease",
            }}
          >
            <input
              ref={(el) => { cellRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              disabled={disabled}
              value={values[i]}
              onChange={(e) => handleChange(i, e.target.value)}
              onFocus={() => setFocusIdx(i)}
              onBlur={() => setFocusIdx(-1)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onKeyUp={(e) => handleKeyUp(i, e)}
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                outline: "none",
                background: "transparent",
                textAlign: "center",
                fontFamily: "var(--font-family)",
                fontWeight: "var(--font-weight-medium)",
                fontSize: "var(--text-h3)",
                lineHeight: "1",
                color: disabled ? "var(--ds-t_disabled)" : "var(--ds-t_primay)",
                caretColor: "var(--ds-primary)",
                padding: 0,
                cursor: disabled ? "not-allowed" : "text",
              }}
            />
          </div>
        ))}
      </div>
      {error && (
        <span style={{
          fontFamily: "var(--font-family)",
          fontWeight: "var(--font-weight-normal)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--line-height-body2)",
          color: "var(--ds-t_error)",
        }}>
          {error}
        </span>
      )}
      {hint && !error && (
        <span style={{
          fontFamily: "var(--font-family)",
          fontWeight: "var(--font-weight-normal)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--line-height-body2)",
          color: disabled ? "var(--ds-t_disabled)" : "var(--ds-t_third)",
        }}>
          {hint}
        </span>
      )}
    </div>
  );
}