import { useState, useEffect } from "react";
import type React from "react";
import { Sun, Moon, Layers, Type, MousePointer2, FormInput, LayoutGrid, Bell, Compass, Database, ToggleLeft, Palette, Smile } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { SunIcon, MoonIcon } from "./components/showcase/IconSet";

import { OverviewSection } from "./components/showcase/OverviewSection";
import { TypographySection } from "./components/showcase/TypographySection";
import { ButtonsSection } from "./components/showcase/ButtonsSection";
import { FormSection } from "./components/showcase/FormSection";
import { CardsSection } from "./components/showcase/CardsSection";
import { FeedbackSection } from "./components/showcase/FeedbackSection";
import { NavigationSection } from "./components/showcase/NavigationSection";
import { DataSection } from "./components/showcase/DataSection";
import { SwitchesSection } from "./components/showcase/SwitchesSection";
import { ColorsSection } from "./components/showcase/ColorsSection";
import { IconsSection } from "./components/showcase/IconsSection";
import { TabsSection } from "./components/showcase/TabsSection";
import { NotificationsSection } from "./components/showcase/NotificationsSection";

type Theme = "dark" | "light";
type SectionId = "overview" | "colors" | "typography" | "icons" | "buttons" | "tabs" | "form" | "cards" | "feedback" | "notifications" | "navigation" | "data" | "switches";

const sections: { id: SectionId; label: string; icon: React.ReactNode }[] = [
  { id: "overview",   label: "Overview",      icon: <Layers size={15} /> },
  { id: "colors",     label: "Colors",        icon: <Palette size={15} /> },
  { id: "typography", label: "Typography",    icon: <Type size={15} /> },
  { id: "icons",      label: "Icons",         icon: <Smile size={15} /> },
  { id: "buttons",    label: "Buttons",       icon: <MousePointer2 size={15} /> },
  { id: "tabs",       label: "Tabs",          icon: <LayoutGrid size={15} /> },
  { id: "form",       label: "Form Controls", icon: <FormInput size={15} /> },
  { id: "switches",   label: "Switches",      icon: <ToggleLeft size={15} /> },
  { id: "cards",      label: "Cards & Badges",icon: <LayoutGrid size={15} /> },
  { id: "feedback",   label: "Feedback",      icon: <Bell size={15} /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={15} /> },
  { id: "navigation", label: "Navigation",    icon: <Compass size={15} /> },
  { id: "data",       label: "Data Display",  icon: <Database size={15} /> },
];

function SidebarItem({
  item,
  active,
  onClick,
}: {
  item: (typeof sections)[number];
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: "9px",
        padding: "9px 12px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        background: active
          ? "color-mix(in srgb, var(--sidebar-accent) 18%, transparent)"
          : hovered
          ? "color-mix(in srgb, var(--sidebar-accent) 10%, transparent)"
          : "transparent",
        color: active ? "var(--sidebar-primary)" : "var(--sidebar-foreground)",
        fontFamily: "var(--font-family)",
        fontSize: "var(--text-navigation)",
        fontWeight: active ? "var(--font-weight-medium)" : "var(--font-weight-normal)",
        textAlign: "left",
        transition: "all 0.15s ease",
        outline: "none",
        marginBottom: "2px",
      }}
    >
      <span style={{ opacity: active ? 1 : 0.6, transition: "opacity 0.15s" }}>{item.icon}</span>
      {item.label}
    </button>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [active, setActive] = useState<SectionId>("overview");
  const [themeHovered, setThemeHovered] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "light") {
      html.classList.add("light");
      html.classList.remove("dark");
    } else {
      html.classList.remove("light");
      html.classList.add("dark");
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const renderSection = () => {
    switch (active) {
      case "overview":
        return <OverviewSection onNavigate={(s) => setActive(s as SectionId)} />;
      case "colors":
        return <ColorsSection />;
      case "typography":
        return <TypographySection />;
      case "icons":
        return <IconsSection />;
      case "buttons":
        return <ButtonsSection />;
      case "tabs":
        return <TabsSection />;
      case "form":
        return <FormSection />;
      case "switches":
        return <SwitchesSection theme={theme} onToggleTheme={toggleTheme} />;
      case "cards":
        return <CardsSection />;
      case "feedback":
        return <FeedbackSection />;
      case "notifications":
        return <NotificationsSection />;
      case "navigation":
        return <NavigationSection />;
      case "data":
        return <DataSection />;
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        background: "var(--background)",
        color: "var(--foreground)",
        fontFamily: "var(--font-family)",
        transition: "background 0.3s ease, color 0.3s ease",
      }}
    >
      {/* ─── Header ─────────────────────────────────────────────── */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          height: "56px",
          background: "var(--sidebar)",
          borderBottom: "1px solid var(--sidebar-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          transition: "background 0.3s ease",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "8px",
              background: "linear-gradient(135deg, var(--primary), var(--accent))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Layers size={15} style={{ color: "var(--primary-foreground)" }} />
          </div>
          <div>
            <p
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-label)",
                fontWeight: "var(--font-weight-demibold)",
                color: "var(--sidebar-foreground)",
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              Design System
            </p>
            <p
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-caption3)",
                color: "var(--muted-foreground)",
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              v1.0 · Component Library
            </p>
          </div>
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          onMouseEnter={() => setThemeHovered(true)}
          onMouseLeave={() => setThemeHovered(false)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "7px 14px",
            borderRadius: "var(--radius-button)",
            border: "1px solid var(--sidebar-border)",
            background: themeHovered ? "var(--secondary)" : "transparent",
            color: "var(--sidebar-foreground)",
            cursor: "pointer",
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-label)",
            fontWeight: "var(--font-weight-medium)",
            transition: "all 0.15s ease",
            outline: "none",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={theme}
              initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
              transition={{ duration: 0.15 }}
              style={{ display: "flex" }}
            >
              {theme === "dark" ? <SunIcon size={14} /> : <MoonIcon size={14} />}
            </motion.span>
          </AnimatePresence>
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </header>

      {/* ─── Body ───────────────────────────────────────────────── */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Sidebar */}
        <aside
          className="ds-sidebar"
          style={{
            width: "216px",
            flexShrink: 0,
            background: "var(--sidebar)",
            borderRight: "1px solid var(--sidebar-border)",
            overflowY: "auto",
            padding: "16px 10px",
            transition: "background 0.3s ease",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-caption3)",
              fontWeight: "var(--font-weight-medium)",
              color: "var(--muted-foreground)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              margin: "0 0 10px 12px",
            }}
          >
            Sections
          </p>
          {sections.map((s) => (
            <SidebarItem
              key={s.id}
              item={s}
              active={active === s.id}
              onClick={() => setActive(s.id)}
            />
          ))}
        </aside>

        {/* Main content */}
        <main
          style={{
            flex: 1,
            overflowY: "auto",
            background: "var(--background)",
            transition: "background 0.3s ease",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{
                padding: "36px 40px",
                maxWidth: "960px",
                margin: "0 auto",
              }}
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}