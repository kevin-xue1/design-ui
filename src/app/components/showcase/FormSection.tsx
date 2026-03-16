import React, { useState, useRef } from "react";
/* Note: Eye/EyeOff icons are now custom DS SVGs (DSEyeOpenIcon, DSEyeClosedIcon) — no lucide dependency */
import { motion } from "motion/react";

/* ── 1:1 Eye icons from design system SVGs (24×24, fill=currentColor for hover support) ── */
function DSEyeOpenIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, display: "block" }}>
      <path d="M12 4C14.7898 4 17.0237 5.32892 18.647 6.9043C20.2631 8.47285 21.3414 10.3465 21.8517 11.627L22 12L21.8517 12.373C21.3414 13.6535 20.2631 15.5271 18.647 17.0957C17.0237 18.6711 14.7898 20 12 20C9.21022 20 6.97627 18.6711 5.35304 17.0957C3.73686 15.5271 2.65865 13.6535 2.14827 12.373L2 12L2.14827 11.627C2.65865 10.3465 3.73686 8.47285 5.35304 6.9043C6.97627 5.32892 9.21022 4 12 4ZM12 6C9.87789 6 8.11176 7.00389 6.73011 8.34473C5.49636 9.54213 4.62333 10.9596 4.14943 12C4.62333 13.0404 5.49636 14.4579 6.73011 15.6553C8.11176 16.9961 9.87789 18 12 18C14.1221 18 15.8882 16.9961 17.2699 15.6553C18.5035 14.458 19.3757 13.0403 19.8496 12C19.3757 10.9597 18.5035 9.54198 17.2699 8.34473C15.8882 7.00389 14.1221 6 12 6Z" fill="currentColor"/>
      <path d="M14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14V16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12C16 14.2091 14.2091 16 12 16V14C13.1046 14 14 13.1046 14 12Z" fill="currentColor"/>
    </svg>
  );
}

function DSEyeClosedIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, display: "block" }}>
      <path d="M6.1416 8.96094C5.21549 10.0055 4.54407 11.1336 4.14941 12C4.62331 13.0404 5.49672 14.4579 6.73047 15.6553C8.11209 16.996 9.87798 18 12 18C12.9547 18 13.8365 17.7949 14.6445 17.4492L16.1426 18.9443C14.9411 19.5844 13.5575 20 12 20C9.21036 20 6.97673 18.671 5.35352 17.0957C3.73737 15.5272 2.65882 13.6535 2.14844 12.373L2 12L2.14844 11.627C2.59018 10.5187 3.45738 8.96629 4.73047 7.55176L6.1416 8.96094Z" fill="currentColor"/>
      <path d="M12 4C14.7896 4 17.0233 5.32902 18.6465 6.9043C20.2626 8.47283 21.3412 10.3465 21.8516 11.627L22 12L21.8516 12.373C21.4115 13.477 20.5482 15.0206 19.2832 16.4307L17.8721 15.0215C18.7903 13.9816 19.457 12.8618 19.8496 12C19.3757 10.9597 18.5031 9.54198 17.2695 8.34473C15.8879 7.00398 14.122 6 12 6C11.0537 6 10.1782 6.1999 9.37598 6.54004L7.87695 5.04395C9.07377 4.40994 10.4511 4 12 4Z" fill="currentColor"/>
      <path d="M10.4463 13.2578C10.5347 13.3669 10.6341 13.4664 10.7432 13.5547L13.0518 15.8584C12.7165 15.9496 12.3642 16 12 16C9.79086 16 8 14.2091 8 12C8 11.6381 8.04858 11.2875 8.13867 10.9541L10.4463 13.2578Z" fill="currentColor"/>
      <path d="M12 8C14.2091 8 16 9.79086 16 12C16 12.3528 15.953 12.6946 15.8672 13.0205L10.9717 8.13379C11.2998 8.04673 11.6445 8 12 8Z" fill="currentColor"/>
      <path d="M4.41421 3L3 4.41176L19.617 21L21.0312 19.5882L4.41421 3Z" fill="currentColor"/>
    </svg>
  );
}
import { ComponentCard, SectionHeader } from "./ComponentCard";
import { DSRadio } from "./RadioComponent";
import { DSCheckbox } from "./CheckboxComponent";
import { DSSlider } from "./SliderComponent";
import { DSFilterControl } from "./FilterControl";
import { DSSearchBar, DSSearchBarStatic, DSSearchBarCollapsible } from "./SearchBarComponent";
import { DSInput, DSInputStatic, DSLabel, DSNumberInput } from "./InputComponent";
import type { InputSize, InputStatus, NumberInputStatus } from "./InputComponent";
import { OptionPill } from "./OptionPill";

/* ── Hoverable Icon Wrapper — icons inside input change color on hover ── */
function HoverableIconButton({ children, onClick, size = 20 }: { children: React.ReactNode; onClick?: () => void; size?: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        color: hovered ? "var(--ds-t_primay)" : "var(--ds-t_third)",
        transition: "color 0.15s ease",
        flexShrink: 0,
      }}
    >
      {children}
    </button>
  );
}

/* ── Dropdown Suffix (USDT ▼) — 1:1 from logo-57.svg: label in white, triangle in var(--ds-t_third) ── */
function DSDropdownSuffix({ label = "USDT", isTiny = false }: { label?: string; isTiny?: boolean }) {
  const [open, setOpen] = useState(false);
  const options = ["USDT", "BTC", "ETH", "BNB"];
  return (
    <div style={{ position: "relative", flexShrink: 0 }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          margin: 0,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-medium)",
            fontSize: isTiny ? "var(--text-caption1)" : "var(--text-label)",
            lineHeight: isTiny ? "var(--line-height-caption1)" : "21px",
            color: "var(--ds-t_primay)",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
        {/* Down triangle — 1:1 from SVG: fill=#7A7A7B = var(--ds-t_third), rotates when open */}
        <svg width={isTiny ? "8" : "10"} height={isTiny ? "5" : "6"} viewBox={isTiny ? "0 0 8 5" : "0 0 10 6"} fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, transition: "transform 0.2s ease", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>
          <path d={isTiny ? "M4 4.83337L0.333374 1.16671L7.66671 1.16671L4 4.83337Z" : "M5 5.83337L0.333374 1.16671L9.66671 1.16671L5 5.83337Z"} fill="var(--ds-t_third)" />
        </svg>
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            right: 0,
            minWidth: "80px",
            background: "var(--ds-interactive-01)",
            border: "1px solid var(--ds-line)",
            borderRadius: "8px",
            padding: "4px 0",
            zIndex: 10,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            animation: "dsSelectDropIn 0.2s ease-out",
            transformOrigin: "top center",
          }}
        >
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                width: "100%",
                padding: "6px 12px",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-table-header)",
                color: "var(--ds-t_primay)",
                textAlign: "left",
              }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.background = "var(--ds-interactive-03)"; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.background = "none"; }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Text Link (MAX) — 1:1 from SVG: color #E6BC8B = var(--ds-t_link), hover → var(--ds-t_linkHover) ── */
function InputTextLink({ label = "MAX", onClick, isTiny = false }: { label?: string; onClick?: () => void; isTiny?: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0,
        margin: 0,
        fontFamily: "var(--font-family)",
        fontWeight: "var(--font-weight-medium)",
        fontSize: isTiny ? "var(--text-caption1)" : "var(--text-label)",
        lineHeight: isTiny ? "var(--line-height-caption1)" : "21px",
        color: hovered ? "var(--ds-t_linkHover)" : "var(--ds-t_link)",
        transition: "color 0.15s ease",
        flexShrink: 0,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </button>
  );
}

/* ─── DS Textarea Static ────────────────────────────────────────── */
/* 1:1 from SVG spec: 345×101 textarea box, rx=12, Title+ⓘ label, char counter, eye icon, 4 states */
type TextareaStatus = "default" | "focus" | "error" | "disabled";

function TextareaInfoIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M6.33 9.17L7.67 9.17L7.67 5.83L6.33 5.83L6.33 9.17Z" fill="var(--ds-t_third)" />
      <path d="M6.33 5.17L7.67 5.17L7.67 3.83L6.33 3.83L6.33 5.17Z" fill="var(--ds-t_third)" />
      <path d="M3.23 2.73C1.15 4.81 1.15 8.19 3.23 10.27C5.31 12.35 8.69 12.35 10.77 10.27C12.85 8.19 12.85 4.81 10.77 2.73L11.71 1.79C14.32 4.39 14.32 8.61 11.71 11.21C9.11 13.82 4.89 13.82 2.29 11.21C-0.32 8.61 -0.32 4.39 2.29 1.79C4.89 -0.82 9.11 -0.82 11.71 1.79L10.77 2.73C8.69 0.65 5.31 0.65 3.23 2.73Z" fill="var(--ds-t_third)" />
    </svg>
  );
}

function TextareaEyeIcon() {
  return (
    <svg width={14} height={11} viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M2.73 7.61C1.81 6.76 1.16 5.74 0.81 5C1.16 4.26 1.81 3.25 2.73 2.39C3.77 1.43 5.08 0.71 6.67 0.71C8.25 0.71 9.57 1.43 10.6 2.39C11.52 3.24 12.17 4.26 12.53 5C12.17 5.74 11.52 6.75 10.6 7.61C9.57 8.57 8.25 9.29 6.67 9.29C5.08 9.29 3.77 8.57 2.73 7.61ZM6.67 10C10.33 10 12.64 6.67 13.33 5C12.64 3.33 10.33 0 6.67 0C3 0 0.69 3.33 0 5C0.69 6.67 3 10 6.67 10ZM4.44 5C4.44 4.43 4.68 3.89 5.1 3.49C5.51 3.08 6.08 2.86 6.67 2.86C7.26 2.86 7.82 3.08 8.24 3.49C8.65 3.89 8.89 4.43 8.89 5C8.89 5.57 8.65 6.11 8.24 6.52C7.82 6.92 7.26 7.14 6.67 7.14C6.08 7.14 5.51 6.92 5.10 6.52C4.68 6.11 4.44 5.57 4.44 5ZM9.63 5C9.63 4.24 9.32 3.52 8.76 2.98C8.21 2.44 7.45 2.14 6.67 2.14C5.88 2.14 5.13 2.44 4.57 2.98C4.02 3.52 3.70 4.24 3.70 5C3.70 5.76 4.02 6.48 4.57 7.02C5.13 7.56 5.88 7.86 6.67 7.86C7.45 7.86 8.21 7.56 8.76 7.02C9.32 6.48 9.63 5.76 9.63 5Z" fill="var(--ds-t_secondary)" />
    </svg>
  );
}

/* Clickable eye icon with hover → white, toggles open/closed */
function TextareaEyeIconInteractive({ isOpen = true, onClick }: { isOpen?: boolean; onClick?: () => void }) {
  const [hovered, setHovered] = useState(false);
  const fillColor = hovered ? "var(--ds-t_primay)" : "var(--ds-t_secondary)";
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        margin: 0,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      {isOpen ? (
        <svg width={14} height={11} viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M2.73 7.61C1.81 6.76 1.16 5.74 0.81 5C1.16 4.26 1.81 3.25 2.73 2.39C3.77 1.43 5.08 0.71 6.67 0.71C8.25 0.71 9.57 1.43 10.6 2.39C11.52 3.24 12.17 4.26 12.53 5C12.17 5.74 11.52 6.75 10.6 7.61C9.57 8.57 8.25 9.29 6.67 9.29C5.08 9.29 3.77 8.57 2.73 7.61ZM6.67 10C10.33 10 12.64 6.67 13.33 5C12.64 3.33 10.33 0 6.67 0C3 0 0.69 3.33 0 5C0.69 6.67 3 10 6.67 10ZM4.44 5C4.44 4.43 4.68 3.89 5.1 3.49C5.51 3.08 6.08 2.86 6.67 2.86C7.26 2.86 7.82 3.08 8.24 3.49C8.65 3.89 8.89 4.43 8.89 5C8.89 5.57 8.65 6.11 8.24 6.52C7.82 6.92 7.26 7.14 6.67 7.14C6.08 7.14 5.51 6.92 5.10 6.52C4.68 6.11 4.44 5.57 4.44 5ZM9.63 5C9.63 4.24 9.32 3.52 8.76 2.98C8.21 2.44 7.45 2.14 6.67 2.14C5.88 2.14 5.13 2.44 4.57 2.98C4.02 3.52 3.70 4.24 3.70 5C3.70 5.76 4.02 6.48 4.57 7.02C5.13 7.56 5.88 7.86 6.67 7.86C7.45 7.86 8.21 7.56 8.76 7.02C9.32 6.48 9.63 5.76 9.63 5Z"
            fill={fillColor}
            style={{ transition: "fill 0.15s ease" }}
          />
        </svg>
      ) : (
        /* Closed eye — slash across the eye */
        <svg width={14} height={14} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.58 5.56C2.95 6.25 2.52 7 2.26 7.5C2.58 8.15 3.15 9.04 3.97 9.76C4.93 10.63 6.12 11.21 7.5 11.21C8.1 11.21 8.66 11.08 9.16 10.86L10.1 11.8C9.35 12.2 8.48 12.43 7.5 12.43C4.33 12.43 2.26 9.43 1.62 8.05L1.5 7.78L1.62 7.51C1.97 6.78 2.56 5.82 3.42 4.94L3.58 5.56Z" fill={fillColor} style={{ transition: "fill 0.15s ease" }} />
          <path d="M7.5 3.57C10.67 3.57 12.74 6.57 13.38 7.95L13.5 8.22L13.38 8.49C13.04 9.19 12.47 10.13 11.62 11L10.78 10.16C11.43 9.47 11.86 8.73 12.12 8.22C11.8 7.57 11.22 6.68 10.4 5.96C9.44 5.09 8.25 4.5 6.87 4.5C6.28 4.5 5.73 4.62 5.24 4.84L4.3 3.9C5.04 3.51 5.9 3.29 6.87 3.29L7.5 3.57Z" fill={fillColor} style={{ transition: "fill 0.15s ease" }} />
          <path d="M6.48 8.46C6.54 8.52 6.61 8.58 6.68 8.63L8.14 10.09C7.93 10.14 7.72 10.17 7.5 10.17C5.96 10.17 4.72 8.93 4.72 7.39C4.72 7.14 4.75 6.9 4.81 6.67L6.48 8.46Z" fill={fillColor} style={{ transition: "fill 0.15s ease" }} />
          <path d="M7.5 5.61C9.04 5.61 10.28 6.85 10.28 8.39C10.28 8.63 10.25 8.87 10.2 9.09L7.07 5.66C7.21 5.63 7.35 5.61 7.5 5.61Z" fill={fillColor} style={{ transition: "fill 0.15s ease" }} />
          <path d="M2.59 1.5L1.59 2.5L12.59 13.5L13.59 12.5L2.59 1.5Z" fill={fillColor} style={{ transition: "fill 0.15s ease" }} />
        </svg>
      )}
    </button>
  );
}

function DSTextareaStatic({
  status = "default",
  title,
  showInfoIcon = false,
  value = "",
  placeholder = "Placeholder",
  charCount = "0/800",
  showCounter = true,
  hint,
  error,
}: {
  status?: TextareaStatus;
  title?: string;
  showInfoIcon?: boolean;
  value?: string;
  placeholder?: string;
  charCount?: string;
  showCounter?: boolean;
  hint?: string;
  error?: string;
}) {
  const isError = status === "error";
  const isDisabled = status === "disabled";
  const isFocus = status === "focus";

  const bgColor = isDisabled ? "var(--ds-interactive-03)" : "var(--ds-interactive-01)";
  const borderColor = isError
    ? "var(--ds-t_error)"
    : isFocus
    ? "var(--ds-primary)"
    : "transparent";
  /* Placeholder color: #585859 = var(--ds-t_placeholder) per SVG */
  const textColor = isDisabled ? "var(--ds-t_third)" : value ? "var(--ds-t_primay)" : "var(--ds-t_placeholder)";

  return (
    <div style={{ width: "100%", maxWidth: 345 }}>
      {/* Title row — color: #7A7A7B = var(--ds-t_third) per SVG */}
      {title && (
        <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "10px" }}>
          <span style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-caption1)",
            lineHeight: "var(--line-height-caption1)",
            fontWeight: "var(--font-weight-normal)",
            color: "var(--ds-t_third)",
          }}>
            {title}
          </span>
          {showInfoIcon && <TextareaInfoIcon />}
        </div>
      )}

      {/* Textarea box — 1:1 from SVG (345×101, rx=12) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 101,
          borderRadius: 12,
          background: bgColor,
          border: `1px solid ${borderColor}`,
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {/* Content / Placeholder text — padding top=17, left=13 from SVG */}
        <span
          style={{
            position: "absolute",
            top: 17,
            left: 13,
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-body2)",
            lineHeight: "var(--line-height-body2)",
            fontWeight: "var(--font-weight-normal)",
            color: textColor,
          }}
        >
          {value || placeholder}
        </span>

        {/* Character counter + eye icon — color: #CACACB = var(--ds-t_secondary), bottom=12, right=15 per SVG */}
        {showCounter && (
          <div
            style={{
              position: "absolute",
              bottom: 12,
              right: 15,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-caption1)",
                lineHeight: "var(--line-height-caption1)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--ds-t_secondary)",
              }}
            >
              {charCount}
            </span>
            <TextareaEyeIcon />
          </div>
        )}
      </div>

      {/* Hint / Error text below */}
      {(error || hint) && (
        <p
          style={{
            margin: "4px 0 0",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-caption1)",
            lineHeight: "var(--line-height-caption1)",
            fontWeight: "var(--font-weight-normal)",
            color: error ? "var(--ds-t_error)" : "var(--ds-t_third)",
          }}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}

/* ─── DS Textarea ───────────────────────────────────────────────── */
function DSTextarea({ label, placeholder, rows = 3 }: { label?: string; placeholder?: string; rows?: number }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const max = 200;
  return (
    <div style={{ width: "100%" }}>
      {label && (
        <label
          style={{
            display: "block",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-label)",
            fontWeight: "var(--font-weight-medium)",
            color: "var(--foreground)",
            marginBottom: "6px",
          }}
        >
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        placeholder={placeholder}
        value={value}
        maxLength={max}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          background: "var(--ds-interactive-01)",
          border: `1px solid ${focused ? "var(--ds-primary)" : "transparent"}`,
          borderRadius: "16px",
          padding: "12px",
          resize: "vertical",
          outline: "none",
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-base)",
          fontWeight: "var(--font-weight-normal)",
          color: "var(--foreground)",
          transition: "border-color 0.15s ease",
          boxSizing: "border-box",
        }}
      />
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "4px" }}>
        <span style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)" }}>
          {value.length}/{max}
        </span>
      </div>
    </div>
  );
}

/* ─── DS Textarea Interactive (for preview panel) ───────────────── */
function DSTextareaInteractive({
  title,
  showInfoIcon = false,
  showCounter = true,
  disabled = false,
  hint,
  error,
}: {
  title?: string;
  showInfoIcon?: boolean;
  showCounter?: boolean;
  disabled?: boolean;
  hint?: string;
  error?: string;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const [masked, setMasked] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const max = 800;

  const borderColor = error
    ? "var(--ds-t_error)"
    : focused
    ? "var(--ds-primary)"
    : "transparent";

  /* Counter row height: ~30px (12px bottom + 18px line-height) */
  const counterRowHeight = showCounter ? 30 : 0;

  /* Ensure keyboard shortcuts (Cmd/Ctrl+A, Cmd/Ctrl+C, etc.) work natively */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.metaKey || e.ctrlKey) {
      e.stopPropagation();
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: 345 }}>
      {/* Title row — color: #7A7A7B = var(--ds-t_third) per SVG */}
      {title && (
        <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "10px" }}>
          <span style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-caption1)",
            lineHeight: "var(--line-height-caption1)",
            fontWeight: "var(--font-weight-normal)",
            color: "var(--ds-t_third)",
          }}>
            {title}
          </span>
          {showInfoIcon && <TextareaInfoIcon />}
        </div>
      )}

      {/* Composite textarea container — outer box holds bg/border/radius, inner textarea scrolls */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxHeight: 142,
          background: disabled ? "var(--ds-interactive-03)" : "var(--ds-interactive-01)",
          border: `1px solid ${borderColor}`,
          borderRadius: 12,
          boxSizing: "border-box",
          transition: "border-color 0.15s ease",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Scrolling textarea — no bg/border, fills the available space above the counter */}
        <textarea
          ref={textareaRef}
          className="ds-scrollbar-module"
          rows={4}
          placeholder="Placeholder"
          value={value}
          maxLength={max}
          disabled={disabled}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            flex: 1,
            minHeight: 0,
            maxHeight: showCounter ? 142 - counterRowHeight - 2 : 140, /* minus border 2px */
            background: "transparent",
            border: "none",
            borderRadius: 0,
            padding: "17px 13px 4px",
            resize: "none",
            outline: "none",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-body2)",
            lineHeight: "var(--line-height-body2)",
            fontWeight: "var(--font-weight-normal)",
            color: disabled ? "var(--ds-t_third)" : "var(--ds-t_primay)",
            boxSizing: "border-box",
            overflowY: "auto",
            cursor: disabled ? "not-allowed" : "text",
            userSelect: "text",
            WebkitUserSelect: "text",
            WebkitTextSecurity: masked ? "disc" : "none",
          } as React.CSSProperties}
        />

        {/* Counter + eye icon — pinned at bottom, outside scroll area */}
        {showCounter && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "8px",
              padding: "4px 15px 12px",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-caption1)",
                lineHeight: "var(--line-height-caption1)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--ds-t_secondary)",
              }}
            >
              {value.length}/{max}
            </span>
            <TextareaEyeIconInteractive isOpen={!masked} onClick={() => setMasked(m => !m)} />
          </div>
        )}
      </div>

      {/* Hint / Error text below */}
      {(error || hint) && (
        <p
          style={{
            margin: "4px 0 0",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-caption1)",
            lineHeight: "var(--line-height-caption1)",
            fontWeight: "var(--font-weight-normal)",
            color: error ? "var(--ds-t_error)" : "var(--ds-t_third)",
          }}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}

/* ─── DS Toggle / Switch ──────────��─────────────────────────────── */
export function DSSwitch({
  checked,
  onChange,
  label,
  disabled = false,
  size = 'regular',
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: 'small' | 'regular';
}) {
  const isSmall = size === 'small';
  const w       = isSmall ? 28 : 34;
  const h       = isSmall ? 16 : 20;
  const knobSz  = isSmall ? 10 : 14;
  const travel  = isSmall ? 12 : 14;

  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        userSelect: 'none',
      }}
    >
      <div
        onClick={() => !disabled && onChange(!checked)}
        style={{
          width: w,
          height: h,
          borderRadius: 14,
          border: `1px solid ${checked ? 'var(--switch-on)' : 'var(--switch-off)'}`,
          position: 'relative',
          boxSizing: 'border-box',
          flexShrink: 0,
          transition: 'border-color 0.15s ease',
        }}
      >
        <motion.div
          animate={{ x: checked ? travel : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          style={{
            position: 'absolute',
            width: knobSz,
            height: knobSz,
            borderRadius: '50%',
            background: checked ? 'var(--switch-on)' : 'var(--switch-off)',
            top: '50%',
            left: 2,
            marginTop: -(knobSz / 2),
            transition: 'background-color 0.15s ease',
          }}
        />
      </div>
      {label && (
        <span style={{ fontFamily: 'var(--font-family)', fontSize: 'var(--text-label)', color: 'var(--foreground)' }}>
          {label}
        </span>
      )}
    </label>
  );
}

/* ─── DS Select — 1:1 from logo-60.svg ───────────────────���──────── */
type SelectSize = "large" | "middle" | "small" | "xsmall";
type SelectType = "text" | "icon-text" | "function" | "group";

/* 1:1 from icon-21.svg — Large: rect 343×56 rx=16, Small: rect 342×40 rx=8, Middle: in-between */
const selectSizeCfg: Record<SelectSize, { height: number; radius: number; paddingX: number; fontSize: string; lineHeight: string; chevW: number; chevH: number }> = {
  large:  { height: 56, radius: 16, paddingX: 12, fontSize: "var(--text-base)", lineHeight: "var(--line-height-body1)", chevW: 12, chevH: 6 },
  middle: { height: 48, radius: 12, paddingX: 12, fontSize: "var(--text-base)", lineHeight: "var(--line-height-body1)", chevW: 12, chevH: 6 },
  small:  { height: 40, radius: 8,  paddingX: 12, fontSize: "var(--text-label)", lineHeight: "var(--line-height-body2)", chevW: 10, chevH: 5 },
  xsmall: { height: 32, radius: 8,  paddingX: 12, fontSize: "var(--text-label)", lineHeight: "var(--line-height-body2)", chevW: 9, chevH: 4.5 },
};

function SelectChevron({ w = 12, h = 6, isOpen = false, disabled = false }: { w?: number; h?: number; isOpen?: boolean, disabled?: boolean }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, transition: "transform 0.2s ease", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
      <path d={`M${w / 2} ${h}L0 0L${w} 0L${w / 2} ${h}Z`} fill={disabled ? "var(--ds-t_disabled)" : "var(--ds-t_third)"} />
    </svg>
  );
}

/* 1:1 from bitcoin-logo.svg — Bitcoin circle icon, scalable */
function OptionCircleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="12" fill="#F7931A" />
      <path d="M15.17 10.84C15.32 9.85 14.56 9.32 13.52 8.96L13.86 7.62L13.03 7.42L12.7 8.73C12.49 8.68 12.27 8.63 12.05 8.58L12.38 7.27L11.55 7.06L11.21 8.4C11.03 8.36 10.85 8.32 10.68 8.28L10.68 8.27L9.55 8L9.33 8.87C9.33 8.87 9.94 9.01 9.93 9.02C10.26 9.1 10.32 9.32 10.31 9.49L9.93 10.99C9.95 11 9.98 11.01 10.01 11.02C9.98 11.01 9.95 11 9.92 11L9.39 13.13C9.35 13.23 9.24 13.38 9.01 13.32C9.02 13.34 8.41 13.18 8.41 13.18L8 14.12L9.07 14.39C9.27 14.44 9.46 14.49 9.66 14.54L9.32 15.89L10.15 16.1L10.49 14.75C10.71 14.81 10.93 14.87 11.14 14.92L10.8 16.26L11.63 16.47L11.97 15.13C13.37 15.39 14.42 15.28 14.87 14.02C15.22 13.01 14.85 12.42 14.12 12.04C14.66 11.91 15.06 11.56 15.17 10.84ZM13.29 13.47C13.04 14.49 11.32 13.94 10.76 13.8L11.21 11.99C11.77 12.13 13.55 12.4 13.29 13.47ZM13.54 10.82C13.31 11.75 11.88 11.28 11.41 11.16L11.82 9.52C12.29 9.64 13.78 9.86 13.54 10.82Z" fill="white" />
    </svg>
  );
}

function CoinSelectIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <circle cx="10" cy="10" r="10" fill="#F0B90B"/>
      <path d="M6.4372 5.3971L9.9597 3.3467L13.4822 5.3971L12.1872 6.1546L9.9597 4.8616L7.7322 6.1546L6.4372 5.3971ZM13.4822 7.983L12.1872 7.2255L9.9597 8.5184L7.7322 7.2255L6.4372 7.983V9.4979L8.6647 10.7909V13.3767L9.9597 14.1342L11.2548 13.3767V10.7909L13.4822 9.4979V7.983ZM13.4822 12.0838V10.5688L12.1872 11.3263V12.8413L13.4822 12.0838ZM14.4017 12.6192L12.1742 13.9122V15.4271L15.6968 13.3767V9.2759L14.4017 10.0334V12.6192ZM13.1067 6.69L14.4017 7.4475V8.9625L15.6968 8.205V6.69L14.4017 5.9326L13.1067 6.69ZM8.6647 14.4607V15.9757L9.9597 16.7331L11.2548 15.9757V14.4607L9.9597 15.2182L8.6647 14.4607ZM6.4372 12.0838L7.7322 12.8413V11.3263L6.4372 10.5688V12.0838ZM8.6647 6.69L9.9597 7.4475L11.2548 6.69L9.9597 5.9326L8.6647 6.69ZM5.5177 7.4475L6.8127 6.69L5.5177 5.9326L4.2227 6.69V8.205L5.5177 8.9625V7.4475ZM5.5177 10.0334L4.2227 9.2759V13.3767L7.7452 15.4271V13.9122L5.5177 12.6192V10.0334Z" fill="white"/>
    </svg>
  );
}

function SelectSearchIcon({ size = 16, color }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M13.362 7.183C13.362 3.954 10.745 1.337 7.516 1.337C4.287 1.337 1.67 3.954 1.67 7.183C1.67 10.411 4.287 13.029 7.516 13.029V14.699C3.365 14.699 0 11.334 0 7.183C0 3.032 3.365 -0.333 7.516 -0.333C11.667 -0.333 15.032 3.032 15.032 7.183C15.032 11.334 11.667 14.699 7.516 14.699V13.029C10.745 13.029 13.362 10.411 13.362 7.183Z" fill={color || "var(--ds-t_third)"} />
      <path d="M11.942 12.79L13.123 11.609L16.667 15.152L15.486 16.333L11.942 12.79Z" fill={color || "var(--ds-t_third)"} />
    </svg>
  );
}

/** Close/X button matching DSSearchBar CloseButton — hover changes color only */
function DropdownCloseButton({ size = 10, onClick }: { size?: number; onClick?: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M13.303 14.6L1.518 2.815L2.696 1.637L14.481 13.422L13.303 14.6Z" fill={hovered ? "var(--ds-t_primay)" : "var(--ds-t_third)"} style={{ transition: "fill 0.15s ease" }} />
        <path fillRule="evenodd" clipRule="evenodd" d="M1.518 13.422L13.303 1.637L14.481 2.815L2.696 14.6L1.518 13.422Z" fill={hovered ? "var(--ds-t_primay)" : "var(--ds-t_third)"} style={{ transition: "fill 0.15s ease" }} />
      </svg>
    </div>
  );
}

/** Dropdown search bar — matches DSSearchBar component style (height 32px inside dropdown, rx=8, same icons/colors) */
function DropdownSearchBar({ search, onSearchChange, autoFocus = false }: { search: string; onSearchChange: (v: string) => void; autoFocus?: boolean }) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const hasValue = search.length > 0;
  const showBorder = isFocused || (isHovered && !hasValue);
  const showClear = isFocused || hasValue;

  return (
    <div style={{ padding: "8px 12px", borderBottom: "1px solid var(--ds-line)" }}>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => inputRef.current?.focus()}
        style={{
          display: "flex",
          alignItems: "center",
          height: "32px",
          borderRadius: "8px",
          background: "var(--ds-interactive-01)",
          border: showBorder ? "1px solid var(--ds-primary)" : "1px solid transparent",
          boxSizing: "border-box",
          paddingLeft: "12px",
          paddingRight: "12px",
          gap: "4px",
          transition: "border-color 0.15s ease",
          width: "100%",
          cursor: "text",
        }}
      >
        <SelectSearchIcon size={13} />
        <input
          ref={inputRef}
          autoFocus={autoFocus}
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-normal)",
            fontSize: "var(--text-label)",
            lineHeight: "21px",
            color: "var(--ds-t_primay)",
            padding: 0,
          }}
        />
        {showClear && (
          <DropdownCloseButton size={9} onClick={() => { onSearchChange(""); inputRef.current?.focus(); }} />
        )}
      </div>
    </div>
  );
}

function SelectCheckIcon() {
  return (<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}><rect width="16" height="16" rx="4" fill="var(--ds-primary)" /><path d="M4 8L7 11L12 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>);
}

function SelectUncheckIcon() {
  return (<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}><rect x="0.5" y="0.5" width="15" height="15" rx="3.5" stroke="var(--ds-t_third)" /></svg>);
}

interface SelectOption { label: string; value?: string; description?: string; group?: string; badge?: string; disabled?: boolean }

/* ── Dropdown row types — from design spec image ── */
type DropdownRowType = "single-16" | "single-14" | "single-12" | "sub-levels" | "with-icon";

/* Dropdown row size configs — 1:1 from SVG spec */
const dropdownRowCfg: Record<DropdownRowType, { fontSize: string; lineHeight: string; rowPadY: number; iconSize: number }> = {
  "single-16": { fontSize: "var(--text-base)", lineHeight: "var(--line-height-body1)", rowPadY: 10, iconSize: 20 },
  "single-14": { fontSize: "var(--text-label)", lineHeight: "var(--line-height-body2)", rowPadY: 8, iconSize: 16 },
  "single-12": { fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", rowPadY: 8, iconSize: 14 },
  "sub-levels": { fontSize: "var(--text-label)", lineHeight: "var(--line-height-body2)", rowPadY: 10, iconSize: 16 },
  "with-icon": { fontSize: "var(--text-label)", lineHeight: "var(--line-height-body2)", rowPadY: 8, iconSize: 16 },
};

const dropdownRowLabels: { type: DropdownRowType; label: string }[] = [
  { type: "single-16", label: "Single 16px" },
  { type: "single-14", label: "Single 14px" },
  { type: "single-12", label: "Single 12px" },
  { type: "sub-levels", label: "Sub-levels 14px" },
  { type: "with-icon", label: "With icon 14px" },
];

function SelectItem({ opt, selectType, isSelected, onSelect, dropdownRow = "single-14" }: { opt: SelectOption; selectType: SelectType; isSelected: boolean; onSelect: (l: string) => void; dropdownRow?: DropdownRowType }) {
  const [hov, setHov] = useState(false);
  const rcfg = dropdownRowCfg[dropdownRow];
  const isDisabled = opt.disabled;
  const isSubLevels = dropdownRow === "sub-levels";
  const isWithIcon = dropdownRow === "with-icon";

  /* 1:1 from bitcoin-logo.svg states:
     Default: transparent bg, label=#CACACB (--ds-t_secondary), value=#7A7A7B (--ds-t_third)
     Hover: #1D1D1E bg (--ds-interactive-02), subtle
     Selected: #1D1D1E bg, label=white (--ds-t_primay), checkmark in --ds-t_warning or primary
     Disabled: #2C2C2D bg, opacity 0.1 */
  const labelColor = isDisabled ? "var(--ds-t_disabled)" : isSelected ? "var(--ds-t_primay)" : "var(--ds-t_secondary)";
  const descColor = isDisabled ? "var(--ds-t_disabled)" : "var(--ds-t_third)";
  const bgColor = isDisabled ? "var(--ds-interactive-disabled)" : hov || isSelected ? "var(--ds-interactive-02)" : "transparent";
  const rowOpacity = isDisabled ? 0.4 : 1;

  const showCheckbox = selectType === "icon-text" || selectType === "function" || isSubLevels;
  const showIcon = selectType === "icon-text" || isWithIcon;
  const showChevron = isWithIcon;
  const showValue = (selectType === "text" || selectType === "group") && !isSubLevels && !isWithIcon;
  const showCheckmark = selectType === "text" && isSelected && !isSubLevels && !isWithIcon;

  return (
    <div onClick={() => !isDisabled && onSelect(opt.label)} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: "8px",
        padding: `${rcfg.rowPadY}px 12px`,
        cursor: isDisabled ? "not-allowed" : "pointer",
        background: bgColor,
        borderBottom: isSubLevels ? "1px solid var(--ds-line)" : "none",
        transition: "background 0.1s ease",
        opacity: rowOpacity,
      }}>
      {showCheckbox && (isSelected ? <SelectCheckIcon /> : <SelectUncheckIcon />)}
      {showIcon && <OptionCircleIcon size={rcfg.iconSize} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ fontFamily: "var(--font-family)", fontWeight: isSelected ? "var(--font-weight-medium)" : "var(--font-weight-normal)", fontSize: rcfg.fontSize, lineHeight: rcfg.lineHeight, color: labelColor }}>{opt.label}</span>
          {opt.badge && (
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: "var(--ds-t_third)", background: "var(--ds-interactive-01)", borderRadius: "4px", padding: "0 4px" }}>{opt.badge}</span>
          )}
          {!isSubLevels && opt.description && (
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: rcfg.fontSize, lineHeight: rcfg.lineHeight, color: descColor, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{opt.description}</span>
          )}
        </div>
        {isSubLevels && opt.description && (
          <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: descColor, display: "block", marginTop: "2px" }}>{opt.description}</span>
        )}
      </div>
      {showValue && opt.value && (
        <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: rcfg.fontSize, lineHeight: rcfg.lineHeight, color: labelColor, flexShrink: 0 }}>{opt.value}</span>
      )}
      {showCheckmark && (
        /* 1:1 from bitcoin-logo.svg checkmark — filled paths, color var(--ds-primary) = #F4D9BB */
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
          <path d="M8.473 0.072L10 1.614L3.73 7.929L2.229 6.4L8.473 0.072Z" fill="var(--ds-primary)" />
          <path d="M0 4.14L1.527 2.597L4.924 6.044L3.397 7.586L0 4.14Z" fill="var(--ds-primary)" />
        </svg>
      )}
      {showChevron && (
        <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}><path d="M1 1L5 5L1 9" stroke="var(--ds-t_third)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      )}
    </div>
  );
}

/** Hook to detect mobile (H5 / App) viewport */
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < breakpoint : false);
  React.useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [breakpoint]);
  return isMobile;
}

export type SelectBoxVariant = "default" | "coin" | "central" | "text" | "icon";

export function DSSelectTrigger({
  variant = "default",
  size = "large",
  isOpen = false,
  isDisabled = false,
  label = "Placeholder",
  isPlaceholder = true,
  icon,
  onClick,
  forceHover = false,
  forceSelected = false,
}: {
  variant?: SelectBoxVariant;
  size?: SelectSize;
  isOpen?: boolean;
  isDisabled?: boolean;
  label?: string;
  isPlaceholder?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
  forceHover?: boolean;
  forceSelected?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const baseCfg = selectSizeCfg[size];
  const cfg = variant === "coin" && size === "small" ? { ...baseCfg, height: 37 } : baseCfg;

  const _isHovered = hovered || forceHover;
  const _isSelected = forceSelected || !isPlaceholder;
  const _isOpen = isOpen || forceHover; // Hover state in Figma also shows arrow up

  // Colors
  const borderColor = _isOpen ? "var(--ds-primary)" : _isHovered && !isDisabled ? "var(--ds-primary)" : "transparent";
  const bgColor = isDisabled ? "var(--ds-interactive-disabled)" : "var(--ds-interactive-01)";
  const textColor = isDisabled ? "var(--ds-t_disabled)" : _isSelected ? "var(--ds-t_primay)" : "var(--ds-t_placeholder)";

  
  if (variant === "coin") {
    // 币种选择框 (Coin Select) from icon-23.svg: Full width like default, with coin icon.
    // Default: var(--ds-interactive-01) bg, transparent border
    // Hover: var(--ds-interactive-01) bg, var(--ds-primary) border
    // Disabled: var(--ds-interactive-disabled) bg, opacity 0.5 on content
    const coinBg = isDisabled ? "var(--ds-interactive-disabled)" : "var(--ds-interactive-01)";
    const coinBorder = _isOpen || (_isHovered && !isDisabled) ? "var(--ds-primary)" : "transparent";
    
    return (
      <div onClick={isDisabled ? undefined : onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{
          boxSizing: "border-box", display: "flex", alignItems: "center", padding: `0 ${cfg.paddingX}px`, gap: "8px",
          width: "100%", height: `${cfg.height}px`, background: coinBg, border: `1px solid ${coinBorder}`, borderRadius: `${cfg.radius}px`,
          cursor: isDisabled ? "not-allowed" : "pointer", transition: "border-color 0.15s ease"
        }}>
        <div style={{ display: "flex", alignItems: "center", gap: "9px", flex: 1, opacity: isDisabled ? 0.5 : 1 }}>
          {icon || <CoinSelectIcon size={20} />}
          <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: cfg.fontSize, lineHeight: cfg.lineHeight, color: "var(--ds-t_primay)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label === "Placeholder" ? "BNB" : label}</span>
        </div>
        <div style={{ opacity: isDisabled ? 0.5 : 1 }}>
          <SelectChevron w={cfg.chevW} h={cfg.chevH} isOpen={_isOpen} disabled={isDisabled} />
        </div>
      </div>
    );
  }

  if (variant === "text") {
    // Text Select: Just text and chevron, no border or background.
    const textCol = isDisabled ? "var(--ds-t_third)" : _isHovered || _isOpen ? "var(--ds-t_primay)" : "var(--ds-t_secondary)";
    return (
      <div onClick={isDisabled ? undefined : onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{
          display: "inline-flex", alignItems: "center", gap: "6px", height: `${cfg.height}px`,
          cursor: isDisabled ? "not-allowed" : "pointer", transition: "all 0.15s ease",
        }}>
        <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: cfg.fontSize, color: textCol }}>{label}</span>
        <SelectChevron w={cfg.chevW} h={cfg.chevH} isOpen={_isOpen} disabled={isDisabled} />
      </div>
    );
  }

  if (variant === "central") {
    // Central Select: Text centered. Bordered like default, but text aligns center.
    return (
      <div onClick={isDisabled ? undefined : onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{
          boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: `0 ${cfg.paddingX}px`, gap: "8px",
          width: "100%", height: `${cfg.height}px`, background: bgColor, border: `1px solid ${borderColor}`, borderRadius: `${cfg.radius}px`,
          cursor: isDisabled ? "not-allowed" : "pointer", transition: "border-color 0.15s ease"
        }}>
        <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: cfg.fontSize, lineHeight: cfg.lineHeight, color: textColor, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "center" }}>{label}</span>
        <SelectChevron w={cfg.chevW} h={cfg.chevH} isOpen={_isOpen} disabled={isDisabled} />
      </div>
    );
  }

  if (variant === "icon") {
    // Icon Select: Icon only + Chevron, square or rounded box? Usually same as default but no text.
    return (
      <div onClick={isDisabled ? undefined : onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{
          boxSizing: "border-box", display: "inline-flex", alignItems: "center", justifyContent: "center", padding: `0 ${cfg.paddingX}px`, gap: "8px",
          height: `${cfg.height}px`, background: bgColor, border: `1px solid ${borderColor}`, borderRadius: `${cfg.radius}px`,
          cursor: isDisabled ? "not-allowed" : "pointer", transition: "border-color 0.15s ease"
        }}>
        {icon || <OptionCircleIcon size={20} />}
        <SelectChevron w={cfg.chevW} h={cfg.chevH} isOpen={_isOpen} disabled={isDisabled} />
      </div>
    );
  }

  // default
  return (
    <div onClick={isDisabled ? undefined : onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        boxSizing: "border-box", display: "flex", alignItems: "center", padding: `0 ${cfg.paddingX}px`, gap: "8px",
        width: "100%", height: `${cfg.height}px`, background: bgColor, border: `1px solid ${borderColor}`, borderRadius: `${cfg.radius}px`,
        cursor: isDisabled ? "not-allowed" : "pointer", transition: "border-color 0.15s ease"
      }}>
      <span style={{ flex: 1, fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: cfg.fontSize, lineHeight: cfg.lineHeight, color: textColor, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
      <SelectChevron w={cfg.chevW} h={cfg.chevH} isOpen={_isOpen} disabled={isDisabled} />
    </div>
  );
}

function StatefulSelectTrigger(props: { variant: SelectBoxVariant, size: SelectSize, label?: string, icon?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ maxWidth: "240px" }}>
      <DSSelectTrigger {...props} isOpen={open} onClick={() => setOpen(!open)} />
    </div>
  );
}

function DSSelect({ variant = "default", size = "large", selectType = "text", title, showInfoIcon = false, placeholder = "Placeholder", options, disabled = false, showSearch = false, defaultOpen = false, forceMode = "auto", dropdownRow = "single-14", showDropdownTitle = false }: {
  variant?: SelectBoxVariant; size?: SelectSize; selectType?: SelectType; title?: string; showInfoIcon?: boolean; placeholder?: string; options: SelectOption[]; disabled?: boolean; showSearch?: boolean; defaultOpen?: boolean; forceMode?: SelectForceMode; dropdownRow?: DropdownRowType; showDropdownTitle?: boolean;
}) {
  const baseCfg = selectSizeCfg[size];
  const cfg = variant === "coin" && size === "small" ? { ...baseCfg, height: 37 } : baseCfg;
  const [open, setOpen] = useState(defaultOpen);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const [search, setSearch] = useState("");

  /* Keep dropdown open in showcase mode (defaultOpen) even after prop changes */
  React.useEffect(() => {
    if (defaultOpen) setOpen(true);
  }, [defaultOpen, size, selectType, showSearch, showDropdownTitle, dropdownRow]);

  /* Reset selection when type changes to avoid stale state */
  React.useEffect(() => {
    setSelected(null);
    setSearch("");
  }, [selectType]);
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLDivElement>(null);
  const autoMobile = useIsMobile();
  const isMobile = forceMode === "mobile" ? true : forceMode === "web" ? false : autoMobile;

  React.useEffect(() => {
    if (!open || defaultOpen) return;
    const handler = (e: MouseEvent) => { if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, defaultOpen]);

  /* Lock body scroll on mobile when open — only in auto mode */
  React.useEffect(() => {
    if (forceMode !== "auto" || !isMobile || !open) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [isMobile, open, forceMode]);

  const borderColor = open ? "var(--ds-primary)" : hovered && !disabled ? "var(--ds-primary)" : "transparent";
  const bgColor = disabled ? "var(--ds-interactive-disabled)" : "var(--ds-interactive-01)";
  const textColor = selected ? "var(--ds-t_primay)" : "var(--ds-t_placeholder)";
  const displayLabel = selected ? options.find(o => o.label === selected)?.label ?? selected : placeholder;
  const filteredOptions = search ? options.filter(o => o.label.toLowerCase().includes(search.toLowerCase())) : options;

  const groups: Record<string, SelectOption[]> = {};
  if (selectType === "group") { filteredOptions.forEach(o => { const g = o.group || "Other"; if (!groups[g]) groups[g] = []; groups[g].push(o); }); }

  const handleSelect = (label: string) => { setSelected(prev => prev === label && defaultOpen ? null : label); if (!defaultOpen) { setOpen(false); setSearch(""); } };

  /* Shared dropdown content */
  const dropdownContent = (
    <>
      {showSearch && (
        <DropdownSearchBar search={search} onSearchChange={setSearch} autoFocus={!isMobile} />
      )}
      <div className="ds-scrollbar-module" style={{ overflowY: "auto", flex: 1 }}>
        {selectType === "group" ? (
          Object.entries(groups).map(([gn, gi]) => (
            <div key={gn}>
              <div style={{ padding: "8px 12px 4px", fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: "var(--ds-t_third)" }}>{gn}</div>
              {gi.map(opt => <SelectItem key={opt.label} opt={opt} selectType={selectType} isSelected={selected === opt.label} onSelect={handleSelect} dropdownRow={dropdownRow} />)}
            </div>
          ))
        ) : (
          filteredOptions.map(opt => <SelectItem key={opt.label} opt={opt} selectType={selectType} isSelected={selected === opt.label} onSelect={handleSelect} dropdownRow={dropdownRow} />)
        )}
      </div>
    </>
  );

  return (
    <div ref={wrapRef} style={{ position: "relative", width: "100%", ...(forceMode === "mobile" ? { height: "100%" } : {}) }}>
      {/* Trigger area — padded when inside phone frame (forceMode=mobile) */}
      <div style={forceMode === "mobile" ? { padding: "20px 20px 0" } : undefined}>
        {title && <DSLabel title={title} showInfoIcon={showInfoIcon} size={size === "large" ? "large" : size === "middle" ? "middle" : "small"} />}

        {/* Trigger box */}
        <div ref={triggerRef} style={{ marginTop: title ? "4px" : 0 }}>
          <DSSelectTrigger 
            variant={variant}
            size={size}
            isOpen={open}
            isDisabled={disabled}
            label={displayLabel}
            isPlaceholder={!selected}
            onClick={() => !disabled && (defaultOpen ? setOpen(true) : setOpen(!open))}
          />
        </div>
      </div>

      {/* Desktop dropdown — positioned 4px below trigger, same width, animated */}
      {open && !isMobile && (
        <div
          className="ds-scrollbar-module"
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            width: "100%",
            minWidth: "59px",
            zIndex: 100,
            background: "var(--ds-interactive-bg)",
            borderRadius: "12px",
            border: "1px solid var(--ds-line)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.03)",
            overflow: "hidden",
            maxHeight: "629px",
            display: "flex",
            flexDirection: "column",
            animation: "none",
            transformOrigin: "top center",
          }}>
          {/* Web dropdown title row — 1:1 from SVG: "MODAL TITLE" in #585859, X close right */}
          {showDropdownTitle && (
            <div style={{ padding: "12px 12px 8px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: "var(--ds-t_placeholder)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Modal Title</span>
              <div onClick={(e) => { e.stopPropagation(); if (!defaultOpen) { setOpen(false); setSearch(""); } }} style={{ cursor: "pointer", display: "flex", alignItems: "center", color: "var(--ds-t_third)" }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M5.293 6L0.99 10.303L1.697 11.01L6 6.707L10.303 11.01L11.01 10.303L6.707 6L11.01 1.697L10.303 0.99L6 5.293L1.697 0.99L0.99 1.697L5.293 6Z" fill="currentColor" />
                </svg>
              </div>
            </div>
          )}
          {dropdownContent}
        </div>
      )}

      {/* Mobile action sheet — slides up from bottom */}
      {open && isMobile && (
        <>
          {/* Backdrop — only real fixed overlay in auto mode */}
          {forceMode === "auto" && (
            <div onClick={() => { setOpen(false); setSearch(""); }} style={{ position: "fixed", inset: 0, zIndex: 999, background: "rgba(0,0,0,0.5)", animation: "dsSelectFadeIn 0.2s ease-out" }} />
          )}
          {/* When forced mobile, render inline backdrop inside container */}
          {forceMode === "mobile" && (
            <div onClick={() => { if (!defaultOpen) { setOpen(false); setSearch(""); } }} style={{ position: "absolute", inset: 0, zIndex: 999, background: "rgba(0,0,0,0.5)", animation: "none" }} />
          )}
          {/* Sheet — 32px top radius matching SVG spec */}
          <div style={{
            position: forceMode === "mobile" ? "absolute" : "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1000,
            background: "var(--ds-interactive-bg)",
            borderRadius: "32px 32px 0 0",
            maxHeight: forceMode === "mobile" ? "57%" : "60vh",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow: "0 -8px 32px rgba(0,0,0,0.3)",
            animation: "none",
          }}>
            {/* Modal Title row — only shown when showDropdownTitle is true */}
            {showDropdownTitle && (
              <div style={{ padding: "28px 28px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-base)", lineHeight: "var(--line-height-body1)", color: "var(--ds-t_primay)" }}>Modal Title</span>
                <div onClick={() => { if (!defaultOpen) { setOpen(false); setSearch(""); } }} style={{ cursor: "pointer", display: "flex", alignItems: "center", color: "var(--ds-t_third)" }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M6.293 7L0.99 12.303L1.697 13.01L7 7.707L12.303 13.01L13.01 12.303L7.707 7L13.01 1.697L12.303 0.99L7 6.293L1.697 0.99L0.99 1.697L6.293 7Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
            )}
            {/* Content with horizontal padding matching title */}
            <div style={{ paddingLeft: "16px", paddingRight: "16px", display: "flex", flexDirection: "column", overflow: "hidden", flex: 1 }}>
              {dropdownContent}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Select Showcase (4 types) ───��──────────────────────────────── */
const selectTypeLabels: { type: SelectType; label: string }[] = [
  { type: "text", label: "01 Text only" },
  { type: "icon-text", label: "02 Icon+Text" },
  { type: "function", label: "03 Function" },
  { type: "group", label: "04 Group" },
];
const selectSizeLabels: { size: SelectSize; label: string }[] = [
  { size: "large", label: "Large (56px)" },
  { size: "middle", label: "Middle (48px)" },
  { size: "small", label: "Small (40px)" },
  { size: "xsmall", label: "XSmall (32px)" },
];

const textOptions: SelectOption[] = [
  { label: "Option1", value: "124", description: "Describe", badge: "10x" },
  { label: "Option2", value: "Counter", description: "Describe" },
  { label: "Option3", value: "124", description: "Describe", badge: "10x" },
  { label: "Option4", value: "124", description: "Describe" },
  { label: "Option5", value: "124", description: "Describe", disabled: true },
];

const iconTextOptions: SelectOption[] = [
  { label: "Option1", description: "Describe", badge: "10x" },
  { label: "Option2", description: "Describe" },
  { label: "Option3", description: "Describe" },
  { label: "Option4", description: "Describe", disabled: true },
];

const functionOptions: SelectOption[] = [
  { label: "Option1", badge: "10x", description: "Execute your TPSL based on the crypto price" },
  { label: "Option2", badge: "5x", description: "Automate trading strategies with pre-set conditions" },
  { label: "Option3", description: "Monitor market trends for optimal entry points" },
  { label: "Option4", description: "Utilize alerts for price fluctuations and news updates", disabled: true },
];

const groupOptions: SelectOption[] = [
  { label: "Option1", value: "124", description: "Describe", group: "Group name" },
  { label: "Option2", value: "124", description: "Describe", group: "Group name" },
  { label: "Option3", value: "124", description: "Describe", group: "Group name" },
  { label: "Option4", value: "124", description: "Describe", group: "Group name", disabled: true },
  { label: "Option5", value: "124", description: "Describe", group: "Group name" },
  { label: "Option6", value: "124", description: "Describe", group: "Group name2" },
  { label: "Option7", value: "124", description: "Describe", group: "Group name2" },
  { label: "Option8", value: "124", description: "Describe", group: "Group name2" },
];

/**
 * Phone frame — 1:1 from phone-mockup.svg
 * SVG: 393×830 viewport, outer rect at (8.5, 0.5) w=376 h=813 with gradient stroke
 * Scaled down proportionally: 280px wide → scale = 280/393 ≈ 0.7125
 * Scaled height: 830 × 0.7125 ≈ 591px
 * Inner rect: scaled from (8.5,0.5) w376 h813 → margin ~6px, inner w=268, h=579
 */
function PhoneFrame({ children }: { children: React.ReactNode }) {
  // Proportional to SVG 393×830
  const frameW = 280;
  const frameH = Math.round(frameW * (830 / 393)); // ~591

  return (
    <div style={{
      width: `${frameW}px`,
      height: `${frameH}px`,
      position: "relative",
      flexShrink: 0,
    }}>
      {/* Gradient border — matches SVG linear gradient from top to bottom */}
      <div style={{
        position: "absolute",
        inset: 0,
        padding: "1px",
        background: "linear-gradient(180deg, var(--ds-line) 0%, var(--ds-lineSubtle) 50%, var(--ds-line) 100%)",
      }}>
        <div style={{
          width: "100%",
          height: "100%",
          background: "var(--background)",
        }} />
      </div>
      {/* Content — full area, relative for action sheet positioning */}
      <div style={{
        position: "absolute",
        inset: "1px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}>
        {/* Full area — no horizontal padding so action sheet extends edge-to-edge */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function SelectShowcase() {
  const [triggerType, setTriggerType] = useState<"default" | "coin" | "central" | "text" | "icon">("default");
  const [selStatus, setSelStatus] = useState<"default" | "hover" | "selected" | "disabled">("default");
  const [selType, setSelType] = useState<SelectType>("text");
  const [selSize, setSelSize] = useState<SelectSize>("middle");
  const [selSearch, setSelSearch] = useState(false);
  const [selTitle, setSelTitle] = useState(false);
  const [selDropdownRow, setSelDropdownRow] = useState<DropdownRowType>("single-14");

  const getOptions = (): SelectOption[] => {
    switch (selType) {
      case "text": return textOptions;
      case "icon-text": return iconTextOptions;
      case "function": return functionOptions;
      case "group": return groupOptions;
    }
  };

  const triggerTypeLabels = [
    { type: "default" as const, label: "Default" },
    { type: "coin" as const, label: "Coin Select" },
    { type: "central" as const, label: "Central Select" },
    { type: "text" as const, label: "Text Select" },
    { type: "icon" as const, label: "Icon Select" },
  ];

  /* No key-based remounting — all props update in place to avoid jitter */

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Compact control bar (Split into Left/Right) */}
      <div style={{ display: "flex", gap: "32px", padding: "20px", borderRadius: "12px", border: "1px solid var(--ds-line)", background: "var(--ds-interactive-bg)" }}>
        
        {/* Left: Select Filters */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: "var(--ds-t_primay)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Select Filters
          </div>

          {/* Trigger Type selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", flexShrink: 0, minWidth: "120px" }}>Type</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {triggerTypeLabels.map(({ type, label }) => (
                <OptionPill key={type} label={label} active={triggerType === type} onClick={() => {
                  setTriggerType(type);
                  if (type === "coin" && selSize === "xsmall") {
                    setSelSize("small");
                  }
                }} />
              ))}
            </div>
          </div>

          {/* Status selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", flexShrink: 0, minWidth: "120px" }}>Status</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <OptionPill label="Default" active={selStatus === "default"} onClick={() => setSelStatus("default")} />
              <OptionPill label="Hover" active={selStatus === "hover"} onClick={() => setSelStatus("hover")} />
              <OptionPill label="Selected" active={selStatus === "selected"} onClick={() => setSelStatus("selected")} />
              <OptionPill label="Disabled" active={selStatus === "disabled"} onClick={() => setSelStatus("disabled")} />
            </div>
          </div>
          
          {/* Size selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", flexShrink: 0, minWidth: "120px" }}>Select box size</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {selectSizeLabels.map(({ size, label }) => {
                if (triggerType === "coin" && size === "xsmall") return null;
                let displayLabel = label;
                if (triggerType === "coin" && size === "small") displayLabel = "Small (37px)";
                return (
                  <OptionPill key={size} label={displayLabel} active={selSize === size} onClick={() => setSelSize(size)} />
                );
              })}
            </div>
          </div>
        </div>

        {/* Vertical Divider */}
        <div style={{ width: "1px", background: "var(--ds-line)", alignSelf: "stretch" }} />

        {/* Right: Dropdown Filters */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: "var(--ds-t_primay)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Dropdown Filters
          </div>

          {/* Dropdown title selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", flexShrink: 0, minWidth: "120px" }}>Dropdown title</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <OptionPill label="No title" active={!selTitle} onClick={() => setSelTitle(false)} />
              <OptionPill label="Title" active={selTitle} onClick={() => setSelTitle(true)} />
            </div>
          </div>
          
          {/* Type selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", flexShrink: 0, minWidth: "120px" }}>Type</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {selectTypeLabels.map(({ type, label }) => (
                <OptionPill key={type} label={label} active={selType === type} onClick={() => setSelType(type)} />
              ))}
            </div>
          </div>

          {/* Dropdown row type selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", flexShrink: 0, minWidth: "120px" }}>Dropdown row</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {dropdownRowLabels.map(({ type, label }) => (
                <OptionPill key={type} label={label} active={selDropdownRow === type} onClick={() => setSelDropdownRow(type)} />
              ))}
            </div>
          </div>

          {/* Options selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", flexShrink: 0, minWidth: "120px" }}>Options</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <OptionPill label="Search" active={selSearch} onClick={() => setSelSearch(s => !s)} />
            </div>
          </div>
        </div>
      </div>

      {/* Preview — left Select Triggers, right Dropdown (Web & App) */}
      <div style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
        {/* Left: Select 5 states */}
        <div style={{ flex: "0 0 300px" }}>
          <div style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Select Triggers</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            
            {/* Based on selected triggerType and selStatus, render the appropriate Select Trigger with NO titles. */}
            <div>
              {triggerType === "default" && (
                <>
                  {selStatus === "default" && <DSSelectTrigger variant="default" size={selSize} label="Placeholder" />}
                  {selStatus === "hover" && <DSSelectTrigger variant="default" size={selSize} label="Placeholder" forceHover />}
                  {selStatus === "selected" && <DSSelectTrigger variant="default" size={selSize} label="Option" isPlaceholder={false} forceSelected />}
                  {selStatus === "disabled" && <DSSelectTrigger variant="default" size={selSize} label="Option" isPlaceholder={false} isDisabled />}
                </>
              )}

              {triggerType === "coin" && (
                <>
                  {selStatus === "default" && <StatefulSelectTrigger variant="coin" size={selSize} label="BNB" />}
                  {selStatus === "hover" && <DSSelectTrigger variant="coin" size={selSize} label="BNB" forceHover />}
                  {selStatus === "selected" && <DSSelectTrigger variant="coin" size={selSize} label="BNB" isPlaceholder={false} forceSelected />}
                  {selStatus === "disabled" && <DSSelectTrigger variant="coin" size={selSize} label="BNB" isPlaceholder={false} isDisabled />}
                </>
              )}

              {triggerType === "central" && (
                <>
                  {selStatus === "default" && <StatefulSelectTrigger variant="central" size={selSize} label="Central Select" />}
                  {selStatus === "hover" && <DSSelectTrigger variant="central" size={selSize} label="Central Select" forceHover />}
                  {selStatus === "selected" && <DSSelectTrigger variant="central" size={selSize} label="Central Select" isPlaceholder={false} forceSelected />}
                  {selStatus === "disabled" && <DSSelectTrigger variant="central" size={selSize} label="Central Select" isPlaceholder={false} isDisabled />}
                </>
              )}

              {triggerType === "text" && (
                <>
                  {selStatus === "default" && <StatefulSelectTrigger variant="text" size={selSize} label="Text Select" />}
                  {selStatus === "hover" && <DSSelectTrigger variant="text" size={selSize} label="Text Select" forceHover />}
                  {selStatus === "selected" && <DSSelectTrigger variant="text" size={selSize} label="Text Select" isPlaceholder={false} forceSelected />}
                  {selStatus === "disabled" && <DSSelectTrigger variant="text" size={selSize} label="Text Select" isPlaceholder={false} isDisabled />}
                </>
              )}

              {triggerType === "icon" && (
                <>
                  {selStatus === "default" && <StatefulSelectTrigger variant="icon" size={selSize} />}
                  {selStatus === "hover" && <DSSelectTrigger variant="icon" size={selSize} forceHover />}
                  {selStatus === "selected" && <DSSelectTrigger variant="icon" size={selSize} isPlaceholder={false} forceSelected />}
                  {selStatus === "disabled" && <DSSelectTrigger variant="icon" size={selSize} isPlaceholder={false} isDisabled />}
                </>
              )}
            </div>

          </div>
        </div>

        {/* Right: Dropdown Previews */}
        <div style={{ flex: 1, display: "flex", gap: "24px" }}>
          {/* Web Dropdown preview */}
          <div style={{ flex: 1, minWidth: 0, minHeight: "400px" }}>
            <div style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Dropdown (Web)</div>
            <div style={{ maxWidth: "420px" }}>
              <DSSelect
                variant="default"
                size={selSize}
                selectType={selType}
                placeholder="Placeholder"
                options={getOptions()}
                showSearch={selSearch}
                defaultOpen
                forceMode="web"
                dropdownRow={selDropdownRow}
                showDropdownTitle={selTitle}
              />
            </div>
          </div>

          {/* H5 & App Dropdown preview */}
          <div style={{ flexShrink: 0 }}>
            <div style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Dropdown (H5 & App)</div>
            <PhoneFrame>
              <DSSelect
                variant="default"
                size={selSize}
                selectType={selType}
                placeholder="Placeholder"
                options={getOptions()}
                showSearch={selSearch}
                defaultOpen
                forceMode="mobile"
                dropdownRow={selDropdownRow}
                showDropdownTitle={selTitle}
              />
            </PhoneFrame>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Form Section ──────────────────────────────────────────────── */
export function FormSection() {
  const [showPwd, setShowPwd] = useState(false);


  const [interactiveCheck, setInteractiveCheck] = useState(false);
  const [interactiveRadio, setInteractiveRadio] = useState(false);
  const [interactiveIndet, setInteractiveIndet] = useState<"on" | "off" | "indeterminate">("indeterminate");

  const [sliderEq, setSliderEq] = useState(0);
  const [sliderNonEq, setSliderNonEq] = useState(45);
  const [sliderCompleted, setSliderCompleted] = useState(100);
  const [sliderColor, setSliderColor] = useState(80);

  const [filterSingle, setFilterSingle] = useState("Option 1");
  const [filterMulti, setFilterMulti] = useState<string[]>(["Option 2"]);

  const handleMultiToggle = (opt: string) => {
    setFilterMulti(prev => prev.includes(opt) ? prev.filter(p => p !== opt) : [...prev, opt]);
  };



  /* Text Input preview controls */
  const [inputType, setInputType] = useState<"input" | "textarea" | "number">("input");
  const [selectedSize, setSelectedSize] = useState<InputSize>("middle");
  const [showTitle, setShowTitle] = useState(true);
  const [showInfoIconOpt, setShowInfoIconOpt] = useState(true);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [showError, setShowError] = useState(false);
  const [showCounter, setShowCounter] = useState(true);
  const [showTextLink, setShowTextLink] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showEyeIcon, setShowEyeIcon] = useState(false);
  const [previewStatus, setPreviewStatus] = useState<InputStatus>("default");

  const textareaStatuses: { status: TextareaStatus; label: string }[] = [
    { status: "default", label: "Default" },
    { status: "focus", label: "Focus" },
    { status: "error", label: "Error" },
    { status: "disabled", label: "Disabled" },
  ];

  const numberStatuses: { status: NumberInputStatus; label: string }[] = [
    { status: "default", label: "Default" },
    { status: "focus", label: "Focus" },
    { status: "error", label: "Error" },
    { status: "disabled", label: "Disabled" },
  ];

  /* Eye icon size scales with input size — 1:1 from SVG proportions */
  const getEyeIconSize = (s: InputSize): number => {
    switch (s) {
      case "huge": return 24;
      case "large": return 20;
      case "middle": return 20;
      case "small": return 16;
      case "tiny": return 14;
    }
  };

  const inputSizes = [
    { size: "huge" as const, label: "Height 56px (Huge)" },
    { size: "large" as const, label: "Height 48px (Large)" },
    { size: "middle" as const, label: "Height 40px (Middle)" },
    { size: "small" as const, label: "Height 32px (Small)" },
    { size: "tiny" as const, label: "Height 24px (Tiny)" },
  ];

  /* Build the combined suffix from toggle states (Text Link + Dropdown) */
  const isTiny = selectedSize === "tiny";
  const buildSuffix = () => {
    const parts: React.ReactNode[] = [];
    if (showTextLink) parts.push(<InputTextLink key="tl" isTiny={isTiny} />);
    if (showDropdown) parts.push(<DSDropdownSuffix key="dd" isTiny={isTiny} />);
    if (showEyeIcon) {
      parts.push(
        <HoverableIconButton key="eye" onClick={() => setShowPwd((s) => !s)}>
          {showPwd ? <DSEyeOpenIcon size={getEyeIconSize(selectedSize)} /> : <DSEyeClosedIcon size={getEyeIconSize(selectedSize)} />}
        </HoverableIconButton>
      );
    }
    if (parts.length === 0) return undefined;
    return (
      <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {parts}
      </span>
    );
  };

  /* Static version of suffix (non-interactive, for DSInputStatic) */
  const buildStaticSuffix = () => {
    const sfxFontSize = isTiny ? "var(--text-caption1)" : "var(--text-label)";
    const sfxLineHeight = isTiny ? "var(--line-height-caption1)" : "21px";
    const parts: React.ReactNode[] = [];
    if (showTextLink) {
      parts.push(
        <span key="tl" style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: sfxFontSize, lineHeight: sfxLineHeight, color: "var(--ds-t_link)", whiteSpace: "nowrap" }}>
          MAX
        </span>
      );
    }
    if (showDropdown) {
      parts.push(
        <span key="dd" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)", fontSize: sfxFontSize, lineHeight: sfxLineHeight, color: "var(--ds-t_primay)", whiteSpace: "nowrap" }}>
            USDT
          </span>
          <svg width={isTiny ? "8" : "10"} height={isTiny ? "5" : "6"} viewBox={isTiny ? "0 0 8 5" : "0 0 10 6"} fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
            <path d={isTiny ? "M4 4.83337L0.333374 1.16671L7.66671 1.16671L4 4.83337Z" : "M5 5.83337L0.333374 1.16671L9.66671 1.16671L5 5.83337Z"} fill="var(--ds-t_third)" />
          </svg>
        </span>
      );
    }
    if (showEyeIcon) {
      parts.push(
        <span key="eye" style={{ display: "flex", alignItems: "center", color: "var(--ds-t_third)" }}>
          <DSEyeOpenIcon size={getEyeIconSize(selectedSize)} />
        </span>
      );
    }
    if (parts.length === 0) return undefined;
    return (
      <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {parts}
      </span>
    );
  };

  const inputStatuses = [
    { status: "default" as const, label: "Default" },
    { status: "hover" as const, label: "Hover" },
    { status: "focus" as const, label: "Focus" },
    { status: "error" as const, label: "Error" },
    { status: "disabled" as const, label: "Disabled" },
  ];

  return (
    <div>
      <SectionHeader
        title="Form Controls"
        description="Accessible, animated form elements that inherit design-system tokens for borders, backgrounds and focus rings."
      />

      {/* ────────────────── Text Input ────────────────── */}
      <ComponentCard title="Text Input" description="Information input component. 5 sizes, 5 states. Title, icon, hint and error are optional style variables.">
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>

          {/* ── Control bar ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "20px", borderRadius: "8px", border: "1px solid var(--ds-line)", background: "var(--ds-interactive-bg)" }}>
            {/* Type selector */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", width: "60px", flexShrink: 0 }}>Type</span>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <OptionPill label="Text Input" active={inputType === "input"} onClick={() => setInputType("input")} />
                <OptionPill label="Textarea" active={inputType === "textarea"} onClick={() => setInputType("textarea")} />
                <OptionPill label="Number Input" active={inputType === "number"} onClick={() => setInputType("number")} />
              </div>
            </div>
            {/* Size selector — show full options for input, just "Default" for textarea */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", width: "60px", flexShrink: 0 }}>Size</span>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {inputType === "input" ? (
                  inputSizes.map(({ size, label }) => (
                    <OptionPill key={size} label={label} active={selectedSize === size} onClick={() => setSelectedSize(size)} />
                  ))
                ) : inputType === "number" ? (
                  <OptionPill label="Default (48px)" active />
                ) : (
                  <OptionPill label="Default" active />
                )}
              </div>
            </div>
            {/* Status selector — use textarea statuses for textarea type */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", width: "60px", flexShrink: 0 }}>Status</span>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {inputType === "input" ? (
                  inputStatuses.map(({ status, label }) => (
                    <OptionPill key={status} label={label} active={previewStatus === status} onClick={() => setPreviewStatus(status)} />
                  ))
                ) : inputType === "number" ? (
                  numberStatuses.map(({ status, label }) => (
                    <OptionPill key={status} label={label} active={previewStatus === (status as string)} onClick={() => setPreviewStatus(status as InputStatus)} />
                  ))
                ) : (
                  textareaStatuses.map(({ status, label }) => (
                    <OptionPill key={status} label={label} active={previewStatus === (status as string)} onClick={() => setPreviewStatus(status as InputStatus)} />
                  ))
                )}
              </div>
            </div>
            {/* Feature toggles — add Counter for textarea */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-normal)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", width: "60px", flexShrink: 0 }}>Options</span>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <OptionPill label="Title" active={showTitle} onClick={() => setShowTitle(!showTitle)} />
                <OptionPill label="Info Icon" active={showInfoIconOpt} onClick={() => setShowInfoIconOpt(!showInfoIconOpt)} />
                {inputType === "input" && (
                  <OptionPill label="Subtitle" active={showSubtitle} onClick={() => setShowSubtitle(!showSubtitle)} />
                )}
                <OptionPill label="Hint Text" active={showHint} onClick={() => setShowHint(!showHint)} />
                <OptionPill label="Error Text" active={showError} onClick={() => setShowError(!showError)} />
                {inputType !== "number" && (
                  <>
                    <OptionPill label="Text Link" active={showTextLink} onClick={() => setShowTextLink(!showTextLink)} />
                    <OptionPill label="Dropdown" active={showDropdown} onClick={() => setShowDropdown(!showDropdown)} />
                  </>
                )}
                {inputType === "input" && (
                  <OptionPill label="Eye Icon" active={showEyeIcon} onClick={() => setShowEyeIcon(!showEyeIcon)} />
                )}
                {inputType === "textarea" && (
                  <OptionPill label="Counter" active={showCounter} onClick={() => setShowCounter(!showCounter)} />
                )}
              </div>
            </div>
          </div>

          {/* ── Conditional content based on type ── */}
          {inputType === "number" ? (
            <>
              {/* ── Interactive example only ─�� */}
              <div>
                <DSNumberInput
                  title={showTitle ? "Title" : undefined}
                  showInfoIcon={showInfoIconOpt && showTitle}
                  hint={showHint ? "hint text here" : undefined}
                  error={showError ? "This is error text" : undefined}
                />
              </div>
            </>
          ) : inputType === "input" ? (
            <>
              {/* ── Live preview ── */}
              <div style={{ display: "flex", gap: "32px", alignItems: "start" }}>
                {/* Static preview */}
                <div style={{ flex: 1, border: "1px dashed var(--ds-lineSubtle)", padding: "24px", borderRadius: "8px" }}>
                  <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", margin: "0 0 16px" }}>
                    Static Preview
                  </p>
                  <div style={{ maxWidth: "345px" }}>
                    <DSInputStatic
                      size={selectedSize}
                      status={previewStatus}
                      title={showTitle ? "Title" : undefined}
                      showInfoIcon={showInfoIconOpt && showTitle}
                      placeholder="Placeholder"
                      value={previewStatus === "focus" || previewStatus === "error" ? "Content" : ""}
                      showClear={previewStatus === "focus" || previewStatus === "error"}
                      hint={showHint ? "This is hint text" : undefined}
                      error={showError ? "This is error text" : undefined}
                      suffix={buildStaticSuffix()}
                    />
                  </div>
                </div>
                {/* Interactive preview */}
                <div style={{ flex: 1, border: "1px dashed var(--ds-lineSubtle)", padding: "24px", borderRadius: "8px" }}>
                  <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", margin: "0 0 16px" }}>
                    Interactive Preview
                  </p>
                  <div style={{ maxWidth: "345px" }}>
                    <DSInput
                      size={selectedSize}
                      title={showTitle ? "Title" : undefined}
                      showInfoIcon={showInfoIconOpt && showTitle}
                      subtitle={showSubtitle && showTitle ? "Subtitle" : undefined}
                      showSubtitleChevron={showSubtitle && showTitle}
                      placeholder="Placeholder"
                      type={showEyeIcon ? (showPwd ? "text" : "password") : "text"}
                      showClear
                      hint={showHint ? "This is hint text" : undefined}
                      error={showError ? "This is error text" : undefined}
                      disabled={previewStatus === "disabled"}
                      suffix={buildSuffix()}
                    />
                  </div>
                </div>
              </div>

              {/* ── Label Reference ── */}
              <div style={{ border: "1px dashed var(--ds-lineSubtle)", padding: "20px", borderRadius: "8px" }}>
                <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_primay)", margin: "0 0 20px" }}>
                  Label Reference
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
                  <div>
                    <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", margin: "0 0 12px" }}>Regular (Huge / Large / Middle / Small)</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <DSLabel title="Title" showInfoIcon size="huge" />
                      <DSLabel title="Title" showInfoIcon subtitle="Subtitle" showSubtitleChevron size="huge" />
                    </div>
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", margin: "0 0 12px" }}>Tiny (24px)</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <DSLabel title="Title" showInfoIcon size="tiny" />
                      <DSLabel title="Title" showInfoIcon subtitle="Subtitle" showSubtitleChevron size="tiny" />
                    </div>
                  </div>
                </div>
              </div>


            </>
          ) : (
            <>
              {/* ── Textarea Previews ── */}
              <div style={{ display: "flex", gap: "32px", alignItems: "start" }}>
                {/* Static preview */}
                <div style={{ flex: 1, border: "1px dashed var(--ds-lineSubtle)", padding: "24px", borderRadius: "8px" }}>
                  <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", margin: "0 0 16px" }}>
                    Static Preview
                  </p>
                  <DSTextareaStatic
                    status={(previewStatus === "hover" ? "default" : previewStatus) as TextareaStatus}
                    title={showTitle ? "Title" : undefined}
                    showInfoIcon={showInfoIconOpt && showTitle}
                    placeholder="Placeholder"
                    value={previewStatus === "focus" || previewStatus === "error" ? "Content" : previewStatus === "disabled" ? "Content" : ""}
                    charCount={previewStatus === "error" || previewStatus === "disabled" ? "174/800" : "0/800"}
                    showCounter={showCounter}
                    hint={showHint && previewStatus !== "error" ? "this is hint text" : undefined}
                    error={showError || previewStatus === "error" ? "this is error text" : undefined}
                  />
                </div>
                {/* Interactive preview */}
                <div style={{ flex: 1, border: "1px dashed var(--ds-lineSubtle)", padding: "24px", borderRadius: "8px" }}>
                  <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", margin: "0 0 16px" }}>
                    Interactive Preview
                  </p>
                  <div style={{ maxWidth: 345 }}>
                    <DSTextareaInteractive
                      title={showTitle ? "Title" : undefined}
                      showInfoIcon={showInfoIconOpt && showTitle}
                      showCounter={showCounter}
                      disabled={previewStatus === "disabled"}
                      hint={showHint ? "this is hint text" : undefined}
                      error={showError ? "this is error text" : undefined}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </ComponentCard>

      {/* ───────────────── Select & dropdown ─────────────────── */}
      <ComponentCard title="Select & dropdown" description="Custom dropdown select with 4 types: Text only, Icon+Text, Function and Group. 3 sizes (48px, 40px, 32px). On mobile, the dropdown becomes a bottom action sheet.">
        <SelectShowcase />
      </ComponentCard>

      {/* ────────────────── Search Bar ────────────────── */}
      <ComponentCard title="Search Bar" description="The search box is divided into linear and surface styles. Available in 3 sizes (40px, 32px, 24px) with Default, Hover, Focus and Done states.">
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

          {/* Interactive example */}
          <div>
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", margin: "0 0 16px" }}>
              Interactive Example
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px" }}>
              <div>
                <span className="text-[var(--text-caption1)] text-[var(--ds-t_third)] block mb-2">Large (40px)</span>
                <DSSearchBar size="large" />
              </div>
              <div>
                <span className="text-[var(--text-caption1)] text-[var(--ds-t_third)] block mb-2">Middle (32px)</span>
                <DSSearchBar size="middle" />
              </div>
              <div>
                <span className="text-[var(--text-caption1)] text-[var(--ds-t_third)] block mb-2">Small (24px)</span>
                <DSSearchBar size="small" />
              </div>
            </div>
          </div>

          {/* Static state grid */}
          <div style={{ border: "1px dashed var(--ds-lineSubtle)", padding: "24px", borderRadius: "8px" }}>
            {/* Header row */}
            <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 1fr 1fr", gap: "24px", marginBottom: "32px" }}>
              <div />
              <div style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", textAlign: "center" }}>
                Select Input Height = 40px
              </div>
              <div style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", textAlign: "center" }}>
                Select Input Height = 32px
              </div>
              <div style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", textAlign: "center" }}>
                Select Input Height = 24px
              </div>
            </div>

            {[
              { label: "默认/Default", state: "default" as const, value: "" },
              { label: "鼠标浮上去/Hover", state: "hover" as const, value: "" },
              { label: "激活/Focus", state: "focus" as const, value: "BI" },
              { label: "失去焦点/Done", state: "done" as const, value: "BTC" },
            ].map(({ label, state, value }, i, arr) => (
              <div key={state} style={{ display: "grid", gridTemplateColumns: "100px 1fr 1fr 1fr", gap: "24px", alignItems: "center", marginBottom: i < arr.length - 1 ? "24px" : 0 }}>
                <span className="text-[var(--text-caption1)] text-[var(--ds-t_third)]">{label}</span>
                <DSSearchBarStatic size="large" state={state} value={value} />
                <DSSearchBarStatic size="middle" state={state} value={value} />
                <DSSearchBarStatic size="small" state={state} value={value} />
              </div>
            ))}
          </div>

          {/* Icon-only collapsible search bar */}
          <div>
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", margin: "0 0 8px" }}>
              Icon-only (Collapsible)
            </p>
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", color: "var(--ds-t_third)", margin: "0 0 20px" }}>
              Hover over the search icon to expand. The search bar fades in (ease-in-out, 0.33s) and collapses back on mouse leave.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {(["large", "middle", "small"] as const).map((s) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                  <span className="text-[var(--text-caption1)] text-[var(--ds-t_third)] w-[100px] shrink-0">{s === "large" ? "Large (40px)" : s === "middle" ? "Middle (32px)" : "Small (24px)"}</span>
                  <DSSearchBarCollapsible size={s} expandDirection="right" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </ComponentCard>

      {/* ────────────────── Checkboxes & Radios ─────────────────── */}
      <ComponentCard title="Checkboxes & Radios" description="Checkboxes and radio groups with size variants.">
        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>

          {/* Interactive */}
          <div>
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", margin: "0 0 16px" }}>
              Interactive Example
            </p>
            <div style={{ display: "flex", flexDirection: "row", gap: "24px", alignItems: "center" }}>
              <DSCheckbox label="Checkbox" status={interactiveCheck ? "on" : "off"} onClick={() => setInteractiveCheck(!interactiveCheck)} />
              <DSRadio label="Radio box" status={interactiveRadio ? "on" : "off"} onClick={() => setInteractiveRadio(!interactiveRadio)} />
              <DSCheckbox
                label="Indeterminate"
                status={interactiveIndet === "on" ? "on" : "off"}
                indeterminate={interactiveIndet === "indeterminate"}
                onClick={() => { if (interactiveIndet === "indeterminate") setInteractiveIndet("off"); else setInteractiveIndet("indeterminate"); }}
              />
            </div>
          </div>

          {/* Radio Grid */}
          <div>
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", margin: "0 0 16px" }}>
              Radio Group (Sizes)
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 1fr 1fr", gap: "24px", alignItems: "center", border: "1px dashed var(--ds-lineSubtle)", padding: "24px", borderRadius: "8px" }}>
              <div />
              {["Large", "Middle", "Small"].map((h) => <div key={h} className="text-[var(--ds-t_primay)] font-medium text-[var(--text-body2)] flex justify-center">{h}</div>)}
              {(["on", "off", "hover", "onInactive", "disable"] as const).map((status) => (
                <div className="contents" key={`radio-row-${status}`}>
                  <div className="text-[var(--ds-t_third)] text-[var(--text-body2)]">{status}</div>
                  {(["large", "middle", "small"] as const).map((sz) => (
                    <div key={`radio-${status}-${sz}`} className="flex justify-center"><DSRadio size={sz} status={status} /></div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Checkbox Grid */}
          <div>
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", margin: "0 0 16px" }}>
              Checkboxes (Sizes & 1:1 CSS Match)
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 1fr 1fr", gap: "24px", alignItems: "center", border: "1px dashed var(--ds-lineSubtle)", padding: "24px", borderRadius: "8px" }}>
              <div />
              {["Large", "Middle", "Small"].map((h) => <div key={h} className="text-[var(--ds-t_primay)] font-medium text-[var(--text-body2)] flex justify-center">{h}</div>)}
              {(["on", "off", "hover", "onInactive", "disable"] as const).map((status) => (
                <div className="contents" key={`cb-row-${status}`}>
                  <div className="text-[var(--ds-t_third)] text-[var(--text-body2)]">{status}</div>
                  {(["large", "middle", "small"] as const).map((sz) => (
                    <div key={`cb-${status}-${sz}`} className="flex justify-center"><DSCheckbox size={sz} status={status} /></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </ComponentCard>

      {/* ────────────────��─ Slider bar ─────────────────── */}
      <ComponentCard title="Slider bar" description="Custom-styled slider that reflects design-system colours. Features equal or non-equal segments based on business scenarios.">
        <div style={{ display: "flex", flexDirection: "column", gap: "32px", maxWidth: "480px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <span style={{ width: "80px", color: "var(--muted-foreground)", fontSize: "var(--text-label)", fontFamily: "var(--font-family)" }}>Default</span>
            <div style={{ flex: 1 }}><DSSlider value={sliderEq} onChange={setSliderEq} marks={[0, 25, 50, 75, 100]} variant="trade" /></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <span style={{ width: "80px", color: "var(--muted-foreground)", fontSize: "var(--text-label)", fontFamily: "var(--font-family)" }}>Hovering<br/><span style={{ fontSize: "var(--text-table-header)", opacity: 0.6 }}>(Non-equal)</span></span>
            <div style={{ flex: 1 }}><DSSlider value={sliderNonEq} onChange={setSliderNonEq} marks={[0, 10, 45, 80, 100]} variant="trade" forceHover /></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <span style={{ width: "80px", color: "var(--muted-foreground)", fontSize: "var(--text-label)", fontFamily: "var(--font-family)" }}>Completed</span>
            <div style={{ flex: 1 }}><DSSlider value={sliderCompleted} onChange={setSliderCompleted} marks={[0, 25, 50, 75, 100]} variant="trade" /></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <span style={{ width: "80px", color: "var(--muted-foreground)", fontSize: "var(--text-label)", fontFamily: "var(--font-family)" }}>sliderColor</span>
            <div style={{ flex: 1 }}><DSSlider value={sliderColor} onChange={setSliderColor} variant="color" /></div>
          </div>
        </div>
      </ComponentCard>

      {/* ────────────────── Filter Control ─────────────────── */}
      <ComponentCard title="Filter control" description="Filter selection buttons, available in 3 sizes. Supports both single and multi-select interactions.">
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", margin: "0" }}>
              Interactive Examples
            </p>
            <div style={{ display: "flex", gap: "40px" }}>
              <div>
                <span className="text-[var(--text-caption1)] text-[var(--ds-t_third)] block mb-2">Single Select</span>
                <div className="flex gap-2">
                  {["Option 1", "Option 2", "Option 3"].map(opt => (
                    <DSFilterControl key={opt} size="middle" selected={filterSingle === opt} onClick={() => setFilterSingle(opt)}>{opt}</DSFilterControl>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[var(--text-caption1)] text-[var(--ds-t_third)] block mb-2">Multi Select</span>
                <div className="flex gap-2">
                  {["Option 1", "Option 2", "Option 3"].map(opt => (
                    <DSFilterControl key={opt} size="middle" selected={filterMulti.includes(opt)} onClick={() => handleMultiToggle(opt)}>{opt}</DSFilterControl>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{ border: "1px dashed var(--ds-lineSubtle)", padding: "24px", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "40px" }}>
            {(["large", "middle", "small"] as const).map((sz) => (
              <div key={sz} style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "start" }}>
                <div className="text-[var(--ds-t_third)] text-[var(--text-body2)] font-medium">{sz === "large" ? "Large" : sz === "middle" ? "Middle" : "Small"}</div>
                <div className="flex flex-col gap-[16px]">
                  {(["default", "hover", "pressed", "selected", "disabled"] as const).map((state, i) => (
                    <div key={state} className="flex items-center gap-[16px]">
                      <span className="w-[80px] text-[var(--text-caption1)] text-[var(--ds-t_third)] shrink-0">0{i + 1}. {state}</span>
                      <DSFilterControl size={sz} state={state}>{sz === "large" ? "Primary Button" : "100%"}</DSFilterControl>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ComponentCard>

    </div>
  );
}