import React from "react";

interface ComponentCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  noPad?: boolean;
}

export function ComponentCard({ title, description, children, noPad }: ComponentCardProps) {
  return (
    <div
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
        marginBottom: "20px",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "20px 24px 16px" }}>
        <h3
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-h3)",
            fontWeight: "var(--font-weight-demibold)",
            color: "var(--card-foreground)",
            margin: 0,
          }}
        >
          {title}
        </h3>
        {description && (
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-normal)",
              color: "var(--muted-foreground)",
              margin: "6px 0 0",
            }}
          >
            {description}
          </p>
        )}
      </div>
      <div
        style={{
          borderTop: "1px solid var(--border)",
          padding: noPad ? 0 : "24px",
          background: "var(--background)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div style={{ marginBottom: "28px" }}>
      <h2
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--text-h2)",
          fontWeight: "var(--font-weight-demibold)",
          color: "var(--foreground)",
          margin: 0,
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-body2)",
            lineHeight: "var(--line-height-body2)",
            fontWeight: "var(--font-weight-normal)",
            color: "var(--muted-foreground)",
            margin: "8px 0 0",
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/** Small tag showing a prop label e.g. "variant='primary'" */
export function PropTag({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "monospace",
        fontSize: "11px",
        background: "var(--muted)",
        color: "var(--muted-foreground)",
        borderRadius: "4px",
        padding: "2px 6px",
        marginTop: "6px",
      }}
    >
      {children}
    </span>
  );
}

export function DemoRow({
  label,
  children,
  vertical,
}: {
  label?: string;
  children: React.ReactNode;
  vertical?: boolean;
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      {label && (
        <p
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-table-header)",
            fontWeight: "var(--font-weight-normal)",
            color: "var(--muted-foreground)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            margin: "0 0 12px",
          }}
        >
          {label}
        </p>
      )}
      <div
        style={{
          display: "flex",
          flexDirection: vertical ? "column" : "row",
          flexWrap: "wrap",
          gap: "12px",
          alignItems: vertical ? "flex-start" : "center",
        }}
      >
        {children}
      </div>
    </div>
  );
}