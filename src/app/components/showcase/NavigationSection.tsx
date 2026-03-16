import { useState } from "react";
import type React from "react";
import { ChevronRight, Home, LayoutGrid, FileText, Settings, ChevronLeft, ChevronRight as ChevRt } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ComponentCard, SectionHeader } from "./ComponentCard";

/* ─── Tabs ───────────────────────────────────────────────────────── */
function DSTabs({
  tabs,
  content,
}: {
  tabs: string[];
  content: React.ReactNode[];
}) {
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* Tab bar */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid var(--border)",
          gap: "0",
          position: "relative",
        }}
      >
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActive(i)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "10px 18px",
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-navigation)",
              fontWeight: active === i ? "var(--font-weight-medium)" : "var(--font-weight-normal)",
              color: active === i ? "var(--foreground)" : "var(--muted-foreground)",
              position: "relative",
              transition: "color 0.15s ease",
              outline: "none",
            }}
          >
            {tab}
            {active === i && (
              <motion.div
                layoutId="tab-underline"
                style={{
                  position: "absolute",
                  bottom: -1,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: "var(--primary)",
                  borderRadius: "1px 1px 0 0",
                }}
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          style={{ padding: "20px 0" }}
        >
          {content[active]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ─── Pill Tabs ──────────────────────────────────────────────────── */
function DSPillTabs({ tabs, uid }: { tabs: string[]; uid: string }) {
  const [active, setActive] = useState(0);
  return (
    <div
      style={{
        display: "inline-flex",
        background: "var(--muted)",
        borderRadius: "999px",
        padding: "4px",
        gap: "2px",
        position: "relative",
      }}
    >
      {tabs.map((tab, i) => (
        <button
          key={tab}
          onClick={() => setActive(i)}
          style={{
            position: "relative",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "6px 16px",
            borderRadius: "999px",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-label)",
            fontWeight: "var(--font-weight-medium)",
            color: active === i ? "var(--foreground)" : "var(--muted-foreground)",
            transition: "color 0.15s",
            zIndex: 1,
            outline: "none",
          }}
        >
          {active === i && (
            <motion.div
              layoutId={`pill-bg-${uid}`}
              style={{
                position: "absolute",
                inset: 0,
                background: "var(--card)",
                borderRadius: "999px",
                boxShadow: "var(--elevation-sm)",
                zIndex: -1,
              }}
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            />
          )}
          {tab}
        </button>
      ))}
    </div>
  );
}

/* ─── Breadcrumbs ────────────────────────────────────────────────── */
function DSBreadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
        flexWrap: "wrap",
      }}
    >
      {items.map((item, i) => (
        <span key={i} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          {i > 0 && <ChevronRight size={13} style={{ color: "var(--muted-foreground)" }} />}
          {item.href && i < items.length - 1 ? (
            <a
              href={item.href}
              onClick={(e) => e.preventDefault()}
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-label)",
                color: "var(--muted-foreground)",
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
            >
              {item.label}
            </a>
          ) : (
            <span
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-label)",
                color: i === items.length - 1 ? "var(--foreground)" : "var(--muted-foreground)",
                fontWeight: i === items.length - 1 ? "var(--font-weight-medium)" : "var(--font-weight-normal)",
              }}
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

/* ─── Pagination ─────────────────────────────────────────────────── */
function DSPagination({ total = 8 }: { total?: number }) {
  const [page, setPage] = useState(3);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        style={{
          width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
          borderRadius: "var(--radius-card)", background: "var(--secondary)", border: "1px solid var(--border)",
          cursor: page === 1 ? "not-allowed" : "pointer", opacity: page === 1 ? 0.4 : 1, color: "var(--foreground)",
        }}
      >
        <ChevronLeft size={14} />
      </button>

      {Array.from({ length: total }, (_, i) => i + 1).map((p) => {
        const active = p === page;
        const showDots = (p === 2 && page > 4) || (p === total - 1 && page < total - 3);
        const visible = p === 1 || p === total || (p >= page - 1 && p <= page + 1);
        if (!visible && !showDots) return null;
        if (showDots) {
          return (
            <span key={p} style={{ width: 36, textAlign: "center", color: "var(--muted-foreground)", fontFamily: "var(--font-family)", fontSize: "var(--text-label)" }}>…</span>
          );
        }
        return (
          <motion.button
            key={p}
            onClick={() => setPage(p)}
            whileTap={{ scale: 0.92 }}
            style={{
              width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: "var(--radius-card)", cursor: "pointer", border: "none",
              background: active ? "var(--primary)" : "var(--secondary)",
              color: active ? "var(--primary-foreground)" : "var(--foreground)",
              fontFamily: "var(--font-family)", fontSize: "var(--text-label)",
              fontWeight: active ? "var(--font-weight-medium)" : "var(--font-weight-normal)",
              transition: "all 0.15s",
            }}
          >
            {p}
          </motion.button>
        );
      })}

      <button
        onClick={() => setPage((p) => Math.min(total, p + 1))}
        disabled={page === total}
        style={{
          width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
          borderRadius: "var(--radius-card)", background: "var(--secondary)", border: "1px solid var(--border)",
          cursor: page === total ? "not-allowed" : "pointer", opacity: page === total ? 0.4 : 1, color: "var(--foreground)",
        }}
      >
        <ChevRt size={14} />
      </button>
    </div>
  );
}

/* ─── Accordion ──────────────────────────────────────────────────── */
function DSAccordion({ items }: { items: { title: string; content: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-card)",
            overflow: "hidden",
            background: "var(--card)",
          }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 20px",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              color: "var(--foreground)",
              textAlign: "left",
            }}
          >
            {item.title}
            <motion.div
              animate={{ rotate: open === i ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              style={{ color: "var(--muted-foreground)", flexShrink: 0 }}
            >
              <ChevronRight size={16} style={{ transform: "rotate(90deg)" }} />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
                style={{ overflow: "hidden" }}
              >
                <div
                  style={{
                    padding: "0 20px 16px",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "14px",
                  }}
                >
                  <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-base)", color: "var(--muted-foreground)", margin: 0 }}>
                    {item.content}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ─── Sidebar Nav ────────────────────────────────────────────────── */
function MiniSidebar() {
  const [active, setActive] = useState("overview");
  const items = [
    { id: "overview", label: "Overview", icon: <Home size={15} /> },
    { id: "projects", label: "Projects", icon: <LayoutGrid size={15} /> },
    { id: "documents", label: "Documents", icon: <FileText size={15} /> },
    { id: "settings", label: "Settings", icon: <Settings size={15} /> },
  ];

  return (
    <div
      style={{
        background: "var(--sidebar)",
        border: "1px solid var(--sidebar-border)",
        borderRadius: "var(--radius-card)",
        padding: "8px",
        width: "200px",
        flexShrink: 0,
      }}
    >
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "9px 12px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-navigation)",
            fontWeight: active === item.id ? "var(--font-weight-medium)" : "var(--font-weight-normal)",
            background: active === item.id ? "var(--sidebar-accent)" : "transparent",
            color: active === item.id ? "var(--sidebar-primary)" : "var(--sidebar-foreground)",
            textAlign: "left",
            transition: "all 0.15s ease",
            marginBottom: "2px",
          }}
        >
          {item.icon}
          {item.label}
        </button>
      ))}
    </div>
  );
}

/* ─── Navigation Section ─────────────────────────────────────────── */
export function NavigationSection() {
  return (
    <div>
      <SectionHeader
        title="Navigation"
        description="Tabs, breadcrumbs, pagination, accordion and sidebar nav — all with spring-physics animations."
      />

      {/* Line Tabs */}
      <ComponentCard title="Underline Tabs" description="Sliding indicator driven by Motion layoutId.">
        <DSTabs
          tabs={["Overview", "Analytics", "Integrations", "Settings"]}
          content={[
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-base)", color: "var(--muted-foreground)", margin: 0 }}>
              Dashboard overview with key metrics and recent activity.
            </p>,
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-base)", color: "var(--muted-foreground)", margin: 0 }}>
              Detailed analytics and funnel breakdowns for the last 30 days.
            </p>,
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-base)", color: "var(--muted-foreground)", margin: 0 }}>
              Manage your third-party integrations and API connections.
            </p>,
            <p style={{ fontFamily: "var(--font-family)", fontSize: "var(--text-base)", color: "var(--muted-foreground)", margin: 0 }}>
              Account preferences, billing and team management.
            </p>,
          ]}
        />
      </ComponentCard>

      {/* Pill Tabs */}
      <ComponentCard title="Pill Tabs" description="Segmented control style with animated background pill.">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <DSPillTabs tabs={["Week", "Month", "Quarter", "Year"]} uid="1" />
          <DSPillTabs tabs={["All", "Active", "Archived"]} uid="2" />
        </div>
      </ComponentCard>

      {/* Breadcrumbs */}
      <ComponentCard title="Breadcrumbs" description="Click to simulate navigation between levels.">
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <DSBreadcrumbs items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: "Design System" }]} />
          <DSBreadcrumbs items={[{ label: "Home", href: "/" }, { label: "Settings", href: "/settings" }, { label: "Billing", href: "/billing" }, { label: "Invoice #1042" }]} />
        </div>
      </ComponentCard>

      {/* Pagination */}
      <ComponentCard title="Pagination" description="Smart ellipsis with spring-animation page buttons.">
        <DSPagination total={8} />
      </ComponentCard>

      {/* Accordion */}
      <ComponentCard title="Accordion" description="Animated height expansion using AnimatePresence.">
        <DSAccordion
          items={[
            { title: "What is a design token?", content: "Design tokens are the visual design atoms of the design system — specifically, they are named entities that store visual design attributes. They are used in place of hard-coded values to ensure a scalable and consistent visual system." },
            { title: "How do I switch between light and dark mode?", content: "Toggle the theme switch in the top-right corner of the header. The app applies a .light class to the <html> element, which overrides the default dark CSS variables via a cascade." },
            { title: "Can I customise the design tokens?", content: "Yes — all tokens are defined in /src/styles/theme.css as CSS custom properties. Update any variable and every component that references it will update automatically." },
            { title: "What animation library is used?", content: "Motion (the successor to Framer Motion) powers all animations. Import from 'motion/react' and use the motion component or AnimatePresence for enter/exit transitions." },
          ]}
        />
      </ComponentCard>

      {/* Sidebar nav */}
      <ComponentCard title="Sidebar Navigation" description="Mini sidebar with active-state indicator.">
        <MiniSidebar />
      </ComponentCard>
    </div>
  );
}