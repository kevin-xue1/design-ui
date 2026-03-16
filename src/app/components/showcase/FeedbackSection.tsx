import { useState, useEffect } from "react";
import { AlertTriangle, Info, XCircle, X, Bell, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ComponentCard, SectionHeader } from "./ComponentCard";

/* ─── Alert styles (kept for Toast styling) ─────────────────────── */
type AlertVariant = "info" | "success" | "warning" | "error";

const alertStyles: Record<string, { icon: React.ReactNode; bg: string; border: string; accent: string }> = {
  info: {
    icon: <Info size={16} />,
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.25)",
    accent: "rgba(96,165,250,1)",
  },
  success: {
    icon: <CheckCircle2 size={16} />,
    bg: "rgba(15,133,86,0.08)",
    border: "rgba(15,133,86,0.25)",
    accent: "rgba(15,133,86,1)",
  },
  warning: {
    icon: <AlertTriangle size={16} />,
    bg: "rgba(210,160,50,0.1)",
    border: "rgba(210,160,50,0.3)",
    accent: "rgba(180,130,30,1)",
  },
  error: {
    icon: <XCircle size={16} />,
    bg: "rgba(195,66,66,0.08)",
    border: "rgba(195,66,66,0.25)",
    accent: "var(--destructive)",
  },
};

/* ─── Progress Bar ───────────────────────────────────────────────── */
function DSProgress({
  label,
  value,
  variant = "default",
  animated = false,
  showValue = true,
}: {
  label?: string;
  value: number;
  variant?: "default" | "success" | "warning" | "destructive";
  animated?: boolean;
  showValue?: boolean;
}) {
  const [displayed, setDisplayed] = useState(animated ? 0 : value);

  useEffect(() => {
    if (!animated) return;
    const timer = setTimeout(() => setDisplayed(value), 300);
    return () => clearTimeout(timer);
  }, [value, animated]);

  const colors: Record<string, string> = {
    default: "var(--primary)",
    success: "rgba(15,133,86,1)",
    warning: "rgba(210,160,50,1)",
    destructive: "var(--destructive)",
  };

  return (
    <div style={{ width: "100%" }}>
      {(label || showValue) && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          {label && <span style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--foreground)" }}>{label}</span>}
          {showValue && <span style={{ fontFamily: "monospace", fontSize: "var(--text-label)", color: "var(--muted-foreground)" }}>{displayed}%</span>}
        </div>
      )}
      <div
        style={{
          width: "100%",
          height: "8px",
          background: "var(--muted)",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${displayed}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            height: "100%",
            background: colors[variant],
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  );
}

/* ─── Toast ──────────────────────────────────────────────────────── */
interface ToastItem {
  id: number;
  variant: AlertVariant;
  message: string;
}

function ToastContainer({ toasts, remove }: { toasts: ToastItem[]; remove: (id: number) => void }) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      <AnimatePresence>
        {toasts.map((t) => {
          const cfg = alertStyles[t.variant];
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.88 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "var(--card)",
                border: `1px solid ${cfg.border}`,
                borderRadius: "var(--radius-card)",
                padding: "12px 16px",
                minWidth: "280px",
                maxWidth: "360px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
                pointerEvents: "auto",
              }}
            >
              <span style={{ color: cfg.accent, flexShrink: 0 }}>{cfg.icon}</span>
              <span style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--foreground)", flex: 1 }}>
                {t.message}
              </span>
              <button
                onClick={() => remove(t.id)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted-foreground)", display: "flex", padding: "2px", flexShrink: 0 }}
              >
                <X size={13} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/* ─── Skeleton ───────────────────────────────────────────────────── */
function Skeleton({ width, height = 16, rounded }: { width?: string; height?: number; rounded?: boolean }) {
  return (
    <div
      className="ds-shimmer"
      style={{
        width: width || "100%",
        height,
        borderRadius: rounded ? "999px" : "6px",
        flexShrink: 0,
      }}
    />
  );
}

/* ─── Feedback Section ───────────────────────────────────────────── */
export function FeedbackSection() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [nextId, setNextId] = useState(1);

  const addToast = (variant: AlertVariant) => {
    const messages: Record<AlertVariant, string> = {
      success: "Changes saved successfully.",
      error: "Something went wrong. Please try again.",
      warning: "Your session will expire in 5 minutes.",
      info: "A new version is available to install.",
    };
    const id = nextId;
    setNextId((n) => n + 1);
    setToasts((t) => [...t, { id, variant, message: messages[variant] }]);
    setTimeout(() => setToasts((t) => t.filter((tt) => tt.id !== id)), 4000);
  };

  const removeToast = (id: number) => setToasts((t) => t.filter((tt) => tt.id !== id));

  return (
    <div>
      <SectionHeader
        title="Feedback"
        description="Progress indicators, skeletons, and toast notifications keep users informed."
      />

      {/* Progress */}
      <ComponentCard title="Progress Bars" description="Animated width transitions using motion.">
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "520px" }}>
          <DSProgress label="Upload progress" value={72} animated />
          <DSProgress label="Storage used" value={88} variant="warning" animated />
          <DSProgress label="Error rate" value={34} variant="destructive" animated />
          <DSProgress label="Uptime" value={99} variant="success" animated />
        </div>
      </ComponentCard>

      {/* Toasts */}
      <ComponentCard title="Toast Notifications" description="Click buttons to trigger animated toasts (bottom-right corner).">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {(["success", "error", "warning", "info"] as AlertVariant[]).map((v) => (
            <button
              key={v}
              onClick={() => addToast(v)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                height: "32px",
                padding: "0 16px",
                borderRadius: "8px",
                border: "1px solid var(--ds-line)",
                background: "var(--ds-interactive-01)",
                color: "var(--ds-t_primay)",
                fontFamily: "var(--font-family)",
                fontWeight: "var(--font-weight-medium)",
                fontSize: "var(--text-table-header)",
                cursor: "pointer",
              }}
            >
              <Bell size={13} /> {v.charAt(0).toUpperCase() + v.slice(1)} toast
            </button>
          ))}
        </div>
        <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-label)", color: "var(--muted-foreground)", marginTop: "12px" }}>
          Toasts auto-dismiss after 4 seconds.
        </p>
      </ComponentCard>

      {/* Skeleton */}
      <ComponentCard title="Skeleton Loader" description="Shimmer animation for content placeholders.">
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          {/* Card skeleton */}
          <div
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-card)",
              padding: "20px",
              width: "260px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Skeleton width="40px" height={40} rounded />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                <Skeleton width="60%" height={12} />
                <Skeleton width="40%" height={10} />
              </div>
            </div>
            <Skeleton height={10} />
            <Skeleton height={10} width="85%" />
            <Skeleton height={10} width="70%" />
            <Skeleton height={32} />
          </div>

          {/* List skeleton */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "12px", minWidth: "200px" }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Skeleton width="32px" height={32} rounded />
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "5px" }}>
                  <Skeleton height={10} width={`${60 + i * 8}%`} />
                  <Skeleton height={8} width={`${40 + i * 5}%`} />
                </div>
                <Skeleton width="60px" height={24} rounded />
              </div>
            ))}
          </div>
        </div>
      </ComponentCard>

      <ToastContainer toasts={toasts} remove={removeToast} />
    </div>
  );
}