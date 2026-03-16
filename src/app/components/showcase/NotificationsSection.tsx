import { useState, useEffect } from "react";
import { X, Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ComponentCard, SectionHeader } from "./ComponentCard";
import { OptionPill } from "./OptionPill";
import { DSButton } from "./ButtonsSection";
import { DSSlider } from "./SliderComponent";
import darkScreenImg from "figma:asset/79fd2e400082648210479b12c30e3798314bb610.png";
import lightScreenImg from "figma:asset/b2120ca44f0ae5f40b52a16ad72b0bfa688e4c0a.png";
import notifOverlaySvg from "../../../imports/Frame_2121317525-1.svg";
import defaultIconUrl from "../../../imports/pasted_text/icon-20.svg";

/* ===================================================================
   Type definitions
   =================================================================== */

type NotifType = "level1" | "level2" | "level3" | "warning";
type NotifState =
  | "basic"
  | "basic_link"
  | "navigate"
  | "closable"
  | "closable_link";
type NotifSize = "middle" | "small";

interface TypeConfig {
  label: string;
  subLabel: string;
  accentColor: string;
  bgColor: string;
  bgOpacity: number;
  linkColor: string;
  hasBlur: boolean;
}

function useTheme() {
  const [isLight, setIsLight] = useState(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("light")
  );

  useEffect(() => {
    const html = document.documentElement;
    const observer = new MutationObserver(() => {
      setIsLight(html.classList.contains("light"));
    });
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    setIsLight(html.classList.contains("light"));
    return () => observer.disconnect();
  }, []);

  return isLight;
}

const getTypeConfigs = (isLight: boolean): Record<NotifType, TypeConfig> => ({
  level1: {
    label: "Level 1",
    subLabel: "01.\u4e00\u7ea7\u901a\u77e5\uff08\u53ef\u66f4\u6362\u56fe\u6807\uff09",
    accentColor: isLight ? "var(--ds-highlight)" : "var(--ds-primary)",
    bgColor: isLight ? "var(--ds-t_warning)" : "var(--ds-primaryAccent-01)",
    bgOpacity: 0.15,
    linkColor: isLight ? "var(--ds-t_link)" : "var(--ds-primaryAccent-01)",
    hasBlur: true,
  },
  level2: {
    label: "Level 2",
    subLabel: "02.\u4e8c\u7ea7\u901a\u77e5\uff08\u53ef\u66f4\u6362\u56fe\u6807/\u5173\u95ed\uff09",
    accentColor: isLight ? "var(--ds-t_primay)" : "var(--ds-t_secondary)",
    bgColor: isLight ? "var(--ds-interactive-bg)" : "var(--ds-interactive-03)",
    bgOpacity: isLight ? 0.9 : 0.5,
    linkColor: isLight ? "var(--ds-t_link)" : "var(--ds-primaryAccent-01)",
    hasBlur: true,
  },
  level3: {
    label: "Level 3",
    subLabel: "03.\u4e09\u7ea7\u901a\u77e5\uff08\u4e0d\u53ef\u66f4\u6362\u56fe\u6807\uff09",
    accentColor: "var(--ds-t_third)",
    bgColor: isLight ? "var(--ds-interactive-bg)" : "var(--ds-interactive-03)",
    bgOpacity: isLight ? 0.9 : 0.5,
    linkColor: isLight ? "var(--ds-t_link)" : "var(--ds-primaryAccent-01)",
    hasBlur: true,
  },
  warning: {
    label: "Warning",
    subLabel: "04.\u8b66\u793a\u901a\u77e5\uff08\u4e0d\u53ef\u66f4\u6362\u56fe\u6807\uff09",
    accentColor: "var(--ds-t_error)",
    bgColor: "var(--ds-t_error)",
    bgOpacity: isLight ? 0.3 : 0.1,
    linkColor: isLight ? "var(--ds-t_link)" : "var(--ds-primaryAccent-01)",
    hasBlur: true,
  },
});

const stateOptions: { id: NotifState; label: string; zhLabel: string }[] = [
  { id: "basic", label: "Not closable", zhLabel: "\u5355\u6761\u4fe1\u606f+\u4e0d\u53ef\u5173\u95ed" },
  { id: "basic_link", label: "Not closable + Link", zhLabel: "\u5355\u6761\u4fe1\u606f+\u4e0d\u53ef\u5173\u95ed+link" },
  { id: "navigate", label: "Navigate", zhLabel: "\u5355\u6761\u4fe1\u606f+\u8df3\u8f6c" },
  { id: "closable", label: "Closable", zhLabel: "\u5355\u6761\u4fe1\u606f+\u53ef\u5173\u95ed" },
  { id: "closable_link", label: "Closable + Link", zhLabel: "\u5355\u6761\u4fe1\u606f+\u53ef\u5173\u95ed+link" },
];

const typeOptions: { id: NotifType; label: string }[] = [
  { id: "level1", label: "Level 1" },
  { id: "level2", label: "Level 2" },
  { id: "level3", label: "Level 3" },
  { id: "warning", label: "Warning" },
];

const sizeOptions: { id: NotifSize; label: string }[] = [
  { id: "middle", label: "Middle" },
  { id: "small", label: "Small" },
];

type TextDisplayMode = "default" | "fold";
type TextColorMode = "warning" | "tip";

/* ===================================================================
   Info Circle Icon — 1:1 from logo-42.svg paths
   =================================================================== */
function InfoCircleIcon({ color, size = 20 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="25 19 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M34.1654 32.3333L35.832 32.3333L35.832 28.1666L34.1654 28.1666L34.1654 32.3333Z" fill={color} />
      <path d="M34.1654 27.3333L35.832 27.3333L35.832 25.6666L34.1654 25.6666L34.1654 27.3333Z" fill={color} />
      <path d="M30.2847 24.2859C27.6812 26.8894 27.6812 31.1105 30.2847 33.714C32.8881 36.3175 37.1092 36.3175 39.7127 33.714C42.3162 31.1105 42.3162 26.8894 39.7127 24.2859L40.8913 23.1074C44.1456 26.3617 44.1456 31.6381 40.8913 34.8925C37.6369 38.1468 32.3605 38.1468 29.1061 34.8925C25.8518 31.6381 25.8518 26.3617 29.1061 23.1074C32.3605 19.853 37.6369 19.853 40.8913 23.1074L39.7127 24.2859C37.1092 21.6824 32.8881 21.6824 30.2847 24.2859Z" fill={color} />
    </svg>
  );
}

/* ===================================================================
   Chevron Right Icon — 1:1 from logo-42.svg path
   =================================================================== */
function ChevronRightIcon({ size = 12 }: { size?: number }) {
  const aspect = 6.777 / 12.374;
  const w = size * aspect;
  return (
    <svg width={w} height={size} viewBox="333.027 22.8127 6.777 12.3744" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M333.617 22.8127L333.027 23.402L338.625 28.9999L333.027 34.5979L333.617 35.1871L339.804 28.9999L333.617 22.8127Z" fill="currentColor" />
    </svg>
  );
}

/* ===================================================================
   Notification Box — shared wrapper matching SVG rect specs
   =================================================================== */
function NotifBox({
  cfg,
  isLight,
  children,
  style,
}: {
  cfg: TypeConfig;
  isLight: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const boxShadow = `inset 0 0.5px 0 0 color-mix(in srgb, ${cfg.accentColor} 12%, transparent), var(--elevation-sm)`;

  return (
    <div
      style={{
        position: "relative",
        borderRadius: "var(--radius-card, 12px)",
        overflow: "hidden",
        backdropFilter: cfg.hasBlur ? "blur(12px)" : undefined,
        WebkitBackdropFilter: cfg.hasBlur ? "blur(12px)" : undefined,
        boxShadow,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "var(--radius-card, 12px)",
          background: cfg.bgColor,
          opacity: cfg.bgOpacity,
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}

/* ===================================================================
   Bar Notification (Small)
   =================================================================== */
function BarNotif({ cfg, state, isLight }: { cfg: TypeConfig; state: NotifState; isLight: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  const hasClose = state === "closable" || state === "closable_link";
  const hasLink = state === "basic_link" || state === "closable_link";
  const hasChevron = state === "navigate";

  if (dismissed) {
    return (
      <button
        onClick={() => setDismissed(false)}
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-caption2)",
          lineHeight: "var(--line-height-caption2)",
          color: "var(--ds-t_third)",
          background: "none",
          border: "1px dashed var(--ds-line)",
          borderRadius: "var(--radius-sm, 12px)",
          padding: "10px 12px",
          cursor: "pointer",
          width: "100%",
        }}
      >
        Reset
      </button>
    );
  }

  return (
    <NotifBox cfg={cfg} isLight={isLight}>
      <div style={{ display: "flex", gap: "8px", padding: "13px", alignItems: "flex-start" }}>
        <span style={{ color: cfg.accentColor, flexShrink: 0, display: "flex", marginTop: "1px" }}>
          <InfoCircleIcon color={cfg.accentColor} size={16} />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-caption1)",
              lineHeight: "var(--line-height-caption1)",
              fontWeight: "var(--font-weight-demibold)",
              color: cfg.accentColor,
            }}
          >
            Notification
          </p>
          <p
            style={{
              margin: "2px 0 0",
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-caption2)",
              lineHeight: "var(--line-height-caption2)",
              fontWeight: "var(--font-weight-normal)",
              color: cfg.accentColor,
            }}
          >
            How to Withdraw? View guide now
            {hasLink && (
              <span
                style={{
                  marginLeft: "4px",
                  color: cfg.linkColor,
                  cursor: "pointer",
                  textDecoration: "none",
                }}
              >
                View more
              </span>
            )}
          </p>
        </div>
        {hasChevron && (
          <span
            style={{
              color: "var(--ds-t_third)",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 16,
              height: 16,
              marginTop: "2px",
            }}
          >
            <ChevronRightIcon size={10} />
          </span>
        )}
        {hasClose && (
          <button
            onClick={() => setDismissed(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--ds-t_third)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 16,
              height: 16,
              padding: 0,
              flexShrink: 0,
              marginTop: "2px",
            }}
          >
            <X size={14} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </NotifBox>
  );
}

/* ===================================================================
   Card Notification (Middle)
   Icon sizes from icon-17.svg: chevron 6.777×12.374, X ≈ same visual weight
   Both icons use a unified 20×20 container for consistent alignment.
   =================================================================== */
function CardNotif({ cfg, state, isLight }: { cfg: TypeConfig; state: NotifState; isLight: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  const hasClose = state === "closable" || state === "closable_link";
  const hasLink = state === "basic_link" || state === "closable_link";
  const hasChevron = state === "navigate";

  if (dismissed) {
    return (
      <button
        onClick={() => setDismissed(false)}
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-caption1)",
          lineHeight: "var(--line-height-caption1)",
          color: "var(--ds-t_third)",
          background: "none",
          border: "1px dashed var(--ds-line)",
          borderRadius: "var(--radius-sm, 12px)",
          padding: "16px",
          cursor: "pointer",
          width: "100%",
        }}
      >
        Reset
      </button>
    );
  }

  return (
    <NotifBox cfg={cfg} isLight={isLight}>
      <div style={{ display: "flex", gap: "10px", padding: "16px", alignItems: "flex-start" }}>
        <span style={{ color: cfg.accentColor, flexShrink: 0, display: "flex", marginTop: "1px" }}>
          <InfoCircleIcon color={cfg.accentColor} size={20} />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-body1)",
              lineHeight: "var(--line-height-body1)",
              fontWeight: "var(--font-weight-demibold)",
              color: cfg.accentColor,
            }}
          >
            Notification
          </p>
          <p
            style={{
              margin: "4px 0 0",
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-body2)",
              lineHeight: "var(--line-height-body2)",
              fontWeight: "var(--font-weight-normal)",
              color: cfg.accentColor,
            }}
          >
            How to Withdraw? View guide now
          </p>
          {hasLink && (
            <p
              style={{
                margin: "4px 0 0",
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-body2)",
                lineHeight: "var(--line-height-body2)",
                fontWeight: "var(--font-weight-normal)",
                color: cfg.linkColor,
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              View more
            </p>
          )}
        </div>
        {hasChevron && (
          <span
            style={{
              color: "var(--ds-t_third)",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 20,
              height: 20,
              marginTop: "2px",
            }}
          >
            <ChevronRightIcon size={14} />
          </span>
        )}
        {hasClose && (
          <button
            onClick={() => setDismissed(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--ds-t_third)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 20,
              height: 20,
              padding: 0,
              flexShrink: 0,
              marginTop: "2px",
            }}
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </NotifBox>
  );
}

/* ===================================================================
   Text Warning / Text Tips
   =================================================================== */
function TextNotif({ variant }: { variant: "warning" | "tip" }) {
  const isWarning = variant === "warning";
  const color = isWarning ? "var(--ds-t_error)" : "var(--ds-t_third)";

  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "4px" }}>
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-caption1)",
          lineHeight: "var(--line-height-caption1)",
          color,
          flexShrink: 0,
        }}
      >
        *
      </span>
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-caption1)",
          lineHeight: "var(--line-height-caption1)",
          color,
        }}
      >
        Don&apos;t send NFTs to this address.
        <br />
        Deposit via smart contracts are not supported with the exception of ETH via ERC20.
      </span>
    </div>
  );
}

/* ===================================================================
   Fold Chevron Icon — 1:1 from logo-48.svg
   SVG bounds: 9.899×5.421 (down), rotated 180° for up
   =================================================================== */
function FoldChevronIcon({ direction = "down", size = 10 }: { direction?: "down" | "up"; size?: number }) {
  const aspect = 9.899 / 5.421;
  const w = size * aspect;
  return (
    <svg
      width={w}
      height={size}
      viewBox="332.051 5.30443 9.899 5.42117"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: direction === "up" ? "rotate(180deg)" : undefined }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M332.051 5.77584L332.522 5.30443L337.001 9.78278L341.479 5.30443L341.95 5.77584L337.001 10.7256L332.051 5.77584Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ===================================================================
   Fold Text Notification — collapsible text with chevron toggle
   =================================================================== */
const FOLD_TEXT_FULL =
  "The data presented is for informational purposes only, It\u2019s provided by CoinMarketCap, and shown on an \u201cas is\u201d basis, without representation or warranty or any kind. Risk Warning";
const FOLD_TEXT_COLLAPSED =
  "The data presented is for informational purposes only, It\u2019s provided by CoinMarketCap, and shown on an \u201cas";

function FoldTextNotif({ variant }: { variant: "warning" | "tip" }) {
  const [expanded, setExpanded] = useState(false);
  const [chevronHover, setChevronHover] = useState(false);
  const isWarning = variant === "warning";
  const textColor = isWarning ? "var(--ds-t_error)" : "var(--ds-t_third)";
  const chevronColor = chevronHover ? "var(--ds-t_primay)" : "var(--ds-t_third)";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "4px",
        cursor: "pointer",
      }}
      onClick={() => setExpanded((v) => !v)}
    >
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-caption1)",
          lineHeight: "var(--line-height-caption1)",
          color: textColor,
          flexShrink: 0,
        }}
      >
        *
      </span>
      <span
        style={{
          flex: 1,
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-caption1)",
          lineHeight: "var(--line-height-caption1)",
          color: textColor,
        }}
      >
        {expanded ? FOLD_TEXT_FULL : FOLD_TEXT_COLLAPSED}
      </span>
      <span
        onMouseEnter={() => setChevronHover(true)}
        onMouseLeave={() => setChevronHover(false)}
        style={{
          color: chevronColor,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: "4px",
          transition: "color 0.15s ease",
        }}
      >
        <FoldChevronIcon direction={expanded ? "up" : "down"} size={6} />
      </span>
    </div>
  );
}

/* ===================================================================
   Configurator label helper
   =================================================================== */
const labelStyle: React.CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-family)",
  fontSize: "var(--text-table-header)",
  lineHeight: "var(--line-height-caption1)",
  fontWeight: "var(--font-weight-medium)",
  color: "var(--ds-t_third)",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
};

/* ===================================================================
   Sample Dialog Card — 1:1 from logo-47.svg
   Padding: 29px left, 30px right, 29px top (from SVG card edge)
   Card: 420px wide, 534px tall, rx=32
   =================================================================== */
function SampleDialogCard({
  cfg,
  size,
  state,
  isLight,
}: {
  cfg: TypeConfig;
  size: NotifSize;
  state: NotifState;
  isLight: boolean;
}) {
  const [sliderVal, setSliderVal] = useState(80);
  const [leverageVal, setLeverageVal] = useState(200);

  const infoRows = [
    { label: "Maximum position", value: "2,500.00 USDT" },
    { label: "Maximum leverage at current position", value: "200x" },
    { label: "Current leverage", value: "125x" },
  ];

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 420,
        borderRadius: "var(--radius-xl, 32px)",
        background: "var(--ds-dialog)",
        border: "2px solid transparent",
        backgroundClip: "padding-box",
        position: "relative",
        overflow: "hidden",
        boxShadow: "var(--ds-tab-selected-shadow)",
      }}
    >
      {/* Gradient border overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "var(--radius-xl, 32px)",
          padding: "2px",
          background: "var(--ds-dialog-line)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── Title Bar (1:1 from logo-47.svg: padding 29px left, 30px right, 29px top) ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "29px 30px 0 29px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-subtitle2)",
            fontWeight: "var(--font-weight-demibold)",
            color: "var(--ds-t_primay)",
          }}
        >
          Adjust level average
        </span>
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--ds-t_third)",
            display: "flex",
            padding: "4px",
          }}
        >
          <X size={16} />
        </button>
      </div>

      {/* ── Subtitle (from SVG: "Level average" at y≈76) ── */}
      <div style={{ padding: "20px 30px 0 29px" }}>
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-caption1)",
            lineHeight: "var(--line-height-caption1)",
            color: "var(--ds-t_third)",
          }}
        >
          Level average
        </span>
      </div>

      {/* ── Input Field (from SVG: rect x=39,y=96 w=372 h=40 rx=8 fill=#1D1D1E) ── */}
      <div
        style={{
          margin: "12px 30px 0 29px",
          height: 40,
          borderRadius: 8,
          background: "var(--ds-interactive-01)",
          display: "flex",
          alignItems: "center",
          padding: "0 12px",
        }}
      >
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--ds-t_third)",
            display: "flex",
            padding: "4px",
          }}
        >
          <Minus size={14} />
        </button>
        <span
          style={{
            flex: 1,
            textAlign: "center",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-body1)",
            fontWeight: "var(--font-weight-demibold)",
            color: "var(--ds-t_primay)",
          }}
        >
          {leverageVal}x
        </span>
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--ds-t_third)",
            display: "flex",
            padding: "4px",
          }}
          onClick={() => setLeverageVal((v) => Math.min(v + 25, 200))}
        >
          <Plus size={14} />
        </button>
      </div>

      {/* ── Slider (from SVG: y≈164, track w=372 h=4, marks at 0/25/50/75/100) ── */}
      <div style={{ padding: "20px 30px 0 29px" }}>
        <DSSlider
          value={sliderVal}
          onChange={(v) => {
            setSliderVal(v);
            setLeverageVal(Math.round((v / 100) * 200));
          }}
          marks={[0, 25, 50, 75, 100]}
          variant="trade"
        />
      </div>

      {/* ── Info Section (from SVG: rect y=196 w=371 h=109 rx=7.5 stroke=#2E2E2F) ── */}
      <div
        style={{
          margin: "20px 30px 0 29px",
          border: "1px solid var(--ds-line)",
          borderRadius: 8,
          padding: "12px 16px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        {infoRows.map((row) => (
          <div
            key={row.label}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-caption1)",
                lineHeight: "var(--line-height-caption1)",
                color: "var(--ds-t_third)",
              }}
            >
              {row.label}
            </span>
            <span
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-caption1)",
                lineHeight: "var(--line-height-caption1)",
                fontWeight: "var(--font-weight-medium)",
                color: "var(--ds-t_secondary)",
              }}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* ── Notification Embedded ── */}
      <div style={{ padding: "16px 30px 0 29px" }}>
        {size === "middle" ? (
          <CardNotif cfg={cfg} state={state} isLight={isLight} />
        ) : (
          <BarNotif cfg={cfg} state={state} isLight={isLight} />
        )}
      </div>

      {/* ── Primary Button (01 Primary from ButtonsSection) ── */}
      <div style={{ padding: "20px 30px 29px 29px" }}>
        <DSButton btnType="primary" size="middle" state="active" style={{ width: "100%" }}>
          Confirm
        </DSButton>
      </div>
    </div>
  );
}

/* ===================================================================
   Full Screen Sample — static background image only (dark/light)
   =================================================================== */
function FullScreenSample({ isLight }: { isLight: boolean }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        borderRadius: "var(--radius-sm, 12px)",
        border: "1px solid var(--ds-lineSubtle)",
        background: "var(--ds-bg1)",
        overflow: "hidden",
      }}
    >
      <img
        src={isLight ? lightScreenImg : darkScreenImg}
        alt="Trading screen sample"
        style={{
          display: "block",
          width: "100%",
          height: "auto",
        }}
      />
    </div>
  );
}

/* ===================================================================
   Push Notification Types & Config — 1:1 from logo-49.svg
   Card: 257×48, rx=16, backdrop-filter blur(24px)
   Icon container: 23×23, rx=7.5 with colored stroke
   6 color variants, 2 modes (auto-dismiss / closable)
   =================================================================== */
type PushColor = "default" | "primary" | "success" | "error" | "warning" | "custom";
type PushMode = "auto" | "closable";

interface PushColorConfig {
  label: string;
  bgFill: string;
  bgOpacityDark: number;
  bgOpacityLight: number;
  iconStroke: string;
  iconStrokeOpacity: number;
  accentColor: string;
}

const pushColorConfigs: Record<PushColor, PushColorConfig> = {
  default: {
    label: "Default",
    bgFill: "var(--ds-interactive-03)",
    bgOpacityDark: 0.15,
    bgOpacityLight: 0.15,
    iconStroke: "transparent",
    iconStrokeOpacity: 0,
    accentColor: "var(--ds-t_primay)",
  },
  primary: {
    label: "Primary",
    bgFill: "var(--ds-primaryAccent-01)",
    bgOpacityDark: 0.15,
    bgOpacityLight: 0.15,
    iconStroke: "var(--ds-primaryAccent-01)",
    iconStrokeOpacity: 0.15,
    accentColor: "var(--ds-primaryAccent-01)",
  },
  success: {
    label: "Success",
    bgFill: "var(--ds-t_success)",
    bgOpacityDark: 0.2,
    bgOpacityLight: 0.3,
    iconStroke: "var(--ds-t_success)",
    iconStrokeOpacity: 0.2,
    accentColor: "var(--ds-t_success)",
  },
  error: {
    label: "Error",
    bgFill: "var(--ds-t_error)",
    bgOpacityDark: 0.1,
    bgOpacityLight: 0.3,
    iconStroke: "var(--ds-t_error)",
    iconStrokeOpacity: 0.1,
    accentColor: "var(--ds-t_error)",
  },
  warning: {
    label: "Warning",
    bgFill: "var(--ds-t_warning)",
    bgOpacityDark: 0.15,
    bgOpacityLight: 0.15,
    iconStroke: "var(--ds-t_warning)",
    iconStrokeOpacity: 0.15,
    accentColor: "var(--ds-t_warning)",
  },
  custom: {
    label: "Custom",
    bgFill: "var(--ds-interactive-03)",
    bgOpacityDark: 0.15,
    bgOpacityLight: 0.15,
    iconStroke: "var(--ds-interactive-03)",
    iconStrokeOpacity: 0.5,
    accentColor: "var(--ds-t_primay)",
  },
};

const pushColorOptions: { id: PushColor; label: string }[] = [
  { id: "primary", label: "Primary" },
  { id: "success", label: "Success" },
  { id: "error", label: "Error" },
  { id: "warning", label: "Warning" },
  { id: "custom", label: "Custom Icon" },
];

const pushModeOptions: { id: PushMode; label: string; zhLabel: string }[] = [
  { id: "auto", label: "Auto dismiss", zhLabel: "\u81ea\u52a8\u6d88\u5931" },
  { id: "closable", label: "Closable", zhLabel: "\u53ef\u5173\u95ed" },
];

const pushTitleOptions = [
  { id: true, label: "With Title", zhLabel: "带标题" },
  { id: false, label: "No Title", zhLabel: "无标题" },
];

type PushDirection = "down" | "up";

const pushDirectionOptions: { id: PushDirection; label: string; zhLabel: string }[] = [
  { id: "down", label: "Slide Down", zhLabel: "向下出现" },
  { id: "up", label: "Slide Up", zhLabel: "向上出现" },
];

/* Push notification primary icon — 1:1 from icon-set-3.svg */
function PrimaryPushIcon() {
  return (
    <div style={{ width: 24, height: 24, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg
        width="27"
        height="26"
        viewBox="0 0 27 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, display: "block" }}
      >
        <rect x="1.5" y="0.5" width="23" height="23" rx="7.5" stroke="var(--ds-primaryAccent-01)" strokeOpacity="0.15"/>
        <g filter="url(#filter0_d_31_2)">
          <path d="M18.332 10.0002H19.6654V12.6668H18.332V10.0002Z" fill="url(#paint0_linear_31_2)"/>
          <path d="M17.6654 5.3335V17.3335H16.9264L16.8132 17.2332L15.2415 15.8713C14.1108 14.8913 12.687 14.3057 11.1895 14.2007L9.96484 14.1336H6.33203V8.53337H9.96484L11.0879 8.47347C12.6234 8.38847 14.0854 7.79821 15.2415 6.79574L16.8132 5.43376L16.9264 5.3335H17.6654ZM16.1152 7.80355C14.7343 9.00095 12.99 9.70363 11.1615 9.80485H11.1589L10.0358 9.86475L10.0007 9.8667H7.66536V12.8003H10.0013L10.0384 12.8022L11.2624 12.87H11.2728L11.2826 12.8706C13.0654 12.9956 14.7642 13.6926 16.1152 14.8634L16.332 15.0509V7.6154L16.1152 7.80355Z" fill="url(#paint1_linear_31_2)"/>
          <path d="M8.9987 13.3335V16.6668H10.332V13.3335H11.6654V18.0002H7.66536V13.3335H8.9987Z" fill="url(#paint2_linear_31_2)"/>
          <path d="M10.9987 9.3335H12.332V13.3335H10.9987V9.3335Z" fill="url(#paint3_linear_31_2)"/>
          <path d="M18.165 4.8335V9.50049H20.165V13.1665H18.165V17.8335H16.7373L16.5947 17.7075L16.4814 17.6079V17.6069L14.9141 16.2495C14.1237 15.5646 13.1783 15.0864 12.165 14.8511V18.5005H7.16504V14.6333H5.83203V8.03369H9.93848L11.0605 7.97412L11.3271 7.95361C12.6544 7.82491 13.9094 7.28957 14.9141 6.41846V6.41748L16.4814 5.06006L16.5947 4.95947L16.7373 4.8335H18.165ZM9.49902 16.1665H9.83203V14.6333H9.49902V16.1665ZM15.832 8.66357C14.9282 9.3154 13.9092 9.78548 12.832 10.0542V12.6128C13.9088 12.8814 14.9279 13.3518 15.832 14.0034V8.66357ZM10.0625 10.3628L10.0635 10.3638L10.0283 10.3657L10.0146 10.3667H8.16504V13.3003H10.0146L10.0273 13.3013L10.0645 13.3032H10.0664L10.499 13.3267V10.3403L10.0625 10.3628Z" stroke="url(#paint4_linear_31_2)" strokeOpacity="0.1"/>
        </g>
        <defs>
          <filter id="filter0_d_31_2" x="1" y="1" width="24" height="24" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="1"/>
            <feGaussianBlur stdDeviation="2"/>
            <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.722629 0 0 0 0 0.414438 0 0 0 0.3 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_31_2"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_31_2" result="shape"/>
          </filter>
          <linearGradient id="paint0_linear_31_2" x1="19.6654" y1="17.995" x2="7.04596" y2="16.1204" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFEDCE"/>
            <stop offset="1" stopColor="#F0CBA4"/>
          </linearGradient>
          <linearGradient id="paint1_linear_31_2" x1="19.6654" y1="17.995" x2="7.04596" y2="16.1204" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFEDCE"/>
            <stop offset="1" stopColor="#F0CBA4"/>
          </linearGradient>
          <linearGradient id="paint2_linear_31_2" x1="19.6654" y1="17.995" x2="7.04596" y2="16.1204" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFEDCE"/>
            <stop offset="1" stopColor="#F0CBA4"/>
          </linearGradient>
          <linearGradient id="paint3_linear_31_2" x1="19.6654" y1="17.995" x2="7.04596" y2="16.1204" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFEDCE"/>
            <stop offset="1" stopColor="#F0CBA4"/>
          </linearGradient>
          <linearGradient id="paint4_linear_31_2" x1="19.6654" y1="17.995" x2="7.04596" y2="16.1204" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFEDCE"/>
            <stop offset="1" stopColor="#BE8D5B"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* Push notification success icon — 1:1 from icon-set-3.svg */
function SuccessPushIcon() {
  return (
    <div style={{ width: 24, height: 24, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg
        width="27"
        height="26"
        viewBox="0 70.6133 27 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, display: "block" }}
      >
        <rect x="1.5" y="71.1133" width="23" height="23" rx="7.5" stroke="var(--ds-t_success)" strokeOpacity="0.2"/>
        <g filter="url(#filter1_d_31_2)">
          <path d="M17.0915 78.943C17.5265 78.5049 18.2336 78.5031 18.6709 78.939C19.1081 79.3748 19.1099 80.0833 18.6749 80.5214L11.9605 87.2835C11.7509 87.4946 11.4659 87.6133 11.1688 87.6133C10.8716 87.6133 10.5867 87.4946 10.3771 87.2835L7.32509 84.2098C6.89008 83.7717 6.89186 83.0632 7.32912 82.6273C7.76638 82.1915 8.47345 82.1934 8.90845 82.6315L11.1688 84.9078L17.0915 78.943Z" fill="url(#paint5_linear_31_2)"/>
          <path d="M16.7363 78.5908C17.3661 77.9565 18.3903 77.9541 19.0234 78.585C19.656 79.2155 19.6586 80.2403 19.0293 80.874L12.3154 87.6357C12.0499 87.9031 11.7007 88.0684 11.3291 88.1055L11.1689 88.1133C10.7384 88.1133 10.3258 87.9412 10.0225 87.6357L6.9707 84.5625C6.34142 83.9287 6.34396 82.904 6.97656 82.2734C7.6097 81.6425 8.63391 81.6451 9.26367 82.2793L11.168 84.1973L16.7363 78.5908Z" stroke="url(#paint6_linear_31_2)" strokeOpacity="0.2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <defs>
          <filter id="filter1_d_31_2" x="0" y="72.6133" width="26" height="23" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="1"/>
            <feGaussianBlur stdDeviation="3"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0.258824 0 0 0 0 0.811765 0 0 0 0 0 0 0 0 0.6 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_31_2"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_31_2" result="shape"/>
          </filter>
          <linearGradient id="paint5_linear_31_2" x1="19.0014" y1="91.3469" x2="4.09615" y2="77.6404" gradientUnits="userSpaceOnUse">
            <stop stopColor="#14B77D"/>
            <stop offset="1" stopColor="#42CF00"/>
          </linearGradient>
          <linearGradient id="paint6_linear_31_2" x1="4.14805" y1="77.584" x2="19.0533" y2="91.2905" gradientUnits="userSpaceOnUse">
            <stop stopColor="#14B77D"/>
            <stop offset="1" stopColor="#80FF44"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* Push notification error icon — 1:1 from icon-set-3.svg */
function ErrorPushIcon() {
  return (
    <div style={{ width: 24, height: 24, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg
        width="27"
        height="26"
        viewBox="0 200.613 27 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, display: "block" }}
      >
        <rect x="1.5" y="201.113" width="23" height="23" rx="7.5" stroke="var(--ds-t_error)" strokeOpacity="0.1"/>
        <g filter="url(#filter2_d_31_2)">
          <path d="M17.9091 213C17.9091 210.289 15.7112 208.091 13 208.091C10.2888 208.091 8.09091 210.289 8.09091 213C8.09091 215.711 10.2888 217.909 13 217.909C15.7112 217.909 17.9091 215.711 17.9091 213ZM19 213C19 216.314 16.3137 219 13 219C9.68629 219 7 216.314 7 213C7 209.686 9.68629 207 13 207C16.3137 207 19 209.686 19 213Z" fill="url(#paint7_linear_31_2)"/>
          <path d="M14.2507 210.978C14.4637 210.765 14.809 210.765 15.022 210.978C15.235 211.191 15.235 211.536 15.022 211.749L11.7493 215.022C11.5363 215.235 11.191 215.235 10.978 215.022C10.765 214.809 10.765 214.464 10.978 214.251L14.2507 210.978Z" fill="url(#paint8_linear_31_2)"/>
          <path d="M10.978 210.978C11.191 210.765 11.5363 210.765 11.7493 210.978L15.022 214.251C15.235 214.464 15.235 214.809 15.022 215.022C14.809 215.235 14.4637 215.235 14.2507 215.022L10.978 211.749C10.765 211.536 10.765 211.191 10.978 210.978Z" fill="url(#paint9_linear_31_2)"/>
          <path d="M13 206.5C16.5899 206.5 19.5 209.41 19.5 213C19.5 216.59 16.5899 219.5 13 219.5C9.41015 219.5 6.5 216.59 6.5 213C6.5 209.41 9.41015 206.5 13 206.5ZM13 208.591C10.5649 208.591 8.59082 210.565 8.59082 213C8.59082 215.435 10.5649 217.409 13 217.409C15.4351 217.409 17.4092 215.435 17.4092 213C17.4092 210.565 15.4351 208.591 13 208.591ZM13.8975 210.624C14.3058 210.216 14.9678 210.216 15.376 210.624C15.7841 211.032 15.7839 211.694 15.376 212.103L14.4785 213L15.376 213.897C15.7839 214.306 15.7841 214.968 15.376 215.376C14.9678 215.784 14.3058 215.784 13.8975 215.376L13 214.479L12.1025 215.376C11.6942 215.784 11.0322 215.784 10.624 215.376C10.2159 214.968 10.2161 214.306 10.624 213.897L11.5215 213L10.624 212.103C10.2161 211.694 10.2159 211.032 10.624 210.624C11.0322 210.216 11.6942 210.216 12.1025 210.624L13 211.521L13.8975 210.624Z" stroke="url(#paint10_linear_31_2)" strokeOpacity="0.2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <defs>
          <filter id="filter2_d_31_2" x="0" y="201" width="26" height="26" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="1"/>
            <feGaussianBlur stdDeviation="3"/>
            <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.117647 0 0 0 0 0.109804 0 0 0 0.6 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_31_2"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_31_2" result="shape"/>
          </filter>
          <linearGradient id="paint7_linear_31_2" x1="6.50391" y1="207" x2="18.5039" y2="219" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF5370"/>
            <stop offset="1" stopColor="#FF1E1C"/>
          </linearGradient>
          <linearGradient id="paint8_linear_31_2" x1="6.50391" y1="207" x2="18.5039" y2="219" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF5370"/>
            <stop offset="1" stopColor="#FF1E1C"/>
          </linearGradient>
          <linearGradient id="paint9_linear_31_2" x1="6.50391" y1="207" x2="18.5039" y2="219" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF5370"/>
            <stop offset="1" stopColor="#FF1E1C"/>
          </linearGradient>
          <linearGradient id="paint10_linear_31_2" x1="18.5039" y1="219" x2="6.50391" y2="207" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF5370"/>
            <stop offset="1" stopColor="#BE0200"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* Push notification warning icon — 1:1 from logo-52.svg */
function WarningPushIcon() {
  return (
    <div style={{ width: 24, height: 24, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg
        width="27"
        height="26"
        viewBox="0 0 27 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, display: "block" }}
      >
        <rect x="1.5" y="0.5" width="23" height="23" rx="7.5" stroke="#E6BC8B" strokeOpacity="0.15" />
        <g filter="url(#filter0_d_545_15455)">
        <path
          d="M13.5 6C13.8134 6 14.1213 6.08456 14.3921 6.24475C14.6621 6.40457 14.8858 6.63401 15.0402 6.90992L19.763 15.3018L19.8178 15.4061C19.9375 15.6527 19.9999 15.9246 20 16.2006C20.0001 16.5162 19.9188 16.8266 19.7636 17.1C19.6083 17.3734 19.3845 17.6002 19.1154 17.7582C18.8464 17.9162 18.541 17.9997 18.2303 18H8.78185V17.9994C8.47146 18.0013 8.16602 17.921 7.89612 17.7652C7.6246 17.6085 7.39841 17.3816 7.24104 17.1076C7.08375 16.8338 7.0007 16.5224 7 16.2053C6.99933 15.889 7.08104 15.5783 7.23643 15.3042L11.9598 6.90992C12.1142 6.63392 12.3384 6.4046 12.6085 6.24475C12.8792 6.08462 13.1867 6.00002 13.5 6ZM13.5 7.19918C13.3957 7.1992 13.2932 7.22727 13.203 7.28057C13.1128 7.33397 13.0377 7.4108 12.9862 7.50307L12.9856 7.50483L8.26171 15.8991L8.25998 15.9014C8.20793 15.993 8.18075 16.0973 8.18098 16.203C8.18126 16.3085 8.20881 16.4122 8.26114 16.5034C8.31359 16.5947 8.38918 16.6707 8.47969 16.7229C8.57013 16.7751 8.67265 16.8017 8.77666 16.8008H18.2291C18.3327 16.8007 18.4347 16.7732 18.5244 16.7206C18.614 16.668 18.6883 16.5921 18.74 16.501C18.7918 16.4099 18.819 16.3064 18.819 16.2012C18.819 16.096 18.7918 15.9925 18.74 15.9014L18.7389 15.8991L14.015 7.50483L14.0138 7.50307C13.9623 7.41085 13.8878 7.33395 13.7976 7.28057C13.7073 7.22717 13.6045 7.19918 13.5 7.19918ZM13.5121 14.4025C13.8381 14.4026 14.1026 14.671 14.1026 15.002C14.1026 15.3331 13.8381 15.6015 13.5121 15.6016H13.5058C13.1798 15.6015 12.9153 15.3331 12.9153 15.002C12.9153 14.671 13.1798 14.4026 13.5058 14.4025H13.5121ZM12.9153 12.6037V10.2053C12.9153 9.87427 13.1798 9.60588 13.5058 9.60574C13.8319 9.60574 14.0963 9.87418 14.0963 10.2053V12.6037C14.0963 12.9348 13.8319 13.2033 13.5058 13.2033C13.1798 13.2031 12.9153 12.9347 12.9153 12.6037Z"
          fill="url(#paint0_linear_545_15455)"
        />
        <path
          d="M13.6504 5.50488C14.0013 5.52846 14.3424 5.63455 14.6465 5.81445L14.7734 5.89551C15.0628 6.09375 15.303 6.35705 15.4756 6.66504L20.1992 15.0566L20.2061 15.0693L20.2607 15.1738L20.2676 15.1875C20.4205 15.5025 20.4998 15.8491 20.5 16.2002C20.5001 16.6014 20.3966 16.9972 20.1982 17.3467C19.9997 17.6963 19.7129 17.987 19.3682 18.1895C19.0663 18.3666 18.7285 18.4714 18.3809 18.4951L18.2305 18.5H8.78223C8.77711 18.5 8.77168 18.4982 8.7666 18.498C8.37423 18.4972 7.98828 18.3955 7.64648 18.1982C7.29813 17.9972 7.00862 17.7063 6.80762 17.3564C6.60675 17.0067 6.50088 16.6095 6.5 16.2061C6.4992 15.8031 6.6036 15.4072 6.80176 15.0576L11.5244 6.66504C11.7218 6.3127 12.0077 6.01911 12.3535 5.81445C12.7007 5.60906 13.0965 5.50002 13.5 5.5L13.6504 5.50488ZM13.457 7.70996C13.4429 7.71834 13.4312 7.73203 13.4229 7.74707L13.4219 7.74609C13.4213 7.74717 13.4215 7.74892 13.4209 7.75L8.69727 16.1445C8.69647 16.1459 8.69514 16.147 8.69434 16.1484C8.68583 16.1634 8.68062 16.1824 8.68066 16.2021C8.68079 16.2212 8.68598 16.2391 8.69434 16.2539C8.70338 16.2696 8.71624 16.2824 8.72949 16.29C8.74187 16.2972 8.7568 16.3009 8.77246 16.3008H18.2285C18.2441 16.3008 18.2591 16.2963 18.2715 16.2891C18.284 16.2816 18.2965 16.27 18.3057 16.2539C18.3144 16.2384 18.3193 16.22 18.3193 16.2012C18.3193 16.1818 18.3142 16.1635 18.3057 16.1484C18.3047 16.1468 18.3036 16.1452 18.3027 16.1436L13.5791 7.75H13.5781C13.5776 7.74912 13.5776 7.74795 13.5771 7.74707C13.5681 7.73085 13.5559 7.71862 13.543 7.71094C13.5301 7.70332 13.5152 7.69922 13.5 7.69922C13.4855 7.69924 13.4704 7.70211 13.457 7.70996ZM13.5127 13.9023C14.1215 13.9028 14.6025 14.402 14.6025 15.002C14.6025 15.602 14.1216 16.1011 13.5127 16.1016H13.5059C12.8969 16.1013 12.415 15.6021 12.415 15.002C12.4151 14.4018 12.8969 13.9026 13.5059 13.9023H13.5127ZM13.5059 9.10547C14.1152 9.10552 14.5965 9.60517 14.5967 10.2051V12.6035C14.5967 13.2035 14.1153 13.7031 13.5059 13.7031C12.8969 13.7029 12.415 13.2037 12.415 12.6035V10.2051C12.4152 9.60501 12.897 9.10573 13.5059 9.10547Z"
          stroke="url(#paint1_linear_545_15455)"
          strokeOpacity="0.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_545_15455"
          x="0"
          y="0"
          width="27"
          height="26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="3" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.996078 0 0 0 0 0.788235 0 0 0 0 0.0117647 0 0 0 0.6 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_545_15455"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_545_15455"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_545_15455"
          x1="7"
          y1="6"
          x2="20"
          y2="18"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFE57F" />
          <stop offset="1" stopColor="#FEC903" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_545_15455"
          x1="13.5"
          y1="6"
          x2="13.5"
          y2="18"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FEC903" />
          <stop offset="1" stopColor="#7B6100" />
        </linearGradient>
      </defs>
    </svg>
    </div>
  );
}

/* Push notification SVG icons — 1:1 from icon-set-3.svg / logo-52.svg / icon-20.svg */
function PushSpriteIcon({ type }: { type: PushColor }) {
  /* Default icon uses icon-20.svg directly for 1:1 fidelity (embedded raster + clip-path) */
  if (type === "default") {
    return (
      <img
        src={defaultIconUrl}
        width={24}
        height={24}
        alt=""
        style={{ flexShrink: 0, borderRadius: 6, display: "block" }}
      />
    );
  }

  if (type === "custom") {
    return (
      <div
        style={{
          width: 24,
          height: 24,
          flexShrink: 0,
          borderRadius: 6,
          background: "var(--ds-interactive-02)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px dashed var(--ds-line)"
        }}
      >
        <span style={{ fontSize: 14 }}>🚀</span>
      </div>
    );
  }

  if (type === "warning") {
    return <WarningPushIcon />;
  }
  
  if (type === "primary") {
    return <PrimaryPushIcon />;
  }
  
  if (type === "success") {
    return <SuccessPushIcon />;
  }
  
  if (type === "error") {
    return <ErrorPushIcon />;
  }

  return null;
}

/* Push Close X icon — 1:1 from logo-49.svg X path */
function PushCloseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.411 6.0001L0.991 10.4195L1.581 11.0087L6 6.5893L10.419 11.0087L11.009 10.4195L6.589 6.0001L11.009 1.5806L10.419 0.9914L6 5.4108L1.581 0.9914L0.991 1.5807L5.411 6.0001Z"
        fill="var(--ds-t_third)"
      />
    </svg>
  );
}

/* ===================================================================
   Push Notification Component
   - Bounce/fast slide-down animation from top
   - Auto-dismiss after 4.5s if mode=auto
   - Closable with X icon if mode=closable
   - 1:1 from logo-49.svg: 257×48, rx=16, blur(24px)
   =================================================================== */
function PushNotification({
  colorType,
  mode,
  visible,
  hasTitle,
  direction = "down",
  contentSize = "short",
  onDismiss,
}: {
  colorType: PushColor;
  mode: PushMode;
  visible: boolean;
  hasTitle: boolean;
  direction?: PushDirection;
  contentSize?: "short" | "long";
  onDismiss: () => void;
}) {
  const isLight = useTheme();
  const cfg = pushColorConfigs[colorType];
  const bgOpacity = isLight ? cfg.bgOpacityLight : cfg.bgOpacityDark;
  const isClosable = mode === "closable";

  /* Slide offset based on direction */
  const slideOffset = direction === "down" ? -60 : 60; // We keep direction parameter for animation but always position at bottom right

  /* Auto-dismiss time based on content size */
  const dismissTime = contentSize === "long" ? 6000 : 3000;

  useEffect(() => {
    if (!visible || isClosable) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, dismissTime);
    return () => clearTimeout(timer);
  }, [visible, isClosable, onDismiss, dismissTime]);

  const shortText = "Here's notification text.";
  const longText = "This is a much longer notification text designed to exceed a single line and demonstrate the two-line truncation with an ellipsis at the end of the second line.";
  const contentText = contentSize === "long" ? longText : shortText;

  const isLarge = hasTitle || contentSize === "long";
  const maxWidth = isLarge ? 355 : 257;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: slideOffset, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: slideOffset, opacity: 0 }}
          transition={{
            duration: 0.25,
            ease: "linear",
          }}
          className="backdrop-blur-[24px]"
          style={{
            position: "absolute",
            bottom: 16,
            right: 16,
            width: "100%",
            maxWidth,
            borderRadius: "var(--radius-card, 16px)",
            overflow: "hidden",
            zIndex: 50,
          }}
        >
          {/* Glass base layer — provides the frosted foundation */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "var(--radius-card, 16px)",
              background: isLight
                ? "rgba(255,255,255,0.55)"
                : "rgba(30,30,30,0.45)",
              pointerEvents: "none",
            }}
          />
          {/* Color tint layer */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "var(--radius-card, 16px)",
              background: cfg.bgFill,
              opacity: bgOpacity,
              pointerEvents: "none",
            }}
          />

          {/* Content */}
          <div
            style={{
              position: "relative",
              display: "flex",
              gap: "12px",
              padding: "12px 16px",
              alignItems: (!hasTitle && contentSize === "short") ? "center" : "flex-start",
            }}
          >
            {/* Embedded 1:1 SVG Icon Sprite */}
            <PushSpriteIcon type={colorType} />

            {/* Text */}
            <div style={{ flex: 1, minWidth: 0, paddingRight: isClosable ? "24px" : "0" }}>
              {hasTitle && (
                <p
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--text-body2)",
                    lineHeight: "var(--line-height-body2)",
                    fontWeight: "var(--font-weight-demibold)",
                    color: "var(--ds-t_primay)",
                    display: "-webkit-box",
                    WebkitLineClamp: 1,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}
                >
                  Notification Title That Might Be Very Long And Overflow
                </p>
              )}
              <p
                style={{
                  margin: hasTitle ? "2px 0 0" : "0",
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-caption1)",
                  lineHeight: "var(--line-height-caption1)",
                  fontWeight: "var(--font-weight-normal)",
                  color: hasTitle ? "var(--ds-t_secondary)" : "var(--ds-t_primay)",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}
              >
                {contentText}
              </p>
            </div>

            {/* Close X — only for closable mode */}
            {isClosable && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDismiss();
                }}
                className="absolute right-[20px] top-[16px]"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                  width: "12px",
                  height: "12px",
                }}
              >
                <PushCloseIcon />
              </button>
            )}
          </div>

          {/* Auto-dismiss progress bar */}
          {!isClosable && visible && (
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: dismissTime / 1000, ease: "linear" }}
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 2,
                background: cfg.accentColor,
                transformOrigin: "left",
                opacity: 0.6,
              }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* PushPreviewCanvas removed — preview is now inline in the grid layout */

/* ===================================================================
   Main Section Export
   =================================================================== */
export function NotificationsSection() {
  const isLight = useTheme();
  const [activeType, setActiveType] = useState<NotifType>("level1");
  const [activeState, setActiveState] = useState<NotifState>("basic");
  const [activeSize, setActiveSize] = useState<NotifSize>("middle");
  const [textColor, setTextColor] = useState<TextColorMode>("warning");
  const [textDisplay, setTextDisplay] = useState<TextDisplayMode>("default");
  const [pushColor, setPushColor] = useState<PushColor>("primary");
  const [pushMode, setPushMode] = useState<PushMode>("auto");
  const [pushTitle, setPushTitle] = useState<boolean>(true);
  const [pushDirection, setPushDirection] = useState<PushDirection>("down");
  const [pushVisible, setPushVisible] = useState(true);
  const [pushKey, setPushKey] = useState(0);

  const cfg = getTypeConfigs(isLight)[activeType];

  const [pushContentSize, setPushContentSize] = useState<"short" | "long">("short");

  const triggerPush = () => {
    setPushVisible(false);
    setTimeout(() => {
      setPushKey((k) => k + 1);
      setPushVisible(true);
    }, 100);
  };

  return (
    <div>
      <SectionHeader
        title="Notifications"
        description="Due to different usage scenarios and different levels of display information, we divide them into 4 types of notification prompt controls, 1 type of text warning, and 1 type of text tips."
      />

      {/* -- Main Interactive Area (Type + Sample in one big frame) -- */}
      <ComponentCard
        title="Type"
        noPad
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "600px" }}>
          {/* -- Left Area: Configurator & Basic Preview -- */}
          <div style={{ padding: "24px", borderRight: "1px solid var(--ds-line)", display: "flex", flexDirection: "column" }}>
            {/* Filter controls */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>
              {/* Type selector */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <p style={labelStyle}>Type</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {typeOptions.map((opt) => (
                    <OptionPill
                      key={opt.id}
                      label={opt.label}
                      active={activeType === opt.id}
                      onClick={() => setActiveType(opt.id)}
                    />
                  ))}
                </div>
              </div>

              {/* State selector */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <p style={labelStyle}>State</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {stateOptions.map((opt) => (
                    <OptionPill
                      key={opt.id}
                      label={opt.zhLabel}
                      active={activeState === opt.id}
                      onClick={() => setActiveState(opt.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Size selector */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <p style={labelStyle}>Size</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {sizeOptions.map((opt) => (
                    <OptionPill
                      key={opt.id}
                      label={opt.label}
                      active={activeSize === opt.id}
                      onClick={() => setActiveSize(opt.id)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{
                height: "1px",
                background: "var(--ds-line)",
                margin: "24px 0",
              }}
            />

            {/* Preview Area */}
            <div
              style={{
                padding: "32px 24px",
                borderRadius: "var(--radius-card)",
                background: "var(--ds-bg1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: "100%", maxWidth: "345px" }}>
                {activeSize === "middle" ? (
                  <CardNotif
                    key={`${activeType}-${activeState}-card`}
                    cfg={cfg}
                    state={activeState}
                    isLight={isLight}
                  />
                ) : (
                  <BarNotif
                    key={`${activeType}-${activeState}-bar`}
                    cfg={cfg}
                    state={activeState}
                    isLight={isLight}
                  />
                )}
              </div>
            </div>
          </div>

          {/* -- Right Area: Sample -- */}
          <div
            className="ds-scrollbar-module"
            style={{
              padding: "24px",
              background: "var(--ds-bg1)",
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
              gap: "24px",
            }}
          >
            {/* Sample header */}
            <div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-subtitle1)",
                  fontWeight: "var(--font-weight-demibold)",
                  color: "var(--ds-t_primay)",
                }}
              >
                Sample
              </h3>
            </div>

            {/* Dialog Card Sample (from logo-47.svg) */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <SampleDialogCard
                cfg={cfg}
                size={activeSize}
                state={activeState}
                isLight={isLight}
              />
            </div>

            {/* Full Screen Sample (from background images) */}
            <FullScreenSample
              isLight={isLight}
            />
          </div>
        </div>
      </ComponentCard>

      {/* -- Text Notifications --------------------------------------- */}
      <ComponentCard
        title="Text Notifications"
        noPad
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* ── Filter controls ── */}
          <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Color filter */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <p style={labelStyle}>{"\u989c\u8272"} / Color</p>
              <div style={{ display: "flex", gap: "6px" }}>
                <OptionPill
                  label={"\u6587\u5b57\u8b66\u793a / Warning"}
                  active={textColor === "warning"}
                  onClick={() => setTextColor("warning")}
                />
                <OptionPill
                  label={"\u6587\u5b57\u63d0\u793a / Text tips"}
                  active={textColor === "tip"}
                  onClick={() => setTextColor("tip")}
                />
              </div>
            </div>
            {/* Display mode filter */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <p style={labelStyle}>{"\u5c55\u73b0\u5f62\u5f0f"} / Display</p>
              <div style={{ display: "flex", gap: "6px" }}>
                <OptionPill
                  label={"\u9ed8\u8ba4\u6587\u5b57\u5c55\u793a / Default"}
                  active={textDisplay === "default"}
                  onClick={() => setTextDisplay("default")}
                />
                <OptionPill
                  label={"\u6298\u53e0\u6587\u5b57\u5c55\u793a / Fold"}
                  active={textDisplay === "fold"}
                  onClick={() => setTextDisplay("fold")}
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "var(--ds-line)", margin: "0 24px" }} />

          {/* ── Preview ── */}
          <div style={{ padding: "32px 24px" }}>
            <div style={{ maxWidth: 600 }}>
              {textDisplay === "default" ? (
                <TextNotif variant={textColor} />
              ) : (
                <FoldTextNotif variant={textColor} />
              )}
            </div>
          </div>
        </div>
      </ComponentCard>

      {/* -- Push Notifications --------------------------------------- */}
      <ComponentCard
        title="Push Notifications"
        noPad
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "480px" }}>
          {/* -- Left: Filter controls -- */}
          <div style={{ padding: "24px", borderRight: "1px solid var(--ds-line)", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
              {/* Color filter */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <p style={labelStyle}>{"\u989c\u8272"} / Color</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {pushColorOptions.map((opt) => (
                    <OptionPill
                      key={opt.id}
                      label={opt.label}
                      active={pushColor === opt.id}
                      onClick={() => setPushColor(opt.id)}
                    />
                  ))}
                </div>
              </div>
              {/* Mode filter */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <p style={labelStyle}>{"\u6a21\u5f0f"} / Mode</p>
                <div style={{ display: "flex", gap: "6px" }}>
                  {pushModeOptions.map((opt) => (
                    <OptionPill
                      key={opt.id}
                      label={opt.zhLabel}
                      active={pushMode === opt.id}
                      onClick={() => setPushMode(opt.id)}
                    />
                  ))}
                </div>
              </div>
              {/* Title filter */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <p style={labelStyle}>{"\u6807\u9898"} / Title</p>
                <div style={{ display: "flex", gap: "6px" }}>
                  {pushTitleOptions.map((opt) => (
                    <OptionPill
                      key={String(opt.id)}
                      label={opt.zhLabel}
                      active={pushTitle === opt.id}
                      onClick={() => setPushTitle(opt.id)}
                    />
                  ))}
                </div>
              </div>
              {/* Direction filter */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <p style={labelStyle}>{"\u65b9\u5411"} / Direction</p>
                <div style={{ display: "flex", gap: "6px" }}>
                  {pushDirectionOptions.map((opt) => (
                    <OptionPill
                      key={opt.id}
                      label={opt.zhLabel}
                      active={pushDirection === opt.id}
                      onClick={() => setPushDirection(opt.id)}
                    />
                  ))}
                </div>
              </div>
              {/* Content Size filter */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <p style={labelStyle}>{"\u5185\u5bb9"} / Content Size</p>
                <div style={{ display: "flex", gap: "6px" }}>
                  <OptionPill
                    label={"单行 / Short"}
                    active={pushContentSize === "short"}
                    onClick={() => setPushContentSize("short")}
                  />
                  <OptionPill
                    label={"多行 / Long"}
                    active={pushContentSize === "long"}
                    onClick={() => setPushContentSize("long")}
                  />
                </div>
              </div>
            </div>

            <div
              style={{
                height: "1px",
                background: "var(--ds-line)",
                margin: "16px 0",
              }}
            />

            {/* Trigger button at bottom of left panel */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button
                onClick={triggerPush}
                style={{
                  padding: "8px 16px",
                  background: "var(--ds-interactive-02)",
                  color: "var(--ds-t_primay)",
                  border: "1px solid var(--ds-line)",
                  borderRadius: "var(--radius-sm, 8px)",
                  cursor: "pointer",
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-caption1)",
                  lineHeight: "var(--line-height-caption1)",
                  fontWeight: "var(--font-weight-medium)",
                }}
              >
                {"\u89e6\u53d1\u63a8\u9001"} / Trigger Push
              </button>
            </div>
          </div>

          {/* -- Right: Preview image with notification overlay -- */}
          <div
            style={{
              position: "relative",
              background: "var(--ds-bg1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
            }}
          >
            {/* Preview frame */}
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 9",
                borderRadius: "var(--radius-card, 16px)",
                border: "1px solid var(--ds-line)",
                background: "var(--ds-bg1)",
              }}
            >
              {/* Background image */}
              <img
                src={isLight ? lightScreenImg : darkScreenImg}
                alt="Trading interface background"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "bottom right",
                  display: "block",
                  pointerEvents: "none",
                  borderRadius: "var(--radius-card, 16px)",
                }}
              />

              {/* Push Notification overlay */}
              <PushNotification
                key={pushKey}
                colorType={pushColor}
                mode={pushMode}
                visible={pushVisible}
                hasTitle={pushTitle}
                direction={pushDirection}
                contentSize={pushContentSize}
                onDismiss={() => setPushVisible(false)}
              />
            </div>
          </div>
        </div>
      </ComponentCard>
    </div>
  );
}