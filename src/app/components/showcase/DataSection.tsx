import React, { useState, useEffect } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Search, Filter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ComponentCard, SectionHeader } from "./ComponentCard";
import { DSCheckbox } from "./CheckboxComponent";
import { OptionPill } from "./OptionPill";

// Custom ExternalLink icon 1:1 from SVG spec
const ExternalLinkIcon = ({ className = "" }: { className?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`shrink-0 ${className}`}>
    <path fillRule="evenodd" clipRule="evenodd" d="M2 2V14H14V7.66667H12.6667V12.6667H3.33333V3.33333H8.33333V2H2Z" fill="currentColor"/>
    <path d="M14.0474 2.94281L13.1046 2L7.33333 7.77124L8.27614 8.71405L14.0474 2.94281Z" fill="currentColor"/>
  </svg>
);

// Helper for rendering table sorts
const SortIcon = ({ state }: { state: "asc" | "desc" | "none" }) => {
  // All arrows use t_third by default; color changes to t_primary on parent hover
  return (
    <svg width="6" height="8" viewBox="0 0 6 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1 shrink-0">
      <path d="M2.917 0L5.833 2.917H0L2.917 0Z" fill="currentColor"/>
      <path d="M2.917 7.292L0 4.375H5.833L2.917 7.292Z" fill="currentColor"/>
    </svg>
  );
};

// Small progress bar for table cell decoration
const ProgressBars = () => (
  <div className="flex items-center gap-[1px]">
    {/* 4 vertical bars 1:1 from logo-33.svg: first=#F56C6A (sell/red), rest=#7A7A7B (gray) */}
    <div className="w-[2.5px] h-[10px] rounded-[0.5px] bg-[var(--ds-t_sell)]" />
    <div className="w-[2.5px] h-[10px] rounded-[0.5px] bg-[var(--ds-t_third)]" />
    <div className="w-[2.5px] h-[10px] rounded-[0.5px] bg-[var(--ds-t_third)]" />
    <div className="w-[2.5px] h-[10px] rounded-[0.5px] bg-[var(--ds-t_third)]" />
  </div>
);

// Gold tag badge for table cells – 1:1 from SVG: 26×18 rect rx=4, fill=#E6BC8B 15%, text=#F4D9BB
const GoldTag = ({ label }: { label: string }) => (
  <span
    className="inline-flex items-center justify-center rounded-[4px] bg-ds-primaryAccent-01/15 text-ds-brand shrink-0"
    style={{
      fontSize: "var(--text-caption3)",
      lineHeight: "var(--line-height-caption3)",
      fontFamily: "var(--font-family)",
      fontWeight: "var(--font-weight-medium)",
      height: "18px",
      paddingLeft: "6px",
      paddingRight: "6px",
    }}
  >
    {label}
  </span>
);

/* ─── Table Components Configurator ──────────────────────────────────────── */
function TableComponentsShowcase() {
  const [activeSection, setActiveSection] = useState<"header" | "body">("header");
  const [headerType, setHeaderType] = useState<"trading" | "other">("trading");
  const [headerHeight, setHeaderHeight] = useState<"32" | "42">("32");
  const [bodyVariant, setBodyVariant] = useState<"fixed48" | "fixed60" | "flexible">("fixed48");

  // Header Columns exactly 1:1 with SVG
  const headerCols = [
    { title: "Title", type: "normal", flex: "flex-1", align: "left" },
    { title: "Title", type: "sort", sortState: "desc" as const, flex: "flex-1", align: "left" },
    { title: "Title", type: "tooltip", flex: "flex-1", align: "left" },
    { title: "Title", type: "tooltip-sort", sortState: "asc" as const, flex: "flex-[1.5]", align: "left" },
    { title: "Title", type: "filter", flex: "flex-1", align: "left" },
    { title: "Title", type: "last", flex: "flex-1", align: "right" },
    { title: "Action", type: "action", flex: "flex-1", align: "right" },
  ];

  const renderHeader = () => {
    const is32 = headerHeight === "32";
    
    const textStyle = is32 
      ? { fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)" }
      : { fontSize: "var(--text-body2)", lineHeight: "var(--line-height-body2)" };
      
    const actionStyle = is32
      ? { fontSize: "var(--text-subtitle7)", lineHeight: "var(--line-height-subtitle7)", fontWeight: "var(--font-weight-medium)" as const }
      : { fontSize: "var(--text-subtitle6)", lineHeight: "var(--line-height-subtitle6)", fontWeight: "var(--font-weight-medium)" as const };

    const heightClass = is32 ? "h-[32px]" : "h-[42px]";

    return (
      <div className={`w-full flex items-center px-[12px] transition-all duration-300 ${
        headerType === "other" 
          ? `${heightClass} bg-[var(--ds-interactive-bg)] border border-[var(--ds-lineSubtle)] rounded-[8px]` 
          : `${heightClass} bg-transparent`
      }`}>
        <div className="w-full flex justify-between">
          {headerCols.map((col, idx) => {
            const isAction = col.type === "action";
            const style = isAction ? actionStyle : { ...textStyle, fontWeight: "var(--font-weight-normal)" as const };
            const alignClass = col.align === "right" ? "justify-end" : "justify-start";
            
            return (
              <div key={idx} className={`${col.flex} flex items-center gap-[2px] text-ds-t_third hover:text-ds-t_primay transition-colors cursor-default ${alignClass}`} style={{ ...style, fontFamily: "var(--font-family)" }}>
                <span className={`${col.type === "tooltip" || col.type === "tooltip-sort" ? "border-b border-dashed border-[var(--ds-lineStrong)] pb-[1px] cursor-help" : ""}`}>
                  {col.title}
                </span>
                {(col.type === "sort" || col.type === "tooltip-sort") && <SortIcon state={col.sortState || "none"} />}
                {col.type === "filter" && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1 shrink-0">
                    <path fillRule="evenodd" clipRule="evenodd" d="M0.5 2C0.5 1.44772 0.947715 1 1.5 1H8.5C9.05228 1 9.5 1.44772 9.5 2V2.5C9.5 2.76522 9.39464 3.01957 9.20711 3.20711L6 6.41421V8.5C6 8.77614 5.77614 9 5.5 9H4.5C4.22386 9 4 8.77614 4 8.5V6.41421L0.792893 3.20711C0.605357 3.01957 0.5 2.76522 0.5 2.5V2ZM1.5 2V2.5L4.70711 5.70711C4.89464 5.89464 5 6.14899 5 6.41421V8H5.5V6.41421C5.5 6.14899 5.60536 5.89464 5.79289 5.70711L9 2.5V2H1.5Z" fill="currentColor"/>
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderRow = () => {
    const isFlex = bodyVariant === "flexible";
    const primaryTextStyle = bodyVariant === "fixed48"
      ? { fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)" }
      : { fontSize: "var(--text-body2)", lineHeight: "var(--line-height-body2)" };
    const secondaryTextStyle = { fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)" };
    const fontBase = { fontFamily: "var(--font-family)" };

    if (isFlex) {
      return (
        <div className="relative w-full flex items-center min-h-[60px] px-[12px]">
          <div className="flex-1 flex flex-col justify-center min-w-0">
            <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>Symbol</span>
            <div className="flex items-center gap-1.5 mt-[2px]">
              <span className="text-[var(--ds-t_primay)]" style={{ ...secondaryTextStyle, ...fontBase }}>Text</span>
              <div className="w-[1px] h-[12px] bg-[var(--ds-lineStrong)] shrink-0" />
              <span className="text-[var(--ds-t_primay)]" style={{ ...secondaryTextStyle, ...fontBase }}>Text</span>
              <ProgressBars />
              <GoldTag label="tag" />
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>First line</span>
              <ExternalLinkIcon className="text-[var(--ds-t_third)]" />
            </div>
            <span className="text-[var(--ds-t_third)]" style={{ ...secondaryTextStyle, ...fontBase }}>Second line</span>
          </div>
          <div className="flex-1 flex flex-col justify-center min-w-0">
            <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>First line</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--ds-t_third)]" style={{ ...secondaryTextStyle, ...fontBase }}>Second line</span>
              <GoldTag label="tag" />
            </div>
          </div>
          <div className="flex-1 flex items-center gap-1.5 min-w-0">
            <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>Title</span>
            <ExternalLinkIcon className="text-[var(--ds-t_third)]" />
          </div>
          <div className="flex-1 flex flex-col justify-center min-w-0">
            <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>Title</span>
          </div>
          <div className="flex-1 flex flex-col justify-center min-w-0">
            <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>Content</span>
          </div>
        </div>
      );
    }

    // ─── Fixed Row columns (交易类) – rendered inside the scroll container ──
    const rowHeight = bodyVariant === "fixed60" ? "h-[60px]" : "h-[48px]";
    return (
      <div className={`flex items-center ${rowHeight} px-[12px]`}>
        <div className="flex-1 flex flex-col justify-center min-w-0">
          <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>Symbol</span>
          <div className="flex items-center gap-1.5 mt-[2px]">
            <span className="text-[var(--ds-t_primay)]" style={{ ...secondaryTextStyle, ...fontBase }}>Text</span>
            {/* Vertical divider 1:1 from logo-33.svg: 1px wide, 12px tall, #2E2E2F */}
            <div className="w-[1px] h-[12px] bg-[var(--ds-lineStrong)] shrink-0" />
            <span className="text-[var(--ds-t_primay)]" style={{ ...secondaryTextStyle, ...fontBase }}>Text</span>
            <ProgressBars />
            <GoldTag label="tag" />
          </div>
        </div>
        <div className="flex-1 flex flex-col justify-center min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>First line</span>
            <ExternalLinkIcon className="text-[var(--ds-t_third)]" />
          </div>
          <span className="text-[var(--ds-t_third)]" style={{ ...secondaryTextStyle, ...fontBase }}>Second line</span>
        </div>
        <div className="flex-1 flex flex-col justify-center min-w-0">
          <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>First line</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[var(--ds-t_third)]" style={{ ...secondaryTextStyle, ...fontBase }}>Second line</span>
            <GoldTag label="tag" />
          </div>
        </div>
        <div className="flex-1 flex items-center gap-1.5 min-w-0">
          <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>Title</span>
          <ExternalLinkIcon className="text-[var(--ds-t_third)]" />
        </div>
        <div className="flex-1 flex flex-col justify-center min-w-0">
          <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>Title</span>
        </div>
        <div className="flex-1 flex flex-col justify-center min-w-0">
          <span className="text-[var(--ds-t_primay)]" style={{ ...primaryTextStyle, ...fontBase }}>Content</span>
        </div>
      </div>
    );
  };

  return (
    <ComponentCard title="Table Elements Configurator" description="Interactive table components building blocks including header types and row heights." noPad>
      {/* Top-level section selector: 01. Table Header / 02. Table Body */}
      <div className="border-b border-[var(--border)] p-5 flex flex-col gap-5 bg-[var(--card)]">
        <div className="flex flex-col gap-3">
          <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
            STATES
          </p>
          <div className="flex items-center gap-3">
            <OptionPill
              label="01. Table Header (表头)"
              active={activeSection === "header"}
              onClick={() => setActiveSection("header")}
            />
            <OptionPill
              label="02. Table Body (表身)"
              active={activeSection === "body"}
              onClick={() => setActiveSection("body")}
            />
          </div>
        </div>

        {/* Sub-options depending on which section is active */}
        {activeSection === "header" && (
          <>
            <div className="flex flex-col gap-3">
              <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
                Header Style (表头状态)
              </p>
              <div className="flex items-center gap-3">
                {[
                  { id: "trading", label: "Trading Page (无描边)" },
                  { id: "other", label: "Other Page (描边/圆角)" },
                ].map((opt) => (
                  <OptionPill
                    key={opt.id}
                    label={opt.label}
                    active={headerType === opt.id}
                    onClick={() => setHeaderType(opt.id as any)}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
                Header Height (表头高度)
              </p>
              <div className="flex items-center gap-3">
                {[
                  { id: "32", label: "32px (Caption1)" },
                  { id: "42", label: "42px (Body2)" },
                ].map((opt) => (
                  <OptionPill
                    key={opt.id}
                    label={opt.label}
                    active={headerHeight === opt.id}
                    onClick={() => setHeaderHeight(opt.id as any)}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {activeSection === "body" && (
          <div className="flex flex-col gap-3">
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
              Row Variant (行高 & 字号)
            </p>
            <div className="flex items-center gap-3">
              {[
                { id: "fixed48", label: "固定行高48（交易类）" },
                { id: "fixed60", label: "固定行高60（交易类）" },
                { id: "flexible", label: "灵活行高（数据表格类）" },
              ].map((opt) => (
                <OptionPill
                  key={opt.id}
                  label={opt.label}
                  active={bodyVariant === opt.id}
                  onClick={() => setBodyVariant(opt.id as any)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Preview Area */}
      <div className="p-6 bg-[var(--ds-bg1)] min-h-[300px] flex flex-col justify-center items-center rounded-b-[var(--radius-card)]">
        <div className="w-full max-w-[1200px] flex flex-col gap-8">
          
          {activeSection === "header" && (
            /* Header Preview */
            <div className="flex flex-col gap-2 relative w-full overflow-x-auto ds-scrollbar-hover-table">
              <div className="min-w-[800px] flex flex-col relative">
                {renderHeader()}
              </div>
            </div>
          )}

          {activeSection === "body" && (() => {
            const isFlex = bodyVariant === "flexible";
            const btnTextStyle = { fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)" };
            const fontBase = { fontFamily: "var(--font-family)" };
            const rowH = bodyVariant === "fixed60" ? "h-[60px]" : "h-[48px]";
            /* Shadow 1:1 from icon-14.svg filter0: drop-shadow(dx=-5, dy=0, blur=12 [stdDev=6], spread=1px [feMorphology radius=1 dilate], black 40%) + inner-shadow(blur=2 [stdDev=1], white 5%) */
            const stickyActionShadow = "-5px 0px 12px 1px rgba(0,0,0,0.4), inset 0 0 2px 0 rgba(255,255,255,0.05)";

            if (isFlex) {
              /* Flexible row – no sticky action column */
              return <div className="relative w-full">{renderRow()}</div>;
            }

            /* Fixed rows – single scroll container, entire row moves together, sticky right action */
            return (
              <div className="relative w-full overflow-x-auto ds-scrollbar-hover-table group/table hover:bg-[var(--ds-interactive-bg-hover)] transition-colors cursor-pointer">
                <div className="min-w-[1000px] flex">
                  {/* Scrollable content columns */}
                  <div className="flex-1 min-w-0">
                    {renderRow()}
                  </div>
                  {/* Sticky action column – position:sticky right:0, 1:1 icon-14.svg shadow */}
                  <div
                    className={`sticky right-0 shrink-0 flex items-center gap-2 px-[12px] bg-[var(--ds-bg1)] group-hover/table:bg-[var(--ds-interactive-bg-hover)] transition-colors ${rowH}`}
                    style={{ boxShadow: stickyActionShadow }}
                  >
                    {/* Text button (gold link) */}
                    <button
                      className="text-[var(--ds-primaryAccent-01)] hover:text-[var(--ds-primary)] transition-colors"
                      style={{ ...btnTextStyle, ...fontBase, fontWeight: "var(--font-weight-medium)" }}
                    >
                      Button
                    </button>
                    {/* 04 Fourth buttons: bg --ds-interactive-01 (#1D1D1E), text --ds-t_secondary (#CACACB), rx 6 */}
                    <button
                      className="px-3 py-1.5 rounded-[6px] bg-[var(--ds-interactive-01)] hover:bg-[var(--ds-interactive-01-hover)] text-[var(--ds-t_secondary)] transition-colors"
                      style={{ ...btnTextStyle, ...fontBase }}
                    >
                      TinyButton
                    </button>
                    <button
                      className="px-3 py-1.5 rounded-[6px] bg-[var(--ds-interactive-01)] hover:bg-[var(--ds-interactive-01-hover)] text-[var(--ds-t_secondary)] transition-colors"
                      style={{ ...btnTextStyle, ...fontBase }}
                    >
                      TinyButton
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      </div>
    </ComponentCard>
  );
}

/* ─── Scrollbar Showcase Component ── 1:1 from SVG spec ──────────────── */
/* SVG specimen dimensions: vertical h=160, horizontal w=320                */
/* 6px rx=3 → Full Page / Table ;  4px rx=2 → Module                       */
/* Default = --ds-lineSubtle (#1D1D1E) ;  Hover = --ds-t_third (#3B3B3C)   */
function ScrollbarShowcase() {
  const [activeType, setActiveType] = useState<"full" | "module" | "table">("full");

  /* derive specs from selected type */
  const specs = activeType === "module"
    ? { width: 4, rx: 2, cls: "ds-scrollbar-module", hoverCls: "ds-scrollbar-hover-module", label: "Module" }
    : activeType === "table"
    ? { width: 6, rx: 3, cls: "ds-scrollbar-table", hoverCls: "ds-scrollbar-hover-table", label: "Table" }
    : { width: 6, rx: 3, cls: "ds-scrollbar-full", hoverCls: "ds-scrollbar-hover-table", label: "Full Page" };

  return (
    <ComponentCard title="Scrollbar Components" noPad>
      {/* ── Configurator ─────────────────────────────────────────────── */}
      <div className="border-b border-[var(--border)] p-5 flex flex-col gap-5 bg-[var(--card)]">
        {/* Type selector */}
        <div className="flex flex-col gap-3">
          <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-table-header)", fontWeight: "var(--font-weight-medium)", color: "var(--ds-t_third)", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 8px" }}>
            Scrollbar Type
          </p>
          <div className="flex items-center gap-3">
            {([
              { id: "full", label: "Full Page (6px, rx=3)" },
              { id: "module", label: "Module (4px, rx=2)" },
              { id: "table", label: "Table (6px, rx=3)" },
            ] as const).map((opt) => (
              <OptionPill
                key={opt.id}
                label={opt.label}
                active={activeType === opt.id}
                onClick={() => setActiveType(opt.id as any)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Preview Area ─────────────────────────────────────────────── */}
      <div className="p-6 bg-[var(--ds-bg1)] rounded-b-[var(--radius-card)]">
        <div className="flex flex-col gap-10">

          {/* ── Vertical Specimens ── 1:1 from SVG (height 160) ────── */}
          <div className="flex flex-col gap-3">
            <p className="text-ds-t_third uppercase tracking-wider" style={{ fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)" }}>
              Vertical
            </p>
            <div className="flex items-end gap-10">
              {/* Dynamic specimen – hover changes color from lineSubtle → t_third */}
              <div className="flex flex-col items-center gap-2">
                <div
                  className="bg-[var(--ds-lineSubtle)] hover:bg-[var(--ds-t_third)] cursor-pointer"
                  style={{ width: `${specs.width}px`, height: "160px", borderRadius: `${specs.rx}px`, transition: "background-color 0.2s ease" }}
                />
                <span className="text-ds-t_third" style={{ fontSize: "var(--text-caption3)", lineHeight: "var(--line-height-caption3)", fontFamily: "var(--font-family)" }}>Default → Hover</span>
              </div>
              {/* Live vertical scrollable demo */}
              <div className="flex flex-col gap-2 ml-6">
                <span className="text-ds-t_third" style={{ fontSize: "var(--text-caption3)", lineHeight: "var(--line-height-caption3)", fontFamily: "var(--font-family)" }}>Interactive ↕</span>
                <div
                  className={`overflow-y-auto ${specs.cls}`}
                  style={{ height: "160px", width: "140px", borderRadius: "8px", border: "1px solid var(--ds-lineSubtle)", background: "var(--ds-interactive-bg)" }}
                >
                  <div className="flex flex-col gap-[1px]">
                    {Array.from({ length: 20 }, (_, i) => (
                      <div
                        key={i}
                        className="px-3 flex items-center shrink-0 text-[var(--ds-t_primay)] border-b border-[var(--ds-lineSubtle)] last:border-b-0"
                        style={{ height: "32px", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", fontFamily: "var(--font-family)" }}
                      >
                        Row {i + 1}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Live hover-reveal vertical demo */}
              <div className="flex flex-col gap-2">
                <span className="text-ds-t_third" style={{ fontSize: "var(--text-caption3)", lineHeight: "var(--line-height-caption3)", fontFamily: "var(--font-family)" }}>Hover-reveal ↕</span>
                <div
                  className={`overflow-y-auto ${specs.hoverCls}`}
                  style={{ height: "160px", width: "140px", borderRadius: "8px", border: "1px solid var(--ds-lineSubtle)", background: "var(--ds-interactive-bg)" }}
                >
                  <div className="flex flex-col gap-[1px]">
                    {Array.from({ length: 20 }, (_, i) => (
                      <div
                        key={i}
                        className="px-3 flex items-center shrink-0 text-[var(--ds-t_primay)] border-b border-[var(--ds-lineSubtle)] last:border-b-0"
                        style={{ height: "32px", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", fontFamily: "var(--font-family)" }}
                      >
                        Row {i + 1}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Horizontal Specimens ── 1:1 from SVG (width 320) ──── */}
          <div className="flex flex-col gap-3">
            <p className="text-ds-t_third uppercase tracking-wider" style={{ fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", fontFamily: "var(--font-family)", fontWeight: "var(--font-weight-medium)" }}>
              Horizontal
            </p>
            <div className="flex flex-col gap-6">
              {/* Dynamic specimen – hover changes color from lineSubtle → t_third */}
              <div className="flex items-center gap-3">
                <span className="text-ds-t_third w-[72px] shrink-0 text-right" style={{ fontSize: "var(--text-caption3)", lineHeight: "var(--line-height-caption3)", fontFamily: "var(--font-family)" }}>Default → Hover</span>
                <div
                  className="bg-[var(--ds-lineSubtle)] hover:bg-[var(--ds-t_third)] cursor-pointer"
                  style={{ width: "320px", height: `${specs.width}px`, borderRadius: `${specs.rx}px`, transition: "background-color 0.2s ease" }}
                />
              </div>
              {/* Live horizontal scrollable demo */}
              <div className="flex flex-col gap-2">
                <span className="text-ds-t_third" style={{ fontSize: "var(--text-caption3)", lineHeight: "var(--line-height-caption3)", fontFamily: "var(--font-family)" }}>Interactive ↔</span>
                <div
                  className={`overflow-x-auto ${specs.cls}`}
                  style={{ width: "320px", borderRadius: "8px", border: "1px solid var(--ds-lineSubtle)", background: "var(--ds-interactive-bg)" }}
                >
                  <div className="flex items-center gap-0" style={{ width: "900px" }}>
                    {Array.from({ length: 18 }, (_, i) => (
                      <div
                        key={i}
                        className="shrink-0 flex items-center justify-center text-[var(--ds-t_primay)] border-r border-[var(--ds-lineSubtle)] last:border-r-0"
                        style={{ width: "50px", height: "36px", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", fontFamily: "var(--font-family)" }}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Live hover-reveal horizontal demo */}
              <div className="flex flex-col gap-2">
                <span className="text-ds-t_third" style={{ fontSize: "var(--text-caption3)", lineHeight: "var(--line-height-caption3)", fontFamily: "var(--font-family)" }}>Hover-reveal ↔</span>
                <div
                  className={`overflow-x-auto ${specs.hoverCls}`}
                  style={{ width: "320px", borderRadius: "8px", border: "1px solid var(--ds-lineSubtle)", background: "var(--ds-interactive-bg)" }}
                >
                  <div className="flex items-center gap-0" style={{ width: "900px" }}>
                    {Array.from({ length: 18 }, (_, i) => (
                      <div
                        key={i}
                        className="shrink-0 flex items-center justify-center text-[var(--ds-t_primay)] border-r border-[var(--ds-lineSubtle)] last:border-r-0"
                        style={{ width: "50px", height: "36px", fontSize: "var(--text-caption1)", lineHeight: "var(--line-height-caption1)", fontFamily: "var(--font-family)" }}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </ComponentCard>
  );
}

/* ─── Data Section ──────────────────────────────────────────────────────── */
export function DataSection() {
  return (
    <div className="flex flex-col gap-10 pb-20">
      <SectionHeader
        title="Data Display"
        description="Comprehensive data tables with precise layout specs, including empty states, multi-layer tabs, complex filters, and customizable columns."
      />

      <div className="flex flex-col gap-8">
        
        {/* 01. Table Elements – configurator + examples */}
        <div>
          <h3 className="text-[var(--text-headline4)] font-[var(--font-weight-demibold)] text-[var(--ds-t_primay)] mb-4">01. Table Elements</h3>
          <TableComponentsShowcase />
        </div>

        {/* 02. Scrollbar Components */}
        <div>
          <h3 className="text-[var(--text-headline4)] font-[var(--font-weight-demibold)] text-[var(--ds-t_primay)] mb-4 mt-8">02. Scrollbar Components</h3>
          <ScrollbarShowcase />
        </div>

      </div>
    </div>
  );
}
