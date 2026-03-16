import React, { useState, useRef } from "react";
import { ArrowRight, Star, ChevronRight, Search } from "lucide-react";
import { ComponentCard, SectionHeader, DemoRow } from "./ComponentCard";
import { OptionPill } from "./OptionPill";

/* ═══════════════════════════════════════════════════════════════════
   Size & State definitions
   ═══════════════════════════════════════════════════════════════════ */
type BtnSize = "huge" | "large" | "middle" | "regular" | "small" | "tiny";
type BtnState = "active" | "hover" | "pressed" | "loading" | "inactive" | "disabled";
type BtnType = "primary" | "secondary-yellow" | "secondary-grey" | "third" | "fourth" | "icon" | "text-white" | "text-brand" | "text-link" | "text-link-gray" | "special-buy" | "special-sell";

const SIZE_MAP: Record<BtnSize, { height: number; px: number; radius: number; fontSize: string; iconSize: number }> = {
  huge:    { height: 56, px: 28, radius: 28, fontSize: "var(--text-button-large)", iconSize: 22 },
  large:   { height: 48, px: 24, radius: 24, fontSize: "var(--text-button-large)", iconSize: 20 },
  middle:  { height: 40, px: 20, radius: 20, fontSize: "var(--text-button)",       iconSize: 16 },
  regular: { height: 36, px: 16, radius: 18, fontSize: "var(--text-button)",       iconSize: 15 },
  small:   { height: 32, px: 14, radius: 16, fontSize: "var(--text-table-header)", iconSize: 14 },
  tiny:    { height: 24, px: 10, radius: 12, fontSize: "var(--text-table-header)", iconSize: 12 },
};

const ALL_SIZES: BtnSize[] = ["huge", "large", "middle", "regular", "small", "tiny"];
const SECONDARY_SIZES: BtnSize[] = ["regular", "small", "tiny"];
const SWITCH_SIZES: BtnSize[] = ["tiny", "middle", "large"];
const ALL_STATES: BtnState[] = ["active", "hover", "pressed", "loading", "inactive", "disabled"];

const SIZE_LABELS: Record<BtnSize, string> = {
  huge: "Huge 56px", large: "Large 48px", middle: "Middle 40px",
  regular: "Regular 36px", small: "Small 32px", tiny: "Tiny 24px",
};
const STATE_LABELS: Record<BtnState, string> = {
  active: "Active", hover: "Hover", pressed: "Pressed",
  loading: "Loading", inactive: "Inactive", disabled: "Disabled",
};

/* ══════════════════════════════════════════════════════════════════
   DSButton – the main design-system button component
   ═══════════════════════════════════════════════════════════════════ */
interface DSButtonProps {
  children?: React.ReactNode;
  size?: BtnSize;
  btnType?: BtnType;
  state?: BtnState;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}

/* Primary gradient border overlay */
function PrimaryBorder({ radius, state, size }: { radius: number; state: BtnState; size: BtnSize }) {
  if (state === "disabled") return null;

  let padding = "1px";
  if (size === "huge" || size === "large") padding = "1.4px";
  else if (size === "middle" || size === "regular") padding = "1.2px";
  else padding = "1px";

  return (
    <span
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: radius,
        padding: padding,
        background: "var(--ds-primary-btn-border)",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* Secondary-Yellow gradient border overlay */
function SecondaryYellowBorder({ radius, state, size }: { radius: number; state: BtnState; size: BtnSize }) {
  const isDisabled = state === "disabled";
  const borderGradient = isDisabled
    ? "var(--ds-dialog-line)"
    : "var(--ds-sec-yellow-border)";

  // Different border thickness based on size
  let padding = "1px";
  if (size === "huge" || size === "large") padding = "1.5px";

  return (
    <span
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: radius,
        padding: padding,
        background: borderGradient,
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* Secondary-Grey gradient border overlay (from SVG logo-14/15) */
function SecondaryGreyBorder({ radius, state, size }: { radius: number; state: BtnState; size: BtnSize }) {
  const isDisabled = state === "disabled";
  const borderGradient = isDisabled
    ? "var(--ds-sec-grey-disabled-border)"
    : "var(--ds-sec-grey-border)";
  const opacity = isDisabled ? "var(--ds-sec-grey-disabled-border-opacity, 1)" : "var(--ds-sec-grey-border-opacity, 0.5)";

  let padding = "1px";
  if (size === "huge" || size === "large") padding = "1.5px";

  return (
    <span
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: radius,
        padding: padding,
        background: borderGradient,
        opacity: `calc(${opacity})`,
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* Secondary-Grey dark gradient overlay on fill */
function SecondaryGreyOverlay({ radius, state }: { radius: number; state: BtnState }) {
  const isHover = state === "hover";
  const isDisabled = state === "disabled";
  const overlayOpacity = isDisabled 
    ? "var(--ds-sec-grey-disabled-bg-overlay-opacity, 0)" 
    : isHover 
    ? "var(--ds-sec-grey-bg-hover-overlay-opacity, 0.3)" 
    : "var(--ds-sec-grey-bg-overlay-opacity, 0.5)";

  return (
    <span
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: radius,
        background: "var(--ds-sec-grey-bg-overlay)",
        opacity: `calc(${overlayOpacity})`,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* Secondary-Yellow Loading Bars */
function DSLoadingBars({ btnHeight = 36, barColor }: { btnHeight?: number; barColor?: string }) {
  /* Scale factor: SVG reference is 36px button height with 22×11 bar area */
  const scale = btnHeight / 36;
  const containerW = Math.round(22 * scale);
  const containerH = Math.round(11 * scale);
  const barW = 3.14 * scale;
  const gap = 6.29 * scale; /* center-to-center spacing between bars */

  /* 4 bars: aligned at the bottom (y + h = 11)
     Bar 0: x=0,     y=9, h=2
     Bar 1: x=6.29,  y=8, h=3
     Bar 2: x=12.57, y=6, h=5
     Bar 3: x=18.86, y=5, h=6 */
  const bars = [
    { x: 0,          y: 9 * scale,  h: 2 * scale },
    { x: gap,        y: 8 * scale,  h: 3 * scale },
    { x: gap * 2,    y: 6 * scale,  h: 5 * scale },
    { x: gap * 3,    y: 5 * scale,  h: 6 * scale },
  ];

  return (
    <div
      style={{
        width: containerW,
        height: containerH,
        position: "relative",
        display: "flex",
        zIndex: 1,
      }}
    >
      {bars.map((bar, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: bar.x,
            top: bar.y,
            width: barW,
            height: bar.h,
            borderRadius: 0.5 * scale,
            background: barColor || "var(--ds-sec-yellow-loading-bar, var(--ds-sec-yellow-text))",
            transformOrigin: "center bottom",
            animation: `ds-bar-wave 1s ease-in-out ${i * 0.15}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function DSButton({
  children,
  size = "regular",
  btnType = "primary",
  state = "active",
  leadingIcon,
  trailingIcon,
  style: extraStyle,
  onClick,
}: DSButtonProps) {
  const s = SIZE_MAP[size];
  const isDisabled = state === "disabled" || state === "inactive";
  const isLoading = state === "loading";

  /* ── Per-type style computation ───────────────────────── */
  const computeStyles = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      height: s.height,
      padding: `0 ${s.px}px`,
      borderRadius: s.radius,
      fontFamily: "var(--font-family)",
      fontSize: s.fontSize,
      fontWeight: "var(--font-weight-medium)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
      cursor: isDisabled ? "not-allowed" : "pointer",
      border: "none",
      outline: "none",
      transition: "all 0.15s ease",
      whiteSpace: "nowrap",
      position: "relative",
      overflow: "hidden",
    };

    switch (btnType) {
      /* ── 01 Primary ─────────────────── */
      case "primary": {
        const bg = state === "hover" ? "var(--ds-primary-btn-bg-hover)" : "var(--ds-primary-btn-bg)";
        return {
          ...base,
          background: state === "disabled" ? "var(--ds-interactive-disabled)" : bg,
          color: state === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-primary-btn-text)",
          opacity: state === "pressed" ? 0.7 : state === "inactive" ? 0.3 : 1,
        };
      }

      /* ── 02 Secondary Yellow ────────── */
      case "secondary-yellow": {
        const bgHover = "var(--ds-sec-yellow-bg-hover, rgba(230,188,139,0.25))";
        const bg = state === "hover" ? bgHover : "var(--ds-sec-yellow-bg)";
        return {
          ...base,
          background: state === "disabled"
            ? "var(--ds-interactive-disabled)"
            : `var(--ds-sec-yellow-bg-overlay), ${bg}`,
          color: state === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-sec-yellow-text)",
          opacity: state === "pressed" ? 0.7 : state === "inactive" ? 0.3 : 1,
          border: "none",
          borderRadius: s.radius,
          boxShadow: state === "disabled"
            ? undefined
            : "var(--ds-sec-yellow-inner-shadow)",
        };
      }

      /* ── 02 Secondary Grey ─────────── */
      case "secondary-grey": {
        /* SVG reference (logo-14): #29292A bg + dark gradient overlay + gradient border stroke
           Active: bg #29292A, overlay opacity 0.5, text #CACACB
           Hover:  bg #333334, overlay opacity 0.3, text white
           Disabled: bg rgba(56,56,57,0.5), text #666667, different border */
        const isDisabledState = state === "disabled";
        return {
          ...base,
          background: isDisabledState
            ? "var(--ds-sec-grey-disabled-bg)"
            : state === "hover"
            ? "var(--ds-sec-grey-bg-hover)"
            : "var(--ds-sec-grey-bg)",
          color: isDisabledState
            ? "var(--ds-sec-grey-disabled-text)"
            : state === "hover"
            ? "var(--ds-sec-grey-text-hover)"
            : "var(--ds-sec-grey-text)",
          border: "none",
          boxShadow: isDisabledState
            ? undefined
            : "var(--ds-sec-grey-inner-shadow)",
          opacity: state === "pressed" ? 0.7 : state === "inactive" ? 0.3 : isDisabledState ? "var(--ds-sec-grey-disabled-opacity, 1)" : 1,
        };
      }

      /* ── 03 Third ───────────────────── */
      case "third": {
        /* SVG reference (logo-13): active bg #29292A, text white; hover bg #333334 opacity 0.8 */
        return {
          ...base,
          background: state === "disabled"
            ? "var(--ds-interactive-disabled)"
            : state === "hover"
            ? "var(--ds-interactive-02-hover)"
            : "var(--ds-interactive-02)",
          color: state === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-t_primay)",
          opacity: state === "pressed" ? 0.7 : state === "hover" ? 0.8 : state === "inactive" ? 0.3 : 1,
        };
      }

      /* ── 04 Fourth ──────────────────── */
      case "fourth": {
        /* SVG reference (logo-18): bg #1D1D1E, text #CACACB, specific radius per size */
        const fourthRadiusMap: Record<BtnSize, number> = { huge: 16, large: 12, middle: 8, regular: 8, small: 8, tiny: 6 };
        return {
          ...base,
          borderRadius: fourthRadiusMap[size] || 8,
          background: state === "disabled"
            ? "var(--ds-interactive-disabled)"
            : state === "hover"
            ? "var(--ds-interactive-01-hover, #2A2A2B)"
            : "var(--ds-interactive-01, #1D1D1E)",
          color: state === "disabled"
            ? "var(--ds-t_disabled)"
            : "var(--ds-t_secondary)",
          opacity: state === "pressed" ? 0.7 : state === "hover" ? 0.8 : state === "inactive" ? 0.3 : 1,
        };
      }

      /* ── 05 Icon Button ────────────── */
      case "icon": {
        const dim = s.height;
        return {
          ...base,
          width: dim,
          height: dim,
          padding: 0,
          background: state === "disabled"
            ? "var(--ds-interactive-disabled)"
            : state === "hover"
            ? "var(--ds-interactive-01-hover)"
            : "var(--ds-interactive-01)",
          color: state === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-t_primay)",
          border: `1px solid var(--ds-line)`,
          opacity: state === "pressed" ? 0.7 : state === "inactive" ? 0.3 : 1,
        };
      }

      /* ── 06 Text Button ────────────── */
      case "text-brand": {
        /* Brand variant: active t_link, hover t_linkHover */
        return {
          ...base,
          background: "transparent",
          border: "none",
          padding: "0 4px",
          color: state === "disabled"
            ? "var(--ds-t_disabled)"
            : state === "hover"
            ? "var(--ds-t_linkHover)"
            : "var(--ds-t_link)",
          opacity: state === "pressed" ? 0.7 : state === "inactive" ? 0.3 : 1,
        };
      }
      case "text-white": {
        /* White variant: active white, hover secondary/grey */
        return {
          ...base,
          background: "transparent",
          border: "none",
          padding: "0 4px",
          color: state === "disabled"
            ? "var(--ds-t_disabled)"
            : state === "hover"
            ? "var(--ds-t_secondary, #CACACB)"
            : "var(--ds-t_primay, #FFFFFF)",
          opacity: state === "pressed" ? 0.7 : state === "inactive" ? 0.3 : 1,
        };
      }

      /* ── 08 Text Link ──────────────── */
      case "text-link": {
        /* SVG icon-8.svg: text = white (--ds-t_primay), font = TT Turns Regular, 12px
           Underline color = #7A7A7B (--ds-t_third), dashed ~3px on / ~2px off
           Hover: text dims to --ds-t_secondary (from attached design image)
           Disabled underline = --ds-interactive-disabled */
        const isTextLinkDisabled = state === "disabled";
        return {
          ...base,
          background: "transparent",
          border: "none",
          padding: "0",
          height: "auto",
          overflow: "visible",
          fontWeight: "var(--font-weight-normal)",
          fontFeatureSettings: "'lnum', 'tnum'",
          color: isTextLinkDisabled
            ? "var(--ds-t_disabled)"
            : state === "hover" || state === "pressed"
            ? "var(--ds-t_third)"
            : "var(--ds-t_primay)",
          textDecoration: "none",
          opacity: state === "pressed" ? 0.7 : 1,
        };
      }
      case "text-link-gray": {
        /* SVG icon-8.svg bottom: text = #7A7A7B (--ds-t_third), font = TT Turns Regular
           Underline = #3B3B3C (--ds-lineStrong), dashed ~3px on / ~2px off
           Hover: text brightens to --ds-t_secondary (from attached design image) */
        const isGrayLinkDisabled = state === "disabled";
        return {
          ...base,
          background: "transparent",
          border: "none",
          padding: "0",
          height: "auto",
          overflow: "visible",
          fontWeight: "var(--font-weight-normal)",
          fontFeatureSettings: "'lnum', 'tnum'",
          color: isGrayLinkDisabled
            ? "var(--ds-t_disabled)"
            : state === "hover" || state === "pressed"
            ? "var(--ds-t_secondary)"
            : "var(--ds-t_third)",
          textDecoration: "none",
          opacity: state === "pressed" ? 0.7 : 1,
        };
      }

      /* ── 11 Special Buy ────────────── */
      case "special-buy": {
        return {
          ...base,
          background: state === "disabled"
            ? "var(--ds-interactive-disabled)"
            : state === "hover"
            ? "var(--ds-buyHover)"
            : "var(--ds-buy)",
          color: state === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-t_white)",
          opacity: state === "pressed" ? 0.7 : state === "inactive" ? 0.3 : 1,
        };
      }

      /* ── 11 Special Sell ───────────── */
      case "special-sell": {
        return {
          ...base,
          background: state === "disabled"
            ? "var(--ds-interactive-disabled)"
            : state === "hover"
            ? "var(--ds-sellHover)"
            : "var(--ds-sell)",
          color: state === "disabled" ? "var(--ds-t_disabled)" : "var(--ds-t_white)",
          opacity: state === "pressed" ? 0.7 : state === "inactive" ? 0.3 : 1,
        };
      }

      default:
        return base;
    }
  };

  const computedStyle = computeStyles();

  const content = (
    <button
      disabled={isDisabled}
      onClick={onClick}
      style={{ ...computedStyle, ...extraStyle }}
    >
      {btnType === "primary" && (
        <PrimaryBorder radius={s.radius} state={state} size={size} />
      )}
      {btnType === "secondary-yellow" && (
        <SecondaryYellowBorder radius={s.radius} state={state} size={size} />
      )}
      {btnType === "secondary-grey" && (
        <>
          <SecondaryGreyBorder radius={s.radius} state={state} size={size} />
          <SecondaryGreyOverlay radius={s.radius} state={state} />
        </>
      )}
      {isLoading ? (
        <DSLoadingBars 
          btnHeight={s.height} 
          barColor={
            btnType === "secondary-yellow" ? "var(--ds-sec-yellow-loading-bar, var(--ds-sec-yellow-text))" : 
            btnType === "secondary-grey" ? "var(--ds-sec-grey-loading-bar, #CACACB)" : 
            "currentColor"
          } 
        />
      ) : (
        <>
          {leadingIcon && <span style={{ display: "flex", alignItems: "center", position: "relative", zIndex: 1 }}>{leadingIcon}</span>}
          {(btnType === "text-link" || btnType === "text-link-gray") ? (
            <span style={{ position: "relative", zIndex: 1, display: "inline-flex", flexDirection: "column", alignItems: "stretch" }}>
              <span>{children}</span>
              <span
                style={{
                  display: "block",
                  height: "1px",
                  marginTop: "2px",
                  backgroundImage: (() => {
                    let ulColor: string;
                    if (state === "disabled") {
                      ulColor = "var(--ds-interactive-disabled)";
                    } else if (btnType === "text-link") {
                      /* Black variant: default underline = --ds-t_third, hover = --ds-t_disabled (#666667) */
                      ulColor = (state === "hover" || state === "pressed")
                        ? "var(--ds-t_disabled)"
                        : "var(--ds-t_third)";
                    } else {
                      /* Gray variant: underline = --ds-lineStrong */
                      ulColor = "var(--ds-lineStrong)";
                    }
                    return `repeating-linear-gradient(to right, ${ulColor} 0, ${ulColor} 3px, transparent 3px, transparent 5px)`;
                  })(),
                  backgroundSize: "100% 1px",
                }}
              />
            </span>
          ) : (
            <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
          )}
          {trailingIcon && <span style={{ display: "flex", alignItems: "center", position: "relative", zIndex: 1 }}>{trailingIcon}</span>}
        </>
      )}
    </button>
  );

  return content;
}

/* ═══════════════════════════════════════════════════════════════════
   Type metadata for the configurator
   ══════════════════════════════════════════════════════════════════ */
const TYPE_OPTIONS: { value: BtnType; label: string; sizes: BtnSize[]; states?: BtnState[] }[] = [
  { value: "primary",          label: "01 Primary",         sizes: ALL_SIZES },
  { value: "secondary-yellow", label: "02 Sec · Yellow",    sizes: SECONDARY_SIZES },
  { value: "secondary-grey",   label: "02 Sec · Grey",      sizes: SECONDARY_SIZES },
  { value: "third",            label: "03 Third",           sizes: ALL_SIZES },
  { value: "fourth",           label: "04 Fourth",          sizes: ALL_SIZES },
  { value: "icon",             label: "05 Icon",            sizes: ALL_SIZES },
  { value: "text",             label: "06 Text",            sizes: ALL_SIZES, states: ["active", "hover", "pressed", "disabled"] },
  { value: "text-link",        label: "08 Text Link",       sizes: ALL_SIZES, states: ["active", "hover", "pressed", "disabled"] },
  { value: "special-buy",      label: "11 Buy",             sizes: ALL_SIZES },
  { value: "special-sell",     label: "11 Sell",            sizes: ALL_SIZES },
];

/* ═══════════════════════════════════════════════════════════════════
   Interactive Configurator
   ══════════════════════════════════════════════════════════════════ */
function ButtonConfigurator() {
  const [selType, setSelType] = useState<BtnType>("primary");
  const [selSize, setSelSize] = useState<BtnSize>("regular");
  const [selState, setSelState] = useState<BtnState>("active");
  const [selLines, setSelLines] = useState<1 | 2>(1);

  const typeInfo = TYPE_OPTIONS.find((t) => t.value === selType)!;
  const availSizes = typeInfo.sizes;
  const availStates = typeInfo.states || ALL_STATES;

  /* Reset size if not available in new type */
  const handleTypeChange = (t: BtnType) => {
    setSelType(t);
    const info = TYPE_OPTIONS.find((x) => x.value === t)!;
    if (!info.sizes.includes(selSize)) setSelSize(info.sizes[0]);
    const infoStates = info.states || ALL_STATES;
    if (!infoStates.includes(selState)) setSelState(infoStates[0]);
  };

  const isIcon = selType === "icon";
  const isTextLink = selType === "text-link";
  const sConf = SIZE_MAP[selSize];

  return (
    <ComponentCard title="Interactive Configurator" description="Mix and match type, size, and state to preview any button variant.">
      {/* Type selector */}
      <div style={{ marginBottom: "16px" }}>
        <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
          Type
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {TYPE_OPTIONS.map((t) => (
            <OptionPill key={t.value} label={t.label} active={selType === t.value} onClick={() => handleTypeChange(t.value)} />
          ))}
        </div>
      </div>

      {/* Size selector */}
      <div style={{ marginBottom: "16px" }}>
        <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
          Size
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {availSizes.map((sz) => (
            <OptionPill key={sz} label={SIZE_LABELS[sz]} active={selSize === sz} onClick={() => setSelSize(sz)} />
          ))}
        </div>
      </div>

      {/* State selector */}
      <div style={{ marginBottom: "24px" }}>
        <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
          State
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {availStates.map((st) => (
            <OptionPill key={st} label={STATE_LABELS[st]} active={selState === st} onClick={() => setSelState(st)} />
          ))}
        </div>
      </div>

      {/* Lines selector for special-buy/special-sell */}
      {(selType === "special-buy" || selType === "special-sell") && (
        <div style={{ marginBottom: "24px" }}>
          <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
            Lines
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            <OptionPill label="1 Line" active={selLines === 1} onClick={() => setSelLines(1)} />
            <OptionPill label="2 Lines" active={selLines === 2} onClick={() => setSelLines(2)} />
          </div>
        </div>
      )}

      {/* Preview */}
      <div
        style={{
          padding: "32px",
          background: "var(--ds-bg1)",
          borderRadius: "var(--radius-card)",
          border: "1px solid var(--ds-line)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          minHeight: "100px",
        }}
      >
        {isIcon ? (
          <DSButton btnType="icon" size={selSize} state={selState}>
            <Star size={sConf.iconSize} />
          </DSButton>
        ) : isTextLink ? (
          <DSButton btnType="text-link" size={selSize} state={selState}>
            Learn more
          </DSButton>
        ) : (selType === "special-buy" || selType === "special-sell") && selLines === 2 ? (
          <DSButton btnType={selType} size={selSize} state={selState}>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 0, lineHeight: 1.2 }}>
              <span style={{ fontSize: "inherit", fontWeight: "var(--font-weight-medium)" }}>{selType === "special-buy" ? "Buy / Long" : "Sell / Short"}</span>
              <span style={{ fontSize: "12px", fontWeight: "var(--font-weight-medium)", opacity: 0.9 }}>≈1,000.0 USDT</span>
            </span>
          </DSButton>
        ) : (
          <>
            <DSButton btnType={selType} size={selSize} state={selState}>
              {selType === "special-buy" ? "Buy / Long" : selType === "special-sell" ? "Sell / Short" : "Button"}
            </DSButton>
            <DSButton btnType={selType} size={selSize} state={selState} leadingIcon={<Star size={sConf.iconSize} />}>
              {selType === "special-buy" ? "Buy / Long" : selType === "special-sell" ? "Sell / Short" : "Button"}
            </DSButton>
            <DSButton btnType={selType} size={selSize} state={selState} trailingIcon={<ArrowRight size={sConf.iconSize} />}>
              {selType === "special-buy" ? "Buy / Long" : selType === "special-sell" ? "Sell / Short" : "Button"}
            </DSButton>
          </>
        )}
      </div>
    </ComponentCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   State × Size Grid for a given button type
   ══════════════════════════════════════════════════════════════════ */
function StateGrid({ btnType, label, sizes }: { btnType: BtnType; label: string; sizes: BtnSize[] }) {
  const isIcon = btnType === "icon";

  return (
    <ComponentCard title={label} description={`All states × sizes for ${label}.`}>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "8px 12px", fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", borderBottom: "1px solid var(--ds-line)" }}>
                State
              </th>
              {sizes.map((sz) => (
                <th key={sz} style={{ textAlign: "center", padding: "8px 12px", fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", borderBottom: "1px solid var(--ds-line)" }}>
                  {SIZE_LABELS[sz]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ALL_STATES.map((st) => (
              <tr key={st}>
                <td style={{ padding: "12px", fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)", color: "var(--ds-t_secondary)", borderBottom: "1px solid var(--ds-lineSubtle)", whiteSpace: "nowrap" }}>
                  {STATE_LABELS[st]}
                </td>
                {sizes.map((sz) => (
                  <td key={sz} style={{ padding: "12px", textAlign: "center", borderBottom: "1px solid var(--ds-lineSubtle)" }}>
                    {isIcon ? (
                      <DSButton btnType={btnType} size={sz} state={st}>
                        <Star size={SIZE_MAP[sz].iconSize} />
                      </DSButton>
                    ) : btnType === "text-link" ? (
                      <DSButton btnType={btnType} size={sz} state={st}>
                        Learn more
                      </DSButton>
                    ) : (
                      <DSButton btnType={btnType} size={sz} state={st}>
                        Button
                      </DSButton>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ComponentCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   10. 方形按钮 Square Button (from SVG – 1:1 pixel-perfect)
   ═══════════════════════════════════════════════════════════════════ */

/* Megaphone icon extracted 1:1 from the provided SVG (viewBox 0 0 48 48) */
function MegaphoneIcon({ size = 28, color = "currentColor" }: { size?: number; color?: string }) {
  // To keep 1:1 pixel scale while having a smaller width/height, we adjust the viewBox to tightly center the 28x28 region.
  // Center of 48 is 24. A 28x28 box centered at 24 goes from x=10 to x=38, y=10 to y=38.
  return (
    <svg width={size} height={size} viewBox="10 10 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M29.9354 14.667L29.7713 14.8128L27.5073 16.7998C25.8411 18.2618 23.7338 19.1222 21.5208 19.2462L19.902 19.3337H14.6666V27.5003H17V33.3337H21.6666V27.5988C23.825 27.7519 25.8776 28.605 27.5073 30.0342L29.7713 32.0212L29.9354 32.167H31V14.667H29.9354ZM20.5 27.5331V32.167H18.1666V27.5003H19.902L20.5 27.5331ZM28.2765 17.6748L29.8333 16.3076V30.5264L28.2765 29.1592C26.7307 27.8029 24.8458 26.9097 22.8333 26.567V20.267C24.8421 19.9243 26.7307 19.0311 28.2765 17.6748ZM21.6666 20.4055V26.4321C21.6375 26.4321 21.6119 26.4285 21.5828 26.4285L19.9494 26.3337H15.8333V20.5003H19.9458L21.5791 20.4092C21.6083 20.4092 21.6338 20.4055 21.663 20.4055H21.6666ZM33.3333 21.667H32.1666V25.167H33.3333V21.667Z" fill={color} />
    </svg>
  );
}

/* Custom Star icon from SVG for Dark 32x32 button */
function SquareStarIcon({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  // Original path is within a 32x32 box (x: 206 to 238 in SVG), star is roughly 18x18.
  // Center of 32 is 16. An 18x18 box centered at 16 goes from x=7 to x=25, y=7 to y=25.
  return (
    <svg width={size} height={size} viewBox="7 7 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M21.563 25L16 22.1244L10.437 25L11.32 18.549L7 13.8755L13.107 12.7643L16 7L18.893 12.7643L25 13.8755L20.68 18.549L21.563 25ZM16 20.2986L19.599 22.1597L19.028 17.9844L21.824 14.9613L17.872 14.2418L16.001 10.5115L14.13 14.2418L10.178 14.9613L12.973 17.9844L12.403 22.1597L16.002 20.2986H16Z" fill={color} />
    </svg>
  );
}

/* Square gradient border overlay (reuses primary button gradient pattern) */
function SquarePrimaryBorder({ size, state }: { size: number; state: string }) {
  if (state === "disable" || state === "disabled") return null;
  const radius = size >= 48 ? 16 : size >= 32 ? 8 : 4;
  return (
    <span
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: radius,
        padding: "1px",
        background: "var(--ds-square-primary-border)",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* Square icon button component – two variants: primary (golden) and dark */
type SquareVariant = "primary" | "dark";
type SquareState = "default" | "hover" | "pressed" | "disable";

function SquareButton({ variant, state = "default", dim = 48, iconSize = 28 }: {
  variant: SquareVariant;
  state?: SquareState;
  dim?: number;
  iconSize?: number;
}) {
  const isDisabled = state === "disable" || state === "disabled";
  const isPrimary = variant === "primary";

  const bg = isDisabled
    ? "var(--ds-interactive-disabled)"
    : state === "hover"
    ? isPrimary ? "var(--ds-square-primary-bg-hover)" : "var(--ds-square-dark-bg-hover)"
    : isPrimary ? "var(--ds-square-primary-bg)" : "var(--ds-square-dark-bg)";

  const iconColor = isDisabled
    ? "var(--ds-t_disabled)"
    : isPrimary ? "var(--ds-square-primary-icon)" : "var(--ds-square-dark-icon)";

  const radius = dim >= 48 ? 16 : dim >= 32 ? 8 : 4;

  return (
    <button
      disabled={isDisabled}
      style={{
        width: dim,
        height: dim,
        borderRadius: radius,
        background: bg,
        border: "none",
        outline: "none",
        padding: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: isDisabled ? "not-allowed" : "pointer",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.15s ease",
        opacity: state === "pressed" ? 0.7 : 1,
      }}
    >
      {isPrimary && <SquarePrimaryBorder size={dim} state={state} />}
      <span style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: iconColor }}>
        {dim >= 48
          ? <MegaphoneIcon size={iconSize} color={iconColor} />
          : <SquareStarIcon size={iconSize} color={iconColor} />
        }
      </span>
    </button>
  );
}

function SquareButtonShowcase() {
  const squareStates: SquareState[] = ["default", "hover", "pressed", "disable"];
  const stateLabels: Record<SquareState, string> = { default: "default", hover: "hover", pressed: "pressed", disable: "disable" };

  const thStyle: React.CSSProperties = {
    textAlign: "center", padding: "8px 16px", fontFamily: "var(--font-family)",
    fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
    color: "var(--ds-t_third)", borderBottom: "1px solid var(--ds-line)",
  };
  const tdStyle: React.CSSProperties = {
    padding: "16px 24px", textAlign: "center", borderBottom: "1px solid var(--ds-lineSubtle)",
    verticalAlign: "middle",
  };
  const rowLabelStyle: React.CSSProperties = {
    padding: "16px 16px 16px 0", fontFamily: "var(--font-family)",
    fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
    color: "var(--ds-t_third)", borderBottom: "1px solid var(--ds-lineSubtle)",
    verticalAlign: "middle", whiteSpace: "nowrap",
  };

  return (
    <ComponentCard
      title="10. 方形按钮 Square Button"
      description="一般图标按钮默认为48x48尺寸，其他尺寸可开放自由更改，icon默认为28x28尺寸，icon可替换。The icon button defaults to 48×48, icon defaults to 28×28, both replaceable."
    >
      {/* Size annotation row */}
      <div style={{ display: "flex", gap: "48px", alignItems: "flex-end", marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <SquareButton variant="primary" dim={48} iconSize={28} />
          <div style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", color: "var(--ds-t_link)" }}>
            <span style={{ color: "var(--ds-t_link)" }}>r=16</span>
            <br />
            <span style={{ color: "var(--ds-t_link)" }}>48 × 48</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <SquareButton variant="dark" dim={32} iconSize={18} />
          <div style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", color: "var(--ds-t_link)" }}>
            <span style={{ color: "var(--ds-t_link)" }}>r=8</span>
            <br />
            <span style={{ color: "var(--ds-t_link)" }}>32 × 32</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <SquareButton variant="dark" dim={24} iconSize={13.5} />
          <div style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", color: "var(--ds-t_link)" }}>
            <span style={{ color: "var(--ds-t_link)" }}>r=4</span>
            <br />
            <span style={{ color: "var(--ds-t_link)" }}>24 × 24</span>
          </div>
        </div>
      </div>

      {/* State × Variant grid */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, textAlign: "left", width: 80 }} />
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>Primary </span>
                <span style={{ color: "var(--ds-t_link)" }}>48px</span>
              </th>
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>Dark </span>
                <span style={{ color: "var(--ds-t_link)" }}>48px</span>
              </th>
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>Primary </span>
                <span style={{ color: "var(--ds-t_link)" }}>32px</span>
              </th>
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>Dark </span>
                <span style={{ color: "var(--ds-t_link)" }}>32px</span>
              </th>
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>Primary </span>
                <span style={{ color: "var(--ds-t_link)" }}>24px</span>
              </th>
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>Dark </span>
                <span style={{ color: "var(--ds-t_link)" }}>24px</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {squareStates.map((st) => (
              <tr key={st}>
                <td style={rowLabelStyle}>{stateLabels[st]}</td>
                <td style={tdStyle}><SquareButton variant="primary" state={st} dim={48} iconSize={28} /></td>
                <td style={tdStyle}><SquareButton variant="dark" state={st} dim={48} iconSize={28} /></td>
                <td style={tdStyle}><SquareButton variant="primary" state={st} dim={32} iconSize={18} /></td>
                <td style={tdStyle}><SquareButton variant="dark" state={st} dim={32} iconSize={18} /></td>
                <td style={tdStyle}><SquareButton variant="primary" state={st} dim={24} iconSize={13.5} /></td>
                <td style={tdStyle}><SquareButton variant="dark" state={st} dim={24} iconSize={13.5} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ComponentCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Text Button Showcase (with chevron)
   ══════════════════════════════════════════════════════════════════ */
function TextButtonShowcase() {
  const [colorVariant, setColorVariant] = useState<"brand" | "white">("brand");
  const [iconPosition, setIconPosition] = useState<"trailing" | "leading">("trailing");

  const btnType = colorVariant === "brand" ? "text-brand" : "text-white";

  /* States without loading for text buttons */
  const textBtnStates: BtnState[] = ["active", "hover", "pressed", "inactive", "disabled"];

  return (
    <ComponentCard 
      title="06 Text Buttons" 
      description="Lightweight text buttons. Two forms (Brand/White) and configurable icon position."
    >
      {/* Filters */}
      <div style={{ display: "flex", gap: "32px", marginBottom: "24px", alignItems: "center" }}>
        {/* Color filter with swatches */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span style={{ fontSize: "var(--text-label)", color: "var(--ds-t_secondary)", fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)" }}>Color:</span>
          <div style={{ display: "flex", gap: "6px" }}>
            {/* Brand pill */}
            <button
              onClick={() => setColorVariant("brand")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "5px 14px 5px 10px",
                borderRadius: "20px",
                border: colorVariant === "brand"
                  ? "1.5px solid var(--ds-t_link)"
                  : "1.5px solid var(--ds-line)",
                background: colorVariant === "brand" ? "var(--ds-interactive-01)" : "transparent",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: "var(--ds-t_link)",
                  flexShrink: 0,
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              />
              <span style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-table-header)",
                fontWeight: "var(--font-weight-medium)",
                color: colorVariant === "brand" ? "var(--ds-t_link)" : "var(--ds-t_third)",
              }}>Brand</span>
            </button>
            {/* White pill */}
            <button
              onClick={() => setColorVariant("white")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "5px 14px 5px 10px",
                borderRadius: "20px",
                border: colorVariant === "white"
                  ? "1.5px solid var(--ds-t_primay)"
                  : "1.5px solid var(--ds-line)",
                background: colorVariant === "white" ? "var(--ds-interactive-01)" : "transparent",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: "var(--ds-t_primay)",
                  flexShrink: 0,
                  border: "1px solid var(--ds-line)",
                }}
              />
              <span style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-table-header)",
                fontWeight: "var(--font-weight-medium)",
                color: colorVariant === "white" ? "var(--ds-t_primay)" : "var(--ds-t_third)",
              }}>White</span>
            </button>
          </div>
        </div>

        {/* Icon position filter with visual indicators */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span style={{ fontSize: "var(--text-label)", color: "var(--ds-t_secondary)", fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)" }}>Icon:</span>
          <div style={{ display: "flex", gap: "6px" }}>
            {/* Leading icon pill: [★ Btn] */}
            <button
              onClick={() => setIconPosition("leading")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                padding: "5px 14px",
                borderRadius: "20px",
                border: iconPosition === "leading"
                  ? "1.5px solid var(--ds-primary)"
                  : "1.5px solid var(--ds-line)",
                background: iconPosition === "leading" ? "var(--ds-interactive-01)" : "transparent",
                cursor: "pointer",
                transition: "all 0.15s ease",
                color: iconPosition === "leading" ? "var(--ds-primary)" : "var(--ds-t_third)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-table-header)",
                fontWeight: "var(--font-weight-medium)",
              }}
            >
              <Search size={10} />
              <span>Btn</span>
            </button>
            {/* Trailing icon pill: [Btn ★] */}
            <button
              onClick={() => setIconPosition("trailing")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                padding: "5px 14px",
                borderRadius: "20px",
                border: iconPosition === "trailing"
                  ? "1.5px solid var(--ds-primary)"
                  : "1.5px solid var(--ds-line)",
                background: iconPosition === "trailing" ? "var(--ds-interactive-01)" : "transparent",
                cursor: "pointer",
                transition: "all 0.15s ease",
                color: iconPosition === "trailing" ? "var(--ds-primary)" : "var(--ds-t_third)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-table-header)",
                fontWeight: "var(--font-weight-medium)",
              }}
            >
              <span>Btn</span>
              <ChevronRight size={10} />
            </button>
          </div>
        </div>
      </div>

      <DemoRow label={`With ${iconPosition} icon`}>
        {ALL_SIZES.map((sz) => {
          const Icon = iconPosition === "trailing" ? ChevronRight : Search;
          const iconEl = <Icon size={SIZE_MAP[sz].iconSize} />;
          return (
            <DSButton 
              key={sz} 
              btnType={btnType} 
              size={sz} 
              leadingIcon={iconPosition === "leading" ? iconEl : undefined}
              trailingIcon={iconPosition === "trailing" ? iconEl : undefined}
            >
              View all
            </DSButton>
          );
        })}
      </DemoRow>
      <DemoRow label="States">
        {textBtnStates.map((st) => {
          const Icon = iconPosition === "trailing" ? ChevronRight : Search;
          const iconEl = <Icon size={15} />;
          return (
            <DSButton 
              key={st} 
              btnType={btnType} 
              size="regular" 
              state={st} 
              leadingIcon={iconPosition === "leading" ? iconEl : undefined}
              trailingIcon={iconPosition === "trailing" ? iconEl : undefined}
            >
              {STATE_LABELS[st]}
            </DSButton>
          );
        })}
      </DemoRow>
    </ComponentCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Text Link Showcase
   ══════════════════════════════════════════════════════════════════ */

/* Custom ↗ arrow icon matching logo-23.svg exactly:
   Three elements: horizontal bar (top), vertical bar (right), diagonal line */
function TextLinkArrow({ size = 9, color = "currentColor" }: { size?: number; color?: string }) {
  const sw = size >= 8.5 ? 1.33 : 1.17;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <rect x="0" y="0" width={size} height={sw} fill={color} />
      <rect x={size - sw} y="0" width={sw} height={size} fill={color} />
      <line x1={size - sw * 0.25} y1={sw * 0.5} x2={sw * 0.25} y2={size - sw * 0.5} stroke={color} strokeWidth={sw} />
    </svg>
  );
}

function TextLinkShowcase() {
  /* 01.文字text: Brand color only, 3 font-size rows with size-dependent icon & gap */
  const brandColor = { color: "var(--ds-t_link)", hoverColor: "var(--ds-t_linkHover)" };

  /* From logo-23.svg measurements: fontSize → iconSize, gap */
  const textLinkSizes = [
    { label: "16px", fontSize: "16px",                           iconSize: 9,   gap: 7 },
    { label: "14px", fontSize: "var(--text-button)",             iconSize: 9,   gap: 6 },
    { label: "12px", fontSize: "var(--text-table-header)",       iconSize: 7.5, gap: 5 },
  ];

  return (
    <ComponentCard 
      title="08 Text Links" 
      description="Text links for navigation jumps. Two types: plain colored text (01) and dotted-underline (02). No loading state."
    >
      {/* ── 01. 文字 text ─────────────────────────────── */}
      <div style={{ marginBottom: "32px" }}>
        <p style={{
          fontFamily: "var(--font-family)", fontSize: "var(--text-label)",
          fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_secondary)",
          margin: "0 0 4px",
        }}>
          01. 文字 text
        </p>
        <p style={{
          fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)",
          fontWeight: "var(--font-weight-normal)", color: "var(--ds-t_link)",
          margin: "0 0 16px",
        }}>
          *可使用12~16大小字，icon optional
        </p>

        {/* Grid: 3 font-size rows × 2 columns (Default / Hover) */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ width: 80 }} />
                <th style={{
                  textAlign: "left", padding: "8px 24px", fontFamily: "var(--font-family)",
                  fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_third)",
                }}>Default</th>
                <th style={{
                  textAlign: "left", padding: "8px 24px", fontFamily: "var(--font-family)",
                  fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_third)",
                }}>Hover/Pressed</th>
              </tr>
            </thead>
            <tbody>
              {textLinkSizes.map((row) => (
                <tr key={row.label}>
                  <td style={{
                    padding: "12px 12px 12px 0", fontFamily: "var(--font-family)",
                    fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_third)", verticalAlign: "middle",
                  }}>{row.label}</td>
                  {/* Default */}
                  <td style={{ padding: "12px 24px", verticalAlign: "middle" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: `${row.gap}px`,
                      fontFamily: "var(--font-family)", fontSize: row.fontSize,
                      fontWeight: "var(--font-weight-medium)", color: brandColor.color,
                      cursor: "pointer",
                    }}>
                      Text link
                      <TextLinkArrow size={row.iconSize} />
                    </span>
                  </td>
                  {/* Hover/Pressed */}
                  <td style={{ padding: "12px 24px", verticalAlign: "middle" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: `${row.gap}px`,
                      fontFamily: "var(--font-family)", fontSize: row.fontSize,
                      fontWeight: "var(--font-weight-medium)", color: brandColor.hoverColor,
                      cursor: "pointer",
                    }}>
                      Text link
                      <TextLinkArrow size={row.iconSize} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 02. 虚线下划线 Dotted underline ──────────── */}
      <div>
        <p style={{
          fontFamily: "var(--font-family)", fontSize: "var(--text-label)",
          fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_secondary)",
          margin: "0 0 4px",
        }}>
          02. 虚线下划线 Dotted underline
        </p>
        <p style={{
          fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)",
          fontWeight: "var(--font-weight-normal)", color: "var(--ds-t_link)",
          margin: "0 0 2px",
        }}>
          *文字大小视段落内容而定，可使用12~14大小字
        </p>
        <p style={{
          fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)",
          fontWeight: "var(--font-weight-normal)", color: "var(--ds-t_link)",
          margin: "0 0 2px",
        }}>
          regular/small → body3 (14)
        </p>
        <p style={{
          fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)",
          fontWeight: "var(--font-weight-normal)", color: "var(--ds-t_link)",
          margin: "0 0 16px",
        }}>
          tiny → caption1 (12)
        </p>

        {/* Grid: 2 color rows × 2 columns */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ width: 80 }} />
                <th style={{
                  textAlign: "left", padding: "8px 24px", fontFamily: "var(--font-family)",
                  fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_third)",
                }}>Default</th>
                <th style={{
                  textAlign: "left", padding: "8px 24px", fontFamily: "var(--font-family)",
                  fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_third)",
                }}>Hover/Pressed</th>
              </tr>
            </thead>
            <tbody>
              {/* Black / Primary row */}
              <tr>
                <td style={{
                  padding: "16px 12px 16px 0", fontFamily: "var(--font-family)",
                  fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_third)", verticalAlign: "middle",
                }}>Black</td>
                <td style={{ padding: "16px 24px", verticalAlign: "middle" }}>
                  <DSButton btnType="text-link" size="regular" state="active">View more</DSButton>
                </td>
                <td style={{ padding: "16px 24px", verticalAlign: "middle" }}>
                  <DSButton btnType="text-link" size="regular" state="hover">View more</DSButton>
                </td>
              </tr>
              {/* Gray row */}
              <tr>
                <td style={{
                  padding: "16px 12px 16px 0", fontFamily: "var(--font-family)",
                  fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_third)", verticalAlign: "middle",
                }}>Gray</td>
                <td style={{ padding: "16px 24px", verticalAlign: "middle" }}>
                  <DSButton btnType="text-link-gray" size="regular" state="active">View more</DSButton>
                </td>
                <td style={{ padding: "16px 24px", verticalAlign: "middle" }}>
                  <DSButton btnType="text-link-gray" size="regular" state="hover">View more</DSButton>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </ComponentCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Buy / Sell – 2-Line Button Component (from SVG logo-21)
   ═════════════════════════════════════��═════════════════════════════ */
interface TwoLineBtnProps {
  type: "buy" | "sell";
  state?: "active" | "hover";
  mainText: string;
  subText: string;
}

function TwoLineTradeButton({ type, state = "active", mainText, subText }: TwoLineBtnProps) {
  const bg = type === "buy"
    ? (state === "hover" ? "var(--ds-buyHover)" : "var(--ds-buy)")
    : (state === "hover" ? "var(--ds-sellHover)" : "var(--ds-sell)");

  return (
    <button
      style={{
        height: 40,
        padding: "0 20px",
        borderRadius: 20,
        background: bg,
        color: "var(--ds-t_white)",
        border: "none",
        outline: "none",
        cursor: "pointer",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0px",
        whiteSpace: "nowrap",
        fontFamily: "var(--font-family)",
        transition: "all 0.15s ease",
        lineHeight: "1.3",
      }}
    >
      <span style={{
        fontSize: "var(--text-button)",
        fontWeight: "var(--font-weight-medium)",
        fontFamily: "var(--font-family)",
        lineHeight: "1.3",
      }}>
        {mainText}
      </span>
      <span style={{
        fontSize: "var(--text-table-header)",
        fontWeight: "var(--font-weight-normal)",
        fontFamily: "var(--font-family)",
        lineHeight: "1.3",
        opacity: 0.85,
      }}>
        {subText}
      </span>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Buy / Sell Showcase
   ═══════════════════════════════════════════════════════════════════ */
function BuySellShowcase() {
  /* Table header style */
  const thStyle: React.CSSProperties = {
    textAlign: "center", padding: "8px 16px", fontFamily: "var(--font-family)",
    fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
    color: "var(--ds-t_third)", borderBottom: "1px solid var(--ds-line)",
  };
  const tdStyle: React.CSSProperties = {
    padding: "16px", textAlign: "center", borderBottom: "1px solid var(--ds-lineSubtle)",
    verticalAlign: "middle",
  };
  const rowLabelStyle: React.CSSProperties = {
    padding: "16px 16px 16px 0", fontFamily: "var(--font-family)",
    fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-normal)",
    color: "var(--ds-t_third)", borderBottom: "1px solid var(--ds-lineSubtle)",
    verticalAlign: "middle", whiteSpace: "nowrap",
  };

  return (
    <ComponentCard title="11 Special – Buy / Sell" description="Trading action buttons with semantic colors. Single-line and 2-line variants.">
      {/* SVG-accurate grid: Middle 40px | Regular 36px | 2 Line 40px */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, textAlign: "left", width: 80 }} />
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>Middle </span>
                <span style={{ color: "var(--ds-t_link)" }}>40px</span>
              </th>
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>Regular </span>
                <span style={{ color: "var(--ds-t_link)" }}>36px</span>
              </th>
              <th style={thStyle}>
                <span style={{ color: "var(--ds-t_secondary)" }}>2 line </span>
                <span style={{ color: "var(--ds-t_link)" }}>40px</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Normal Buy */}
            <tr>
              <td style={rowLabelStyle}>Normal</td>
              <td style={tdStyle}>
                <DSButton btnType="special-buy" size="middle">Buy / Long</DSButton>
              </td>
              <td style={tdStyle}>
                <DSButton btnType="special-buy" size="regular">Buy / Long</DSButton>
              </td>
              <td style={tdStyle}>
                <TwoLineTradeButton type="buy" mainText="Buy / Long" subText="≈1,000.0 USDT" />
              </td>
            </tr>
            {/* Hover Buy */}
            <tr>
              <td style={rowLabelStyle}>Hover</td>
              <td style={tdStyle}>
                <DSButton btnType="special-buy" size="middle" state="hover">Buy / Long</DSButton>
              </td>
              <td style={tdStyle}>
                <DSButton btnType="special-buy" size="regular" state="hover">Buy / Long</DSButton>
              </td>
              <td style={tdStyle}>
                <TwoLineTradeButton type="buy" state="hover" mainText="Buy / Long" subText="≈1,000.0 USDT" />
              </td>
            </tr>
            {/* Normal Sell */}
            <tr>
              <td style={rowLabelStyle} />
              <td style={tdStyle}>
                <DSButton btnType="special-sell" size="middle">Sell / Short</DSButton>
              </td>
              <td style={tdStyle}>
                <DSButton btnType="special-sell" size="regular">Sell / Short</DSButton>
              </td>
              <td style={tdStyle}>
                <TwoLineTradeButton type="sell" mainText="Sell / Short" subText="≈1,000.0 USDT" />
              </td>
            </tr>
            {/* Hover Sell */}
            <tr>
              <td style={rowLabelStyle} />
              <td style={tdStyle}>
                <DSButton btnType="special-sell" size="middle" state="hover">Sell / Short</DSButton>
              </td>
              <td style={tdStyle}>
                <DSButton btnType="special-sell" size="regular" state="hover">Sell / Short</DSButton>
              </td>
              <td style={tdStyle}>
                <TwoLineTradeButton type="sell" state="hover" mainText="Sell / Short" subText="≈1,000.0 USDT" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* States rows */}
      <div style={{ marginTop: "24px" }}>
        <DemoRow label="Buy states">
          {ALL_STATES.map((st) => (
            <DSButton key={st} btnType="special-buy" size="regular" state={st}>
              {STATE_LABELS[st]}
            </DSButton>
          ))}
        </DemoRow>
        <DemoRow label="Sell states">
          {ALL_STATES.map((st) => (
            <DSButton key={st} btnType="special-sell" size="regular" state={st}>
              {STATE_LABELS[st]}
            </DSButton>
          ))}
        </DemoRow>
      </div>
    </ComponentCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ButtonsSection – the exported page section
   ═══════════════════════════════════════════════════════════════════ */
export function ButtonsSection() {
  return (
    <div>
      <SectionHeader
        title="Buttons"
        description="All 8 button type families across 6 sizes and 6 interactive states. Every variant uses design-system tokens for colors, spacing, radius, and typography."
      />

      {/* Interactive configurator */}
      <ButtonConfigurator />

      {/* State × Size grids for each type */}
      <StateGrid btnType="primary"          label="01 Primary"              sizes={ALL_SIZES} />
      <StateGrid btnType="secondary-yellow" label="02 Secondary · Yellow"   sizes={SECONDARY_SIZES} />
      <StateGrid btnType="secondary-grey"   label="02 Secondary · Grey"     sizes={SECONDARY_SIZES} />
      <StateGrid btnType="third"            label="03 Third"                sizes={ALL_SIZES} />
      <StateGrid btnType="fourth"           label="04 Fourth"               sizes={ALL_SIZES} />

      {/* Specialized showcases */}
      <SquareButtonShowcase />
      <TextButtonShowcase />
      <TextLinkShowcase />
      <BuySellShowcase />
    </div>
  );
}