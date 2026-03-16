import React, { useState, useRef, useCallback } from "react";

export type SearchBarSize = "large" | "middle" | "small";
export type SearchBarState = "default" | "hover" | "focus" | "done";

/* ── Size config (1:1 from SVG / CSS spec) ───────────── */
function getSizeConfig(size: SearchBarSize) {
  switch (size) {
    case "large":
      // 40px height, rx=8, search icon ~16, close X ~10, font 14/21, padding 12px, gap 4px
      return { height: 40, radius: 8, iconSize: 16, closeSize: 10, fontSize: "var(--text-label)", lineHeight: "21px", paddingX: 12, gap: 4 };
    case "middle":
      // 32px height, rx=8, search icon ~13, close X ~9, font 14/21, padding 12px, gap 4px
      return { height: 32, radius: 8, iconSize: 13, closeSize: 9, fontSize: "var(--text-label)", lineHeight: "21px", paddingX: 12, gap: 4 };
    case "small":
      // 24px height, rx=6, search icon ~10, close X ~7, font 12/18, padding 8px, gap 4px
      return { height: 24, radius: 6, iconSize: 10, closeSize: 7, fontSize: "var(--text-table-header)", lineHeight: "18px", paddingX: 8, gap: 4 };
  }
}

/* ── Search icon (magnifying glass) ──────────────────── */
function SearchIcon({ size, color }: { size: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M13.362 7.183C13.362 3.954 10.745 1.337 7.516 1.337C4.287 1.337 1.67 3.954 1.67 7.183C1.67 10.411 4.287 13.029 7.516 13.029V14.699C3.365 14.699 0 11.334 0 7.183C0 3.032 3.365 -0.333 7.516 -0.333C11.667 -0.333 15.032 3.032 15.032 7.183C15.032 11.334 11.667 14.699 7.516 14.699V13.029C10.745 13.029 13.362 10.411 13.362 7.183Z"
        fill={color || "var(--ds-t_third)"}
      />
      <path
        d="M11.942 12.79L13.123 11.609L16.667 15.152L15.486 16.333L11.942 12.79Z"
        fill={color || "var(--ds-t_third)"}
      />
    </svg>
  );
}

/* ── Close/X icon — hover only changes color, no background ── */
function CloseButton({ size, onClick }: { size: number; onClick?: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        flexShrink: 0,
        width: size,
        height: size,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.303 14.6L1.518 2.815L2.696 1.637L14.481 13.422L13.303 14.6Z"
          fill={hovered ? "var(--ds-t_primay)" : "var(--ds-t_third)"}
          style={{ transition: "fill 0.15s ease" }}
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M1.518 13.422L13.303 1.637L14.481 2.815L2.696 14.6L1.518 13.422Z"
          fill={hovered ? "var(--ds-t_primay)" : "var(--ds-t_third)"}
          style={{ transition: "fill 0.15s ease" }}
        />
      </svg>
    </div>
  );
}

/* ── Main interactive component ──────────────────────── */
interface DSSearchBarProps {
  size?: SearchBarSize;
  placeholder?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export function DSSearchBar({
  size = "large",
  placeholder = "Search",
  defaultValue = "",
  onChange,
}: DSSearchBarProps) {
  const cfg = getSizeConfig(size);
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const hasValue = value.length > 0;

  /* Border: hover (when empty) or focus */
  const showBorder = isFocused || (isHovered && !hasValue);
  /* X button: visible on focus or when there's typed content */
  const showClear = isFocused || hasValue;

  const handleClear = () => {
    setValue("");
    onChange?.("");
    inputRef.current?.focus();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onChange?.(e.target.value);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => inputRef.current?.focus()}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        height: `${cfg.height}px`,
        borderRadius: `${cfg.radius}px`,
        background: "var(--ds-interactive-01)",
        border: showBorder ? "1px solid var(--ds-primary)" : "1px solid transparent",
        boxSizing: "border-box",
        paddingLeft: `${cfg.paddingX}px`,
        paddingRight: `${cfg.paddingX}px`,
        gap: `${cfg.gap}px`,
        transition: "border-color 0.15s ease",
        width: "100%",
        cursor: "text",
      }}
    >
      <SearchIcon size={cfg.iconSize} />

      <input
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          background: "transparent",
          fontFamily: "var(--font-family)",
          fontWeight: "var(--font-weight-normal)",
          fontSize: cfg.fontSize,
          lineHeight: cfg.lineHeight,
          /* Focus keeps placeholder color; only typed text gets primary */
          color: hasValue ? "var(--ds-t_primay)" : "var(--ds-t_placeholder)",
          caretColor: "var(--ds-primary)",
          padding: 0,
          minWidth: 0,
        }}
      />

      {showClear && (
        <CloseButton size={cfg.closeSize} onClick={handleClear} />
      )}
    </div>
  );
}

/* ── Static showcase version — non-interactive ───────── */
export function DSSearchBarStatic({
  size = "large",
  state,
  value = "",
}: {
  size?: SearchBarSize;
  state: SearchBarState;
  value?: string;
}) {
  const cfg = getSizeConfig(size);
  const showBorder = state === "hover" || state === "focus";
  const showClear = state === "focus" || state === "done";
  const isPlaceholder = !value;
  /* Placeholder color stays the same in all states; typed text uses primary */
  const textColor = isPlaceholder ? "var(--ds-t_placeholder)" : "var(--ds-t_primay)";
  const displayText = isPlaceholder ? "Search" : value;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        height: `${cfg.height}px`,
        borderRadius: `${cfg.radius}px`,
        background: "var(--ds-interactive-01)",
        border: showBorder ? "1px solid var(--ds-primary)" : "1px solid transparent",
        boxSizing: "border-box",
        paddingLeft: `${cfg.paddingX}px`,
        paddingRight: `${cfg.paddingX}px`,
        gap: `${cfg.gap}px`,
        width: "100%",
      }}
    >
      <SearchIcon size={cfg.iconSize} />

      <span
        style={{
          flex: 1,
          fontFamily: "var(--font-family)",
          fontWeight: "var(--font-weight-normal)",
          fontSize: cfg.fontSize,
          lineHeight: cfg.lineHeight,
          color: textColor,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          display: "flex",
          alignItems: "center",
        }}
      >
        {displayText}
        {state === "focus" && (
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

      {showClear && (
        <CloseButton size={cfg.closeSize} />
      )}
    </div>
  );
}

/* ── Icon-only collapsible search bar ────────────────── */
interface DSSearchBarCollapsibleProps {
  size?: SearchBarSize;
  placeholder?: string;
  expandDirection?: "right" | "left";
  expandedWidth?: number;
  duration?: number;
  onChange?: (value: string) => void;
}

export function DSSearchBarCollapsible({
  size = "middle",
  placeholder = "Search",
  expandDirection = "right",
  expandedWidth = 336,
  duration = 0.33,
  onChange,
}: DSSearchBarCollapsibleProps) {
  const cfg = getSizeConfig(size);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState("");
  const [isIconHovered, setIsIconHovered] = useState(false);

  const hasValue = value.length > 0;
  const showBorder = isFocused;

  const handleClear = useCallback(() => {
    setValue("");
    onChange?.("");
    inputRef.current?.focus();
  }, [onChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onChange?.(e.target.value);
  };

  const handleExpand = () => {
    setIsExpanded(true);
    requestAnimationFrame(() => {
      setTimeout(() => inputRef.current?.focus(), 50);
    });
  };

  const handleCollapse = () => {
    if (!isFocused && !hasValue) {
      setIsExpanded(false);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!hasValue) {
      setTimeout(() => {
        if (!inputRef.current?.matches(":focus")) {
          setIsExpanded(false);
        }
      }, 150);
    }
  };

  const wrapperStyle: React.CSSProperties = {
    position: "relative",
    display: "inline-flex",
    alignItems: expandDirection === "right" ? "flex-start" : "flex-end",
    flexDirection: expandDirection === "right" ? "row" : "row-reverse",
    height: `${cfg.height}px`,
  };

  if (!isExpanded) {
    return (
      <div style={wrapperStyle}>
        <div
          onMouseEnter={() => { setIsIconHovered(true); handleExpand(); }}
          onMouseLeave={() => setIsIconHovered(false)}
          style={{
            width: `${cfg.height}px`,
            height: `${cfg.height}px`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            borderRadius: `${cfg.radius}px`,
            transition: "opacity 0.15s ease",
          }}
        >
          <SearchIcon size={cfg.iconSize} color={isIconHovered ? "var(--ds-t_primay)" : undefined} />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseLeave={handleCollapse}
      style={wrapperStyle}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: `${cfg.height}px`,
          borderRadius: `${cfg.radius}px`,
          background: "var(--ds-interactive-01)",
          border: showBorder ? "1px solid var(--ds-primary)" : "1px solid transparent",
          boxSizing: "border-box",
          paddingLeft: `${cfg.paddingX}px`,
          paddingRight: `${cfg.paddingX}px`,
          gap: `${cfg.gap}px`,
          transition: `width ${duration}s ease-in-out, border-color 0.15s ease, opacity ${duration}s ease-in-out`,
          width: `${expandedWidth}px`,
          opacity: 1,
          animation: `ds-searchbar-expand ${duration}s ease-in-out`,
          cursor: "text",
          overflow: "hidden",
        }}
        onClick={() => inputRef.current?.focus()}
      >
        <SearchIcon size={cfg.iconSize} />

        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlur}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: cfg.fontSize,
            lineHeight: cfg.lineHeight,
            color: hasValue ? "var(--ds-t_primay)" : "var(--ds-t_placeholder)",
            caretColor: "var(--ds-primary)",
            padding: 0,
            minWidth: 0,
            opacity: 1,
            animation: `ds-searchbar-text-fade ${duration}s ease-in-out`,
          }}
        />

        {(isFocused || hasValue) && (
          <CloseButton size={cfg.closeSize} onClick={handleClear} />
        )}
      </div>
    </div>
  );
}