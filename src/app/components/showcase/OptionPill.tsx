import React from "react";

export function OptionPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: "var(--font-family)",
        fontWeight: "var(--font-weight-normal)",
        fontSize: "var(--text-table-header)",
        lineHeight: "18px",
        padding: "4px 12px",
        borderRadius: "6px",
        border: active ? "1px solid var(--ds-primary)" : "1px solid var(--ds-line)",
        background: active ? "var(--ds-interactive-01)" : "transparent",
        color: active ? "var(--ds-primary)" : "var(--ds-t_third)",
        cursor: "pointer",
        transition: "all 0.15s ease",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </button>
  );
}
