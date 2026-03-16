import { useState } from "react";
import type React from "react";
import { motion } from "motion/react";
import * as IconSet from "./IconSet";
import { ComponentCard, SectionHeader } from "./ComponentCard";
import spriteUrl from "../../../imports/pasted_text/icon-12.svg";

/* ── React-component icons from IconSet ── */
const iconsList = [
  { name: "HomeIcon", component: IconSet.HomeIcon },
  { name: "SettingsIcon", component: IconSet.SettingsIcon },
  { name: "UserIcon", component: IconSet.UserIcon },
  { name: "SearchIcon", component: IconSet.SearchIcon },
  { name: "BellIcon", component: IconSet.BellIcon },
  { name: "ChevronRightIcon", component: IconSet.ChevronRightIcon },
  { name: "CheckIcon", component: IconSet.CheckIcon },
  { name: "CloseIcon", component: IconSet.CloseIcon },
  { name: "DownloadIcon", component: IconSet.DownloadIcon },
  { name: "PlusIcon", component: IconSet.PlusIcon },
  { name: "MenuIcon", component: IconSet.MenuIcon },
  { name: "CopyIcon", component: IconSet.CopyIcon },
  { name: "SunIcon", component: IconSet.SunIcon },
  { name: "MoonIcon", component: IconSet.MoonIcon },
  { name: "SyncBuySellIcon", component: IconSet.SyncBuySellIcon },
  { name: "SyncSellBuyIcon", component: IconSet.SyncSellBuyIcon },
  { name: "SyncProgressIcon", component: IconSet.SyncProgressIcon },
  { name: "SyncActiveIcon", component: IconSet.SyncActiveIcon },
  { name: "SyncErrorIcon", component: IconSet.SyncErrorIcon },
];

/* ── SVG Sprite Grid (icon-12.svg: 312×312, 10 cols × 10 rows) ──
 * Each icon sits in a 32×32 cell, centers spaced 32px apart.
 */
const SPRITE_W = 312;
const SPRITE_H = 312;
const COL_CENTERS = [12, 44, 76, 108, 140, 172, 204, 236, 268, 300];
const ROW_CENTERS = [12, 44, 76, 108, 140, 172, 204, 236, 268, 300];

/* Positions already covered by React components — skip from sprite grid */
const SKIP_SET = new Set([
  "0-0", // Plus
  "2-0", // Close
  "8-0", // Check
]);

/* [name, col, row] — icon-12.svg 10×10 grid */
const svgIconTiles: [string, number, number][] = [
  // ── Row 0 ──
  ["Plus", 0, 0], ["Minus", 1, 0], ["Close", 2, 0], ["ArrowRight", 3, 0],
  ["ArrowLeft", 4, 0], ["ArrowDiag", 5, 0], ["ArrowUp", 6, 0], ["ArrowDown", 7, 0],
  ["Check", 8, 0], ["Warning", 9, 0],
  // ── Row 1 ──
  ["ChevronDown", 0, 1], ["ChevronUp", 1, 1], ["ChevronLeft", 2, 1],
  ["ChevronRight", 3, 1], ["ChevronsLR", 4, 1], ["ChevronsRight", 5, 1],
  ["SortUpDown", 6, 1], ["SortDownUp", 7, 1], ["SortAsc", 8, 1], ["SortDesc", 9, 1],
  // ── Row 2 ──
  ["Maximize", 0, 2], ["Minimize", 1, 2], ["CollapseUp", 2, 2], ["ExpandDown", 3, 2],
  ["Upload", 4, 2], ["Download", 5, 2], ["SwapVert", 6, 2], ["SkipForward", 7, 2],
  ["Redo", 8, 2], ["Undo", 9, 2],
  // ── Row 3 ──
  ["PlusCircle", 0, 3], ["MinusCircle", 1, 3], ["XCircle", 2, 3], ["PlayCircle", 3, 3],
  ["ArrowRCircle", 4, 3], ["ArrowLCircle", 5, 3], ["UpCircle", 6, 3],
  ["DownCircle", 7, 3], ["AlertCircle", 8, 3], ["InfoCircle", 9, 3],
  // ── Row 4 ──
  ["CheckCircle", 0, 4], ["DotsCircle", 1, 4], ["DiamondCircle", 2, 4],
  ["QuestionCircle", 3, 4], ["DollarCircle", 4, 4], ["ClockCircle", 5, 4],
  ["CompassCircle", 6, 4], ["ExploreCircle", 7, 4], ["ScanDown", 8, 4], ["ScanUp", 9, 4],
  // ── Row 5 ──
  ["LayoutGrid", 0, 5], ["GridTiles", 1, 5], ["ListBullets", 2, 5],
  ["GearCog", 3, 5], ["HexagonCog", 4, 5], ["GlobeWeb", 5, 5],
  ["GlobePointer", 6, 5], ["RefreshSync", 7, 5], ["Power", 8, 5], ["Headphones", 9, 5],
  // ── Row 6 ──
  ["LinkOpen", 0, 6], ["ExternalLink", 1, 6], ["ChatBubble", 2, 6],
  ["PenEdit", 3, 6], ["ChatEdit", 4, 6], ["StarOutline", 5, 6],
  ["StarFill", 6, 6], ["BellNotify", 7, 6], ["SearchDollar", 8, 6], ["Home", 9, 6],
  // ── Row 7 ──
  ["MenuJustify", 0, 7], ["MenuLines", 1, 7], ["SortArrows", 2, 7],
  ["DataSort", 3, 7], ["DataFilter", 4, 7], ["HeadphonesAlt", 5, 7],
  ["MailEnvelope", 6, 7], ["BoxEnvelope", 7, 7], ["BoxNote", 8, 7], ["Percent", 9, 7],
  // ── Row 8 ──
  ["Filter", 0, 8], ["Trash", 1, 8], ["BarChart", 2, 8], ["BanCircle", 3, 8],
  ["LinkChain", 4, 8], ["Layers", 5, 8], ["Eye", 6, 8], ["EyeOff", 7, 8],
  ["SaveDisk", 8, 8], ["Home2", 9, 8],
  // ── Row 9 ──
  ["DollarSign", 0, 9], ["RotateKey", 1, 9], ["Snowflake", 2, 9],
  ["DollarCoin", 3, 9], ["LockShield", 4, 9], ["ShieldCheck", 5, 9],
  ["CloudIcon", 6, 9], ["HeartPin", 7, 9], ["MapPin", 8, 9], ["UserOutline", 9, 9],
];

const filteredSvgTiles = svgIconTiles.filter(
  ([, col, row]) => !SKIP_SET.has(`${col}-${row}`)
);

/* ── Helpers ── */
function fallbackCopy(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.cssText = "position:fixed;left:-9999px;top:-9999px";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try { document.execCommand("copy"); } catch { /* ignore */ }
  document.body.removeChild(ta);
}

function copyText(text: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  } catch {
    fallbackCopy(text);
  }
}

/* ── Shared card style for all icons ── */
const iconCardStyle: React.CSSProperties = {
  display: "flex", flexDirection: "column", alignItems: "center",
  justifyContent: "center", gap: "var(--spacing-sm, 12px)", padding: "24px 12px",
  borderRadius: "var(--radius-card)", background: "var(--ds-interactive-01)",
  border: "1px solid var(--ds-lineSubtle)", cursor: "pointer",
  position: "relative", transition: "background 0.2s ease",
};

/* ── Card for React component icons ── */
function IconCard({
  name, icon: Icon, copiedIcon, onCopy,
}: {
  name: string;
  icon: React.ComponentType<{ size?: number }>;
  copiedIcon: string | null;
  onCopy: (n: string) => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={() => onCopy(name)}
      style={iconCardStyle}
      onMouseEnter={(e) => { e.currentTarget.style.background = "var(--ds-interactive-01-hover)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "var(--ds-interactive-01)"; }}
    >
      <div style={{ color: "var(--ds-t_primay)", display: "flex" }}>
        <Icon size={20} />
      </div>
      <span style={{ fontSize: "var(--text-caption1)", color: "var(--ds-t_secondary)", fontFamily: "var(--font-family)" }}>
        {name}
      </span>
      {copiedIcon === name && <CopiedBadge />}
    </motion.div>
  );
}

/* ── Card for SVG sprite-clipped icons ──
 * Uses a simple <img> + overflow:hidden approach (proven to work reliably).
 * The img renders the full 312×312 sprite; the container clips to a 20×20 window
 * centered on the icon's grid position.
 */
function SvgTileCard({
  name, col, row, copiedIcon, onCopy,
}: {
  name: string; col: number; row: number;
  copiedIcon: string | null; onCopy: (n: string) => void;
}) {
  const cx = COL_CENTERS[col];
  const cy = ROW_CENTERS[row];
  const tileId = `svg-${name}`;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={() => onCopy(tileId)}
      style={iconCardStyle}
      onMouseEnter={(e) => { e.currentTarget.style.background = "var(--ds-interactive-01-hover)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "var(--ds-interactive-01)"; }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          overflow: "hidden",
          position: "relative",
          flexShrink: 0,
        }}
      >
        <img
          src={spriteUrl}
          alt={name}
          draggable={false}
          style={{
            position: "absolute",
            left: -(cx - 10),
            top: -(cy - 10),
            width: SPRITE_W,
            height: SPRITE_H,
            maxWidth: "none",    /* override Tailwind preflight img { max-width:100% } */
            display: "block",
            pointerEvents: "none",
          }}
        />
      </div>
      <span style={{ fontSize: "var(--text-caption1)", color: "var(--ds-t_secondary)", fontFamily: "var(--font-family)" }}>
        {name}
      </span>
      {copiedIcon === tileId && <CopiedBadge />}
    </motion.div>
  );
}

function CopiedBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: "absolute", top: "8px", right: "8px",
        color: "var(--ds-t_success)", background: "var(--ds-interactive-bg)",
        borderRadius: "50%", padding: "2px", boxShadow: "var(--elevation-sm)",
      }}
    >
      <IconSet.CheckIcon size={12} />
    </motion.div>
  );
}

/* ── Main Section ── */
export function IconsSection() {
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);

  const handleCopyComponent = (iconName: string) => {
    copyText(
      `import { ${iconName} } from "@/app/components/showcase/IconSet";\n\n<${iconName} size={16} />`
    );
    setCopiedIcon(iconName);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  const handleCopySvgTile = (tileId: string) => {
    const name = tileId.replace("svg-", "");
    copyText(
      `// Icon: "${name}" from icon-12.svg\nimport iconSetUrl from "@/imports/pasted_text/icon-12.svg";`
    );
    setCopiedIcon(tileId);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
      <SectionHeader
        title="Icons"
        description="1:1 Font-icon equivalents of the design system SVG assets. These use currentColor so they inherit text color dynamically. Standard usage is for sizes under 24px."
      />

      {/* ── Unified Library ── */}
      <ComponentCard title="Library" description="Click any icon to copy its usage code. React component icons and provided SVG sprite icons are combined into a single library.">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
          gap: "16px", width: "100%",
        }}>
          {/* React Component Icons */}
          {iconsList.map(({ name, component: Icon }) => (
            <IconCard
              key={name} name={name} icon={Icon}
              copiedIcon={copiedIcon} onCopy={handleCopyComponent}
            />
          ))}
          {/* SVG Sprite Icons (duplicates removed) */}
          {filteredSvgTiles.map(([name, col, row]) => (
            <SvgTileCard
              key={`svg-${col}-${row}`}
              name={name} col={col} row={row}
              copiedIcon={copiedIcon} onCopy={handleCopySvgTile}
            />
          ))}
        </div>
      </ComponentCard>

      {/* ── Color Inheritance ── */}
      <ComponentCard title="Color Inheritance" description="Icons automatically inherit the parent's text color using currentColor.">
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-buy)", padding: "12px 24px", background: "color-mix(in srgb, var(--ds-buy) 10%, transparent)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.CheckIcon size={16} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Success State</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-sell)", padding: "12px 24px", background: "color-mix(in srgb, var(--ds-sell) 10%, transparent)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.CloseIcon size={16} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Error State</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-t_warning)", padding: "12px 24px", background: "color-mix(in srgb, var(--ds-t_warning) 10%, transparent)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.BellIcon size={16} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Warning State</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-t_link)", padding: "12px 24px", background: "color-mix(in srgb, var(--ds-t_link) 10%, transparent)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.DownloadIcon size={16} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Link State</span>
          </div>
        </div>
      </ComponentCard>

      {/* ── Size Scaling ── */}
      <ComponentCard title="Size Scaling" description="Icons support dynamic sizing (target < 24px as per guidelines).">
        <div style={{ display: "flex", alignItems: "flex-end", gap: "32px", color: "var(--ds-t_primay)" }}>
          {[12, 16, 20, 24].map(s => (
            <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
              <IconSet.HomeIcon size={s} />
              <span style={{ fontSize: "var(--text-caption1)", color: "var(--ds-t_third)", fontFamily: "var(--font-family)", fontVariantNumeric: "tabular-nums" }}>{s}px</span>
            </div>
          ))}
        </div>
      </ComponentCard>

      {/* ── Sync Status Icons ── */}
      <ComponentCard title="Sync Status Icons" description="Dedicated 1:1 SVG icons for syncing states (Buy/Sell, Syncing, Error).">
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-t_primay)", padding: "12px 24px", background: "var(--ds-interactive-01)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.SyncBuySellIcon size={20} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Upload Sync</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-t_primay)", padding: "12px 24px", background: "var(--ds-interactive-01)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.SyncSellBuyIcon size={20} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Download Sync</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-t_primay)", padding: "12px 24px", background: "var(--ds-interactive-01)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.SyncProgressIcon size={20} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Syncing</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-t_third)", padding: "12px 24px", background: "var(--ds-interactive-01)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.SyncActiveIcon size={20} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Sync Complete</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--ds-sellHover)", padding: "12px 24px", background: "var(--ds-interactive-01)", borderRadius: "var(--radius-sm)" }}>
            <IconSet.SyncErrorIcon size={20} />
            <span style={{ fontSize: "var(--text-body2)", fontWeight: "var(--font-weight-medium)", fontFamily: "var(--font-family)" }}>Sync Failed</span>
          </div>
        </div>
      </ComponentCard>
    </div>
  );
}
