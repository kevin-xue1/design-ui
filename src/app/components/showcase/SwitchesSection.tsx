import { useState } from "react";
import type React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ComponentCard, SectionHeader } from "./ComponentCard";

/* ─── Exact Figma design tokens ─────────────────────────────────────────── */
const DARK = {
  on:                    "#F4D9BB",
  off:                   "#3B3B3C",
  panelBg:               "#0D0D0F",
  contentBg:             "#1D1D1E",
  contentActiveBg:       "rgba(230, 188, 139, 0.15)",
  contentActiveIcon:     "#F4D9BB",
  contentInactiveIcon:   "#7A7A7B",
  moonIcon:              "#C7CFFF",
  sunIcon:               "#121213",
};

const LIGHT = {
  on:                    "#121213",
  off:                   "#BDBEC0",
  panelBg:               "#FCFBF9",
  contentBg:             "#F0F1F3",
  contentActiveBg:       "rgba(191, 124, 0, 0.15)",
  contentActiveIcon:     "#8D5900",
  contentInactiveIcon:   "#666666",
  moonIcon:              "#2E5BF1",
  sunIcon:               "#F4D9BB",
};

/* ─── Custom SVG Icons — 1:1 CSS spec ─────��─────────────────────────────── */

function MoonIcon({ color, size = 10 }: { color: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="4.68359 5 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", flexShrink: 0, color }}
    >
      <path fill="currentColor" d="M4.68359 10C4.68359 6.81598 7.43359 5 9.68359 5C10.2836 5 10.2669 5.16667 10.1836 5.25C9.43359 5.75 8.43359 7.75 9.93359 9.5C11.3965 11.2067 13.5372 10.3964 14.1836 9.75C14.4336 9.5 14.6836 9 14.6836 10C14.6836 12.25 12.8513 15 9.68359 15C7.68359 15 4.68359 13.3814 4.68359 10Z" />
    </svg>
  );
}

function SunIcon({ color, size = 14 }: { color: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", flexShrink: 0, color }}
    >
      <path fill="currentColor" d="M11 2H13V6H11V2Z" />
      <path fill="currentColor" d="M11 18H13V22H11V18Z" />
      <path fill="currentColor" d="M22 11V13H18V11H22Z" />
      <path fill="currentColor" d="M6 11V13H2L2 11H6Z" />
      <path fill="currentColor" d="M18.364 4.22183L19.7782 5.63604L16.9497 8.46447L15.5355 7.05025L18.364 4.22183Z" />
      <path fill="currentColor" d="M7.05025 15.5355L8.46447 16.9497L5.63604 19.7782L4.22183 18.364L7.05025 15.5355Z" />
      <path fill="currentColor" d="M19.7782 18.364L18.364 19.7782L15.5355 16.9497L16.9497 15.5355L19.7782 18.364Z" />
      <path fill="currentColor" d="M8.46447 7.05025L7.05025 8.46447L4.22183 5.63604L5.63604 4.22183L8.46447 7.05025Z" />
      <path fill="currentColor" d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z" />
    </svg>
  );
}

/* ─── Helpers ────────────────────────────────────────────────────────────── */

/** Small colour swatch + monospace hex label */
function HexTag({ value, extra }: { value: string; extra?: string }) {
  const isTransparent = value === "transparent";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: 2,
          background: isTransparent ? "transparent" : value,
          border: isTransparent ? "1px solid var(--border)" : "none",
          flexShrink: 0,
        }}
      />
      <code
        style={{
          fontFamily: "var(--font-family)",
          fontSize: 10,
          color: "var(--muted-foreground)",
          letterSpacing: "0.02em",
        }}
      >
        {isTransparent ? "transparent" : value}
        {extra ? ` · ${extra}` : ""}
      </code>
    </div>
  );
}

/** Column heading row shared by all matrices */
function MatrixHeader({ cols = ["Status", "Dark Mode", "Light Mode"] }: { cols?: string[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `140px ${"1fr ".repeat(cols.length - 1).trim()}`,
        gap: 16,
        paddingBottom: 10,
        borderBottom: "1px solid var(--border)",
        marginBottom: 4,
      }}
    >
      {cols.map((c) => (
        <p
          key={c}
          style={{
            fontFamily: "var(--font-family)",
            fontSize: 10,
            fontWeight: "var(--font-weight-medium)",
            color: "var(--muted-foreground)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            margin: 0,
          }}
        >
          {c}
        </p>
      ))}
    </div>
  );
}

/** Pill badge for a state name */
function StateBadge({ label }: { label: string }) {
  return (
    <code
      style={{
        fontFamily: "var(--font-family)",
        fontSize: 11,
        color: "var(--foreground)",
        background: "color-mix(in srgb, var(--muted) 60%, transparent)",
        padding: "3px 8px",
        borderRadius: 4,
        display: "inline-block",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </code>
  );
}

/** Tiny preview panel (forced dark or light bg) */
function PreviewCell({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        background: bg,
        borderRadius: 8,
        width: 56,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  );
}

/** Spec tag pill */
function SpecTag({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: 11,
          color: "var(--muted-foreground)",
        }}
      >
        {label}
      </span>
      <code
        style={{
          fontFamily: "var(--font-family)",
          fontSize: 11,
          color: "var(--foreground)",
          background: "color-mix(in srgb, var(--muted) 50%, transparent)",
          padding: "1px 6px",
          borderRadius: 4,
        }}
      >
        {value}
      </code>
    </div>
  );
}

/* ─── Interactive Switch Track (CSS-var driven + spring animation) ───────── */
export function DSSwitch({
  checked,
  onChange,
  label,
  disabled = false,
  size = "regular",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: "small" | "regular";
}) {
  const isSmall  = size === "small";
  const w        = isSmall ? 28 : 34;
  const h        = isSmall ? 16 : 20;
  const knobSz   = isSmall ? 10 : 14;
  const travel   = isSmall ? 12 : 14;

  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        userSelect: "none",
      }}
    >
      <div
        onClick={() => !disabled && onChange(!checked)}
        style={{
          width: w,
          height: h,
          borderRadius: 14,
          border: `1px solid ${checked ? "var(--ds-primary)" : "var(--ds-lineStrong)"}`,
          position: "relative",
          boxSizing: "border-box",
          flexShrink: 0,
          transition: "border-color 0.15s ease",
        }}
      >
        <motion.div
          animate={{ x: checked ? travel : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{
            position: "absolute",
            width: knobSz,
            height: knobSz,
            borderRadius: "50%",
            background: checked ? "var(--ds-primary)" : "var(--ds-lineStrong)",
            top: "50%",
            left: 2,
            marginTop: -(knobSz / 2),
            transition: "background-color 0.15s ease",
          }}
        />
      </div>
      {label && (
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-label)",
            color: "var(--foreground)",
          }}
        >
          {label}
        </span>
      )}
    </label>
  );
}
/* ─── Standard Switch Helpers ──────────────────────────────────────────────── */
function SwitchStatic({
  checked,
  size,
  tokens,
}: {
  checked: boolean;
  size: "small" | "regular";
  tokens: typeof DARK | typeof LIGHT;
}) {
  const isSmall  = size === "small";
  const w        = isSmall ? 28 : 34;
  const h        = isSmall ? 16 : 20;
  const knobSz   = isSmall ? 10 : 14;
  const travel   = isSmall ? 12 : 14;
  
  const trackColor = checked ? tokens.on : tokens.off;

  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 14,
        border: `1px solid ${trackColor}`,
        position: "relative",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: knobSz,
          height: knobSz,
          borderRadius: "50%",
          background: trackColor,
          top: "50%",
          left: checked ? 2 + travel : 2,
          marginTop: -(knobSz / 2),
        }}
      />
    </div>
  );
}

function SwitchStateRow({
  label,
  checked,
  size,
}: {
  label: string;
  checked: boolean;
  size: "small" | "regular";
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr 1fr",
        alignItems: "center",
        gap: 16,
        padding: "14px 0",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <StateBadge label={label} />

      {/* Dark */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <PreviewCell bg={DARK.panelBg}>
          <SwitchStatic checked={checked} size={size} tokens={DARK} />
        </PreviewCell>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <HexTag
            value={checked ? DARK.on : DARK.off}
            extra={checked ? "var(--ds-primary)" : "var(--ds-lineStrong)"}
          />
        </div>
      </div>

      {/* Light */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <PreviewCell bg={LIGHT.panelBg}>
          <SwitchStatic checked={checked} size={size} tokens={LIGHT} />
        </PreviewCell>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <HexTag
            value={checked ? LIGHT.on : LIGHT.off}
            extra={checked ? "var(--ds-primary)" : "var(--ds-lineStrong)"}
          />
        </div>
      </div>
    </div>
  );
}

function DSSwitchInteractive({ size }: { size: "small" | "regular" }) {
  const [checked, setChecked] = useState(true);
  return <DSSwitch checked={checked} onChange={setChecked} size={size} />;
}

/* ─── SwitchContent helpers ──────────────────────────────────────────────── */
const FeeIconSVG = ({ color }: { color: string }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <circle cx="2.5" cy="2.5" r="1.5" stroke={color} strokeWidth="1.2" />
    <line x1="1.5" y1="8.5" x2="8.5" y2="1.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="7.5" cy="7.5" r="1.5" stroke={color} strokeWidth="1.2" />
  </svg>
);

/** Static SwitchContent (segmented icon control) for showcase panels */
function SwitchContentStatic({
  dollarActive,
  tokens,
}: {
  dollarActive: boolean;
  tokens: typeof DARK | typeof LIGHT;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        width: 38,
        height: 18,
        background: tokens.contentBg,
        borderRadius: 6,
        gap: 2,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* Dollar slot */}
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: 6,
          background: dollarActive ? tokens.contentActiveBg : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontSize: 10,
            fontWeight: "var(--font-weight-demibold)",
            color: dollarActive ? tokens.contentActiveIcon : tokens.contentInactiveIcon,
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          $
        </span>
      </div>
      {/* Fee slot */}
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: 6,
          background: !dollarActive ? tokens.contentActiveBg : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 2,
          flexShrink: 0,
          boxSizing: "border-box",
        }}
      >
        <FeeIconSVG color={!dollarActive ? tokens.contentActiveIcon : tokens.contentInactiveIcon} />
      </div>
    </div>
  );
}

/**
 * Interactive SwitchContent — active-indicator slides with the same
 * spring animation (stiffness:500, damping:30) used by the D/L toggle knob.
 * Layout: [18px dollar][2px gap][18px fee] = 38px total.
 * Indicator x: dollar=0, fee=20 (18+2).
 */
function SwitchContentInteractive() {
  const [dollarActive, setDollarActive] = useState(false);

  // x=0 → dollar slot, x=20 → fee slot (18px slot + 2px gap)
  const indicatorX = dollarActive ? 0 : 20;

  return (
    <div
      onClick={() => setDollarActive((v) => !v)}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        width: 38,
        height: 18,
        background: "var(--switch-content-bg)",
        borderRadius: 6,
        gap: 2,
        overflow: "hidden",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      {/* ── Spring-animated sliding active indicator ── */}
      <motion.div
        animate={{ x: indicatorX }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 18,
          height: 18,
          borderRadius: 6,
          background: "var(--switch-content-active-bg)",
          zIndex: 0,
        }}
      />

      {/* Dollar slot */}
      <div
        style={{
          position: "relative",
          width: 18,
          height: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          zIndex: 1,
        }}
      >
        <motion.span
          animate={{
            color: dollarActive
              ? "var(--switch-content-active-icon)"
              : "var(--switch-content-inactive-icon)",
          }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          style={{
            fontFamily: "var(--font-family)",
            fontSize: 10,
            fontWeight: "var(--font-weight-demibold)",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          $
        </motion.span>
      </div>

      {/* Fee slot */}
      <div
        style={{
          position: "relative",
          width: 18,
          height: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 2,
          flexShrink: 0,
          boxSizing: "border-box",
          zIndex: 1,
        }}
      >
        <FeeIconSVG
          color={
            !dollarActive
              ? "var(--switch-content-active-icon)"
              : "var(--switch-content-inactive-icon)"
          }
        />
      </div>
    </div>
  );
}

/* ─── D/L Mode Switch helpers ────��───────────────────────────────────────── */

/** Static D/L mode switch panel preview */
function DLModeStatic({
  isLight,
  tokens,
}: {
  isLight: boolean;
  tokens: typeof DARK | typeof LIGHT;
}) {
  const color     = isLight ? tokens.on  : tokens.off;
  const iconColor = isLight ? tokens.sunIcon : tokens.moonIcon;
  const travel    = 14;

  return (
    <div
      style={{
        width: 34,
        height: 20,
        borderRadius: 14,
        border: `1px solid ${color}`,
        position: "relative",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: color,
          top: "50%",
          left: isLight ? 2 + travel : 2,
          marginTop: -7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {isLight
          ? <SunIcon  color={iconColor} />
          : <MoonIcon color={iconColor} />
        }
      </div>
    </div>
  );
}

/** Interactive D/L mode switch using CSS-var tokens */
function DLModeInteractive({
  theme,
  onToggleTheme,
}: {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}) {
  const isLight = theme === "light";
  const travel = 14;

  return (
    <div
      onClick={onToggleTheme}
      style={{
        width: 34,
        height: 20,
        borderRadius: 14,
        border: `1px solid ${isLight ? "var(--ds-primary)" : "var(--ds-lineStrong)"}`,
        position: "relative",
        boxSizing: "border-box",
        cursor: "pointer",
        transition: "border-color 0.15s ease",
        flexShrink: 0,
      }}
    >
      <motion.div
        animate={{ x: isLight ? travel : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{
          position: "absolute",
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: isLight ? "var(--ds-primary)" : "var(--ds-lineStrong)",
          top: "50%",
          left: 2,
          marginTop: -7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          transition: "background-color 0.15s ease",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={isLight ? "sun" : "moon"}
            initial={{ opacity: 0, scale: 0.3, rotate: isLight ? -120 : 120 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.3, rotate: isLight ? 60 : -60 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            {isLight
              ? <SunIcon  color="var(--ds-brand)"  />
              : <MoonIcon color="var(--ds-secondary)" />
            }
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ─── Interactive Demo Footer ────────────────────────────────────────────── */
function InteractiveFooter({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        marginTop: 24,
        paddingTop: 20,
        borderTop: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        gap: 20,
      }}
    >
      {children}
    </div>
  );
}

/* ─── SwitchContent state row ────────────────────────────────────────────── */
function ContentStateRow({
  label,
  dollarActive,
}: {
  label: string;
  dollarActive: boolean;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr 1fr",
        alignItems: "center",
        gap: 16,
        padding: "14px 0",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <StateBadge label={label} />

      {/* Dark */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <PreviewCell bg={DARK.panelBg}>
          <SwitchContentStatic dollarActive={dollarActive} tokens={DARK} />
        </PreviewCell>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <HexTag value={DARK.contentBg} />
          <HexTag
            value={dollarActive ? DARK.contentActiveBg : "transparent"}
            extra={dollarActive ? "active slot" : "inactive slot"}
          />
        </div>
      </div>

      {/* Light */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <PreviewCell bg={LIGHT.panelBg}>
          <SwitchContentStatic dollarActive={dollarActive} tokens={LIGHT} />
        </PreviewCell>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <HexTag value={LIGHT.contentBg} />
          <HexTag
            value={dollarActive ? LIGHT.contentActiveBg : "transparent"}
            extra={dollarActive ? "active slot" : "inactive slot"}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── D/L state row ──────────────────────────────────────────────────────── */
function DLStateRow({ label, isLight }: { label: string; isLight: boolean }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr 1fr",
        alignItems: "center",
        gap: 16,
        padding: "14px 0",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <StateBadge label={label} />

      {/* Dark mode panel */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <PreviewCell bg={DARK.panelBg}>
          <DLModeStatic isLight={isLight} tokens={DARK} />
        </PreviewCell>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <HexTag value={isLight ? DARK.on : DARK.off} extra="track / knob" />
          <HexTag value={isLight ? DARK.sunIcon : DARK.moonIcon} extra={isLight ? "sun icon" : "moon icon"} />
        </div>
      </div>

      {/* Light mode panel */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <PreviewCell bg={LIGHT.panelBg}>
          <DLModeStatic isLight={isLight} tokens={LIGHT} />
        </PreviewCell>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <HexTag value={isLight ? LIGHT.on : LIGHT.off} extra="track / knob" />
          <HexTag value={isLight ? LIGHT.sunIcon : LIGHT.moonIcon} extra={isLight ? "sun icon" : "moon icon"} />
        </div>
      </div>
    </div>
  );
}

/* ─── Theme Toggle Switch ──────────────────────────────────────────��─────── */
/**
 * Light / Dark mode toggle switch.
 * - Figma-accurate 34×20 pill track, 14×14 knob, 14px travel
 * - Custom Sun ☀ / Moon ☽ SVG icon inside knob — rotate + fade AnimatePresence
 * - "Light mode" / "Dark mode" label transitions on toggle
 * - `forcedTokens`: render inside a panel with explicit hex tokens (for the
 *   dark / light background preview cells). Omit for CSS-var–driven output.
 */
function ThemeToggleSwitch({
  isLight,
  onToggle,
  forcedTokens,
}: {
  isLight: boolean;
  onToggle?: () => void;
  forcedTokens?: typeof DARK | typeof LIGHT;
}) {
  const travel = 14;

  /* ── colour resolution ── */
  const trackColor  = forcedTokens
    ? (isLight ? forcedTokens.on  : forcedTokens.off)
    : (isLight ? "var(--switch-on)"   : "var(--switch-off)");
  const sunColor    = forcedTokens ? forcedTokens.sunIcon  : "var(--switch-sun-icon)";
  const moonColor   = forcedTokens ? forcedTokens.moonIcon : "var(--switch-moon-icon)";
  const labelColor  = forcedTokens
    ? (isLight ? forcedTokens.on  : forcedTokens.off)
    : "var(--ds-t_primay)";

  return (
    <button
      onClick={onToggle}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: "transparent",
        border: "none",
        cursor: onToggle ? "pointer" : "default",
        padding: 0,
        outline: "none",
        userSelect: "none",
      }}
    >
      {/* ── Track ── */}
      <div
        style={{
          width: 34,
          height: 20,
          borderRadius: 14,
          border: `1px solid ${trackColor}`,
          position: "relative",
          boxSizing: "border-box",
          flexShrink: 0,
          transition: "border-color 0.3s ease",
        }}
      >
        {/* ── Knob ── */}
        <motion.div
          animate={{ x: isLight ? travel : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{
            position: "absolute",
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: trackColor,
            top: "50%",
            left: 2,
            marginTop: -7,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={isLight ? "sun" : "moon"}
              initial={{ opacity: 0, scale: 0.3, rotate: isLight ? -120 : 120 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.3, rotate: isLight ? 60 : -60 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                lineHeight: 1,
              }}
            >
              {isLight
                ? <SunIcon  color={sunColor}  />
                : <MoonIcon color={moonColor} />
              }
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ─�� Animated text label ── */}
      <div
        style={{
          position: "relative",
          minWidth: 74,
          height: 20,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={isLight ? "light-label" : "dark-label"}
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -7 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              position: "absolute",
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-medium)",
              color: labelColor,
              whiteSpace: "nowrap",
              transition: "color 0.3s ease",
            }}
          >
            {isLight ? "Light mode" : "Dark mode"}
          </motion.span>
        </AnimatePresence>
      </div>
    </button>
  );
}

/* ─── Main Section Export ────────────────────────────────────────────────── */
export function SwitchesSection({
  theme = "dark",
  onToggleTheme,
}: {
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
}) {
  const isLight = theme === "light";

  return (
    <div>
      <SectionHeader
        title="Switches"
        description="Three switch variants — a standard interactive toggle, a segmented SwitchContent control and a D/L mode toggle. All use border-only tracks with a solid knob, spring-animated on interaction."
      />

      {/* ═══════════════ Switch Small ═══════════════ */}
      <ComponentCard
        title="Switch Small"
        description="Standard smaller toggle switch (28 × 16). Uses var(--ds-primary) for active state and var(--ds-lineStrong) for inactive state."
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            padding: "14px 0",
            borderBottom: "1px solid var(--border)",
            marginBottom: 4,
          }}
        >
          <SpecTag label="track"         value="28 × 16" />
          <SpecTag label="knob"          value="10 × 10" />
          <SpecTag label="travel"        value="12px" />
          <SpecTag label="border-radius" value="14px" />
          <SpecTag label="animation"     value="spring(500, 30)" />
        </div>
        <MatrixHeader />
        <SwitchStateRow label="On" checked={true} size="small" />
        <SwitchStateRow label="Off" checked={false} size="small" />
        <InteractiveFooter>
          <DSSwitchInteractive size="small" />
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              color: "var(--muted-foreground)",
              margin: 0,
            }}
          >
            ← Interactive · test states
          </p>
        </InteractiveFooter>
      </ComponentCard>

      {/* ═══════════════ Switch Regular ═══════════════ */}
      <ComponentCard
        title="Switch Regular"
        description="Standard larger toggle switch (34 × 20). Uses var(--ds-primary) for active state and var(--ds-lineStrong) for inactive state."
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            padding: "14px 0",
            borderBottom: "1px solid var(--border)",
            marginBottom: 4,
          }}
        >
          <SpecTag label="track"         value="34 × 20" />
          <SpecTag label="knob"          value="14 × 14" />
          <SpecTag label="travel"        value="14px" />
          <SpecTag label="border-radius" value="14px" />
          <SpecTag label="animation"     value="spring(500, 30)" />
        </div>
        <MatrixHeader />
        <SwitchStateRow label="On" checked={true} size="regular" />
        <SwitchStateRow label="Off" checked={false} size="regular" />
        <InteractiveFooter>
          <DSSwitchInteractive size="regular" />
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              color: "var(--muted-foreground)",
              margin: 0,
            }}
          >
            ← Interactive · test states
          </p>
        </InteractiveFooter>
      </ComponentCard>

      {/* ═══════════════ SwitchContent ═══════════════ */}
      <ComponentCard
        title="SwitchContent"
        description="Segmented icon control — two 18 × 18 slots inside a 38 × 18 container. Active slot indicator slides with spring animation (same stiffness/damping as the D/L knob). Clicking cycles between Dollar ($) and Fee (%) modes."
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            padding: "14px 0",
            borderBottom: "1px solid var(--border)",
            marginBottom: 4,
          }}
        >
          <SpecTag label="container" value="38 × 18" />
          <SpecTag label="slot"       value="18 × 18" />
          <SpecTag label="gap"        value="2px" />
          <SpecTag label="radius"     value="6px" />
          <SpecTag label="animation"  value="spring(500, 30)" />
        </div>
        <MatrixHeader />
        <ContentStateRow label="on  (fee active)"    dollarActive={false} />
        <ContentStateRow label="off (dollar active)" dollarActive={true}  />
        <InteractiveFooter>
          <SwitchContentInteractive />
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              color: "var(--muted-foreground)",
              margin: 0,
            }}
          >
            ← Interactive · click to toggle $/ fee
          </p>
        </InteractiveFooter>
      </ComponentCard>

      {/* ═══════════════ D/L Mode ═══════════════ */}
      <ComponentCard
        title="D/L Mode"
        description="Theme-mode toggle. Same track dimensions as switchRegular (34 × 20). The knob carries a Sun ☀ or Moon ☽ icon overlay — icon colour varies by theme mode."
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            padding: "14px 0",
            borderBottom: "1px solid var(--border)",
            marginBottom: 4,
          }}
        >
          <SpecTag label="size"         value="34 × 20" />
          <SpecTag label="knob"         value="14 × 14 + icon" />
          <SpecTag label="travel"       value="14px" />
          <SpecTag label="border-radius" value="14px" />
        </div>
        <MatrixHeader />
        <DLStateRow label="Light" isLight={true}  />
        <DLStateRow label="Dark"  isLight={false} />
        <InteractiveFooter>
          <DLModeInteractive theme={theme} onToggleTheme={onToggleTheme || (() => {})} />
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              color: "var(--muted-foreground)",
              margin: 0,
            }}
          >
            ← Interactive · click to toggle light / dark
          </p>
        </InteractiveFooter>
      </ComponentCard>
    </div>
  );
}
