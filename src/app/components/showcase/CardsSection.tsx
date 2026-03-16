import { useState } from "react";
import type React from "react";
import { Heart, Share2, MoreHorizontal, ArrowUpRight, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";
import { ComponentCard, SectionHeader } from "./ComponentCard";

/* ─── Badge ──────────────────────────────────────────────────────── */
type BadgeVariant = "default" | "success" | "warning" | "destructive" | "outline" | "muted";

export function DSBadge({
  variant = "default",
  children,
  dot,
  size = "sm",
}: {
  variant?: BadgeVariant;
  children: React.ReactNode;
  dot?: boolean;
  size?: "xs" | "sm" | "md";
}) {
  const styles: Record<BadgeVariant, React.CSSProperties> = {
    default: { background: "var(--primary)", color: "var(--primary-foreground)" },
    success: { background: "rgba(15,133,86,0.15)", color: "rgba(15,133,86,1)", border: "1px solid rgba(15,133,86,0.3)" },
    warning: { background: "rgba(210,160,50,0.15)", color: "rgba(180,130,30,1)", border: "1px solid rgba(210,160,50,0.3)" },
    destructive: { background: "rgba(195,66,66,0.15)", color: "var(--destructive)", border: "1px solid rgba(195,66,66,0.3)" },
    outline: { background: "transparent", color: "var(--foreground)", border: "1px solid var(--border)" },
    muted: { background: "var(--muted)", color: "var(--muted-foreground)" },
  };

  const pads: Record<"xs" | "sm" | "md", React.CSSProperties> = {
    xs: { padding: "1px 6px", fontSize: "10px" },
    sm: { padding: "3px 10px", fontSize: "11px" },
    md: { padding: "5px 14px", fontSize: "var(--text-label)" },
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        borderRadius: "999px",
        fontFamily: "var(--font-family)",
        fontWeight: "var(--font-weight-medium)",
        whiteSpace: "nowrap",
        ...pads[size],
        ...styles[variant],
      }}
    >
      {dot && (
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "currentColor",
            opacity: 0.8,
            flexShrink: 0,
          }}
        />
      )}
      {children}
    </span>
  );
}

/* ─── DS Card ────────────────────────────────────────────────────── */
function DSCard({
  title,
  subtitle,
  badge,
  actions,
  children,
  hoverable = false,
  accentTop,
}: {
  title?: string;
  subtitle?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  hoverable?: boolean;
  accentTop?: string;
}) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.25)" } : {}}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
        overflow: "hidden",
        position: "relative",
        boxShadow: "var(--elevation-sm)",
      }}
    >
      {accentTop && (
        <div style={{ height: "4px", background: accentTop }} />
      )}
      <div style={{ padding: "20px" }}>
        {(title || badge || actions) && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: children ? "12px" : 0 }}>
            <div>
              {badge && <div style={{ marginBottom: "8px" }}>{badge}</div>}
              {title && (
                <h4
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--text-h4)",
                    fontWeight: "var(--font-weight-demibold)",
                    color: "var(--card-foreground)",
                    margin: 0,
                  }}
                >
                  {title}
                </h4>
              )}
              {subtitle && (
                <p
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--text-label)",
                    color: "var(--muted-foreground)",
                    margin: "4px 0 0",
                  }}
                >
                  {subtitle}
                </p>
              )}
            </div>
            {actions && <div>{actions}</div>}
          </div>
        )}
        {children}
      </div>
    </motion.div>
  );
}

/* ─── Stat Card ──────────────────────────────────────────────────── */
function StatCard({ label, value, delta, positive }: { label: string; value: string; delta: string; positive: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -3, boxShadow: "0 10px 24px rgba(0,0,0,0.2)" }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
        padding: "20px",
        boxShadow: "var(--elevation-sm)",
      }}
    >
      <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--muted-foreground)", margin: "0 0 8px" }}>
        {label}
      </p>
      <p style={{ fontFamily: "var(--font-family)", fontSize: "32px", fontWeight: "var(--font-weight-demibold)", color: "var(--foreground)", margin: "0 0 8px" }}>
        {value}
      </p>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "3px",
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-label)",
          color: positive ? "rgba(15,133,86,1)" : "var(--destructive)",
          background: positive ? "rgba(15,133,86,0.12)" : "rgba(195,66,66,0.12)",
          padding: "2px 8px",
          borderRadius: "999px",
        }}
      >
        {positive ? "↑" : "↓"} {delta}
      </span>
    </motion.div>
  );
}

/* ─── Cards & Badges Section ─────────────────────────────────────── */
export function CardsSection() {
  const [liked, setLiked] = useState(false);

  return (
    <div>
      <SectionHeader
        title="Cards & Badges"
        description="Flexible containers with hover-lift animations, accent tops, and a full badge system."
      />

      {/* Badge variants */}
      <ComponentCard title="Badges" description="Semantic colour variants with optional dot indicator.">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <DSBadge variant="default">Primary</DSBadge>
            <DSBadge variant="success">Success</DSBadge>
            <DSBadge variant="warning">Warning</DSBadge>
            <DSBadge variant="destructive">Error</DSBadge>
            <DSBadge variant="outline">Outline</DSBadge>
            <DSBadge variant="muted">Muted</DSBadge>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <DSBadge variant="success" dot>Active</DSBadge>
            <DSBadge variant="warning" dot>Pending</DSBadge>
            <DSBadge variant="destructive" dot>Offline</DSBadge>
            <DSBadge variant="muted" dot>Idle</DSBadge>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <DSBadge variant="default" size="xs">XS Badge</DSBadge>
            <DSBadge variant="default" size="sm">SM Badge</DSBadge>
            <DSBadge variant="default" size="md">MD Badge</DSBadge>
          </div>
        </div>
      </ComponentCard>

      {/* Stat cards */}
      <ComponentCard title="Stat Cards" description="Hover to see the lift animation.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          <StatCard label="Total Revenue" value="$48,294" delta="12.4%" positive />
          <StatCard label="Active Users" value="3,812" delta="8.1%" positive />
          <StatCard label="Churn Rate" value="2.4%" delta="0.6%" positive={false} />
        </div>
      </ComponentCard>

      {/* Content cards */}
      <ComponentCard title="Content Cards" description="Card layouts for content-heavy use cases. Hover for lift.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
          <DSCard
            title="Design Tokens"
            subtitle="Updated 2 hrs ago"
            badge={<DSBadge variant="success" dot size="xs">Live</DSBadge>}
            actions={
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted-foreground)", padding: "4px", display: "flex" }}>
                <MoreHorizontal size={16} />
              </button>
            }
            hoverable
          >
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--muted-foreground)", margin: "0 0 16px" }}>
              Centralised design variables for colour, spacing, radius and typography.
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setLiked((l) => !l)}
                style={{
                  display: "flex", alignItems: "center", gap: "5px",
                  background: "none", border: "none", cursor: "pointer",
                  color: liked ? "var(--destructive)" : "var(--muted-foreground)",
                  fontFamily: "var(--font-family)", fontSize: "var(--text-label)",
                  transition: "color 0.15s",
                }}
              >
                <Heart size={14} fill={liked ? "currentColor" : "none"} />
                {liked ? 24 : 23}
              </motion.button>
              <button style={{ display: "flex", alignItems: "center", gap: "5px", background: "none", border: "none", cursor: "pointer", color: "var(--muted-foreground)", fontFamily: "var(--font-family)", fontSize: "var(--text-label)" }}>
                <Share2 size={14} /> Share
              </button>
            </div>
          </DSCard>

          <DSCard
            title="Pro Plan"
            subtitle="$49 / month"
            accentTop="linear-gradient(90deg, var(--primary), var(--accent))"
            badge={<DSBadge variant="default" size="xs">Popular</DSBadge>}
            hoverable
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
              {["Unlimited projects", "Priority support", "Advanced analytics"].map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <ShieldCheck size={13} style={{ color: "var(--primary)", flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--muted-foreground)" }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              style={{
                width: "100%", height: "36px", borderRadius: "var(--radius-button)", background: "var(--primary)",
                color: "var(--primary-foreground)", border: "none", cursor: "pointer", fontFamily: "var(--font-family)",
                fontSize: "var(--text-button)", fontWeight: "var(--font-weight-medium)", display: "flex",
                alignItems: "center", justifyContent: "center", gap: "6px",
              }}
            >
              Upgrade <ArrowUpRight size={13} />
            </button>
          </DSCard>

          <DSCard
            title="AI Assistant"
            subtitle="Beta feature"
            badge={<DSBadge variant="warning" dot size="xs">Beta</DSBadge>}
            hoverable
          >
            <div
              style={{
                background: "linear-gradient(135deg, color-mix(in srgb, var(--primary) 10%, transparent), color-mix(in srgb, var(--accent) 10%, transparent))",
                borderRadius: "10px",
                padding: "16px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "12px",
              }}
            >
              <Sparkles size={20} style={{ color: "var(--primary)" }} />
              <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--foreground)", margin: 0 }}>
                Ask anything about your data
              </p>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              {["Summarise", "Analyse", "Export"].map((t) => (
                <button
                  key={t}
                  style={{
                    flex: 1, height: "30px", borderRadius: "var(--radius-button)", background: "var(--secondary)",
                    color: "var(--secondary-foreground)", border: "1px solid var(--border)", cursor: "pointer",
                    fontFamily: "var(--font-family)", fontSize: "11px", fontWeight: "var(--font-weight-medium)",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </DSCard>
        </div>
      </ComponentCard>

      {/* Feature cards with icons */}
      <ComponentCard title="Feature Cards" description="Icon-led cards for landing pages and feature lists.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
          {[
            { icon: <Zap size={20} />, title: "Blazing Fast", desc: "Optimised build pipeline with zero-config setup." },
            { icon: <ShieldCheck size={20} />, title: "Secure by Default", desc: "End-to-end encryption on all data at rest." },
            { icon: <Sparkles size={20} />, title: "AI Powered", desc: "Smart suggestions and auto-completion built in." },
          ].map((f) => (
            <motion.div
              key={f.title}
              whileHover={{ y: -3, boxShadow: "0 10px 24px rgba(0,0,0,0.2)" }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-card)",
                padding: "20px",
                boxShadow: "var(--elevation-sm)",
              }}
            >
              <div
                style={{
                  width: 40, height: 40, borderRadius: "10px",
                  background: "color-mix(in srgb, var(--primary) 15%, transparent)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--primary)", marginBottom: "14px",
                }}
              >
                {f.icon}
              </div>
              <h4 style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-h4)", fontWeight: "var(--font-weight-demibold)", color: "var(--foreground)", margin: "0 0 6px" }}>
                {f.title}
              </h4>
              <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--muted-foreground)", margin: 0 }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </ComponentCard>
    </div>
  );
}