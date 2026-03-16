import { motion } from "motion/react";
import type React from "react";
import { Palette, Type, MousePointer2, FormInput, LayoutGrid, Bell, Compass, Database, Sparkles } from "lucide-react";

interface QuickCard {
  icon: React.ReactNode;
  label: string;
  desc: string;
  section: string;
}

const cards: QuickCard[] = [
  { icon: <Type size={18} />, label: "Typography", desc: "10-step type scale", section: "typography" },
  { icon: <Palette size={18} />, label: "Colors", desc: "Semantic token palette", section: "colors" },
  { icon: <MousePointer2 size={18} />, label: "Buttons", desc: "5 variants + states", section: "buttons" },
  { icon: <FormInput size={18} />, label: "Form Controls", desc: "Inputs, selects, toggles", section: "form" },
  { icon: <LayoutGrid size={18} />, label: "Cards & Badges", desc: "Flexible containers", section: "cards" },
  { icon: <Bell size={18} />, label: "Feedback", desc: "Alerts, progress, toasts", section: "feedback" },
  { icon: <Compass size={18} />, label: "Navigation", desc: "Tabs, accordion, breadcrumbs", section: "navigation" },
  { icon: <Database size={18} />, label: "Data Display", desc: "Advanced tables, empty states", section: "data" },
];

interface OverviewSectionProps {
  onNavigate?: (section: string) => void;
}

const stats = [
  { label: "Components", value: "40+" },
  { label: "Design Tokens", value: "32" },
  { label: "Colour Modes", value: "2" },
  { label: "Animations", value: "∞" },
];

export function OverviewSection({ onNavigate }: OverviewSectionProps) {
  return (
    <div>
      {/* Hero */}
      <div style={{ marginBottom: "48px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "color-mix(in srgb, var(--primary) 12%, transparent)",
            border: "1px solid color-mix(in srgb, var(--primary) 30%, transparent)",
            borderRadius: "999px",
            padding: "4px 12px",
            marginBottom: "20px",
          }}
        >
          <Sparkles size={12} style={{ color: "var(--primary)" }} />
          <span style={{ fontFamily: "var(--font-family)", fontSize: "12px", fontWeight: "var(--font-weight-medium)", color: "var(--primary)" }}>
            Design System v1.0
          </span>
        </div>
        <h1
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-h1)",
            fontWeight: "var(--font-weight-demibold)",
            color: "var(--foreground)",
            margin: "0 0 16px",
            lineHeight: 1.1,
          }}
        >
          Component{" "}
          <span
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--accent))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Library
          </span>
        </h1>
        <p
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-base)",
            fontWeight: "var(--font-weight-normal)",
            color: "var(--muted-foreground)",
            margin: 0,
            maxWidth: "560px",
            lineHeight: 1.7,
          }}
        >
          A pixel-perfect, animated component library built on CSS custom properties. Every colour, radius and typeface is controlled by design tokens — switch modes, update a variable, and watch everything adapt.
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "40px" }}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.3, ease: "easeOut" }}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-card)",
              padding: "20px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "36px",
                fontWeight: "var(--font-weight-demibold)",
                color: "var(--primary)",
                margin: "0 0 4px",
              }}
            >
              {s.value}
            </p>
            <p
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-label)",
                color: "var(--muted-foreground)",
                margin: 0,
              }}
            >
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Quick nav cards */}
      <div>
        <p
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-label)",
            fontWeight: "var(--font-weight-medium)",
            color: "var(--muted-foreground)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            margin: "0 0 16px",
          }}
        >
          Browse Sections
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
          {cards.map((card, i) => (
            <motion.button
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.25, ease: "easeOut" }}
              whileHover={{ y: -3, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate?.(card.section)}
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-card)",
                padding: "18px",
                cursor: "pointer",
                textAlign: "left",
                boxShadow: "var(--elevation-sm)",
                transition: "border-color 0.15s",
                outline: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "10px",
                  background: "color-mix(in srgb, var(--primary) 14%, transparent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--primary)",
                  marginBottom: "12px",
                }}
              >
                {card.icon}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-label)",
                  fontWeight: "var(--font-weight-medium)",
                  color: "var(--foreground)",
                  margin: "0 0 3px",
                }}
              >
                {card.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "11px",
                  color: "var(--muted-foreground)",
                  margin: 0,
                }}
              >
                {card.desc}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Token reminder */}
      <div
        style={{
          marginTop: "32px",
          background: "color-mix(in srgb, var(--primary) 6%, transparent)",
          border: "1px solid color-mix(in srgb, var(--primary) 20%, transparent)",
          borderRadius: "var(--radius-card)",
          padding: "20px 24px",
          display: "flex",
          gap: "16px",
          alignItems: "flex-start",
        }}
      >
        <Sparkles size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", fontWeight: "var(--font-weight-medium)", color: "var(--foreground)", margin: "0 0 4px" }}>
            Design-token driven
          </p>
          <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--muted-foreground)", margin: 0 }}>
            Every component reads from <code style={{ fontFamily: "monospace", fontSize: "12px", color: "var(--primary)" }}>/src/styles/theme.css</code>. Edit any variable and every surface updates instantly. Light mode colours live in <code style={{ fontFamily: "monospace", fontSize: "12px", color: "var(--primary)" }}>/src/styles/index.css</code>.
          </p>
        </div>
      </div>
    </div>
  );
}