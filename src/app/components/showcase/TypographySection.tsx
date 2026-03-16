import { ComponentCard, SectionHeader } from "./ComponentCard";

// Helper function to get CSS variable value
function getCSSValue(varName: string): string {
  if (typeof window !== 'undefined') {
    const root = document.documentElement;
    return getComputedStyle(root).getPropertyValue(varName).trim();
  }
  return '';
}

const typeScale = [
  { name: "Display1", var: "--text-display1", weight: "--font-weight-bold", lineHeight: "--line-height-display1", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Display2", var: "--text-display2", weight: "--font-weight-demibold", lineHeight: "--line-height-display2", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Title1", var: "--text-title1", weight: "--font-weight-demibold", lineHeight: "--line-height-title1", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Title2", var: "--text-title2", weight: "--font-weight-medium", lineHeight: "--line-height-title2", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Title3", var: "--text-title3", weight: "--font-weight-medium", lineHeight: "--line-height-title3", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Title4", var: "--text-title4", weight: "--font-weight-medium", lineHeight: "--line-height-title4", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Title5", var: "--text-title5", weight: "--font-weight-demibold", lineHeight: "--line-height-title5", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Headline1", var: "--text-headline1", weight: "--font-weight-demibold", lineHeight: "--line-height-headline1", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Headline2", var: "--text-headline2", weight: "--font-weight-demibold", lineHeight: "--line-height-headline2", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Headline3", var: "--text-headline3", weight: "--font-weight-demibold", lineHeight: "--line-height-headline3", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Headline4", var: "--text-headline4", weight: "--font-weight-demibold", lineHeight: "--line-height-headline4", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Headline5", var: "--text-headline5", weight: "--font-weight-demibold", lineHeight: "--line-height-headline5", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Headline6", var: "--text-headline6", weight: "--font-weight-light", lineHeight: "--line-height-headline6", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Subtitle1", var: "--text-subtitle1", weight: "--font-weight-medium", lineHeight: "--line-height-subtitle1", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Subtitle2", var: "--text-subtitle2", weight: "--font-weight-medium", lineHeight: "--line-height-subtitle2", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Subtitle3", var: "--text-subtitle3", weight: "--font-weight-normal", lineHeight: "--line-height-subtitle3", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Subtitle4", var: "--text-subtitle4", weight: "--font-weight-medium", lineHeight: "--line-height-subtitle4", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Subtitle5", var: "--text-subtitle5", weight: "--font-weight-medium", lineHeight: "--line-height-subtitle5", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Subtitle6", var: "--text-subtitle6", weight: "--font-weight-medium", lineHeight: "--line-height-subtitle6", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Subtitle7", var: "--text-subtitle7", weight: "--font-weight-medium", lineHeight: "--line-height-subtitle7", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Body1", var: "--text-body1", weight: "--font-weight-normal", lineHeight: "--line-height-body1", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Body2", var: "--text-body2", weight: "--font-weight-normal", lineHeight: "--line-height-body2", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Btry/Link-1", var: "--text-btry-link1", weight: "--font-weight-medium", lineHeight: "--line-height-btry-link1", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Btry/Link2", var: "--text-btry-link2", weight: "--font-weight-medium", lineHeight: "--line-height-btry-link2", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Btry/Link3", var: "--text-btry-link3", weight: "--font-weight-medium", lineHeight: "--line-height-btry-link3", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Btry/Link4", var: "--text-btry-link4", weight: "--font-weight-medium", lineHeight: "--line-height-btry-link4", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Caption1", var: "--text-caption1", weight: "--font-weight-normal", lineHeight: "--line-height-caption1", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Caption2", var: "--text-caption2", weight: "--font-weight-normal", lineHeight: "--line-height-caption2", sample: "$AsterDEX 1234567890OoIiLl" },
  { name: "Caption3", var: "--text-caption3", weight: "--font-weight-normal", lineHeight: "--line-height-caption3", sample: "$AsterDEX 1234567890OoIiLl" },
];

const weights = [
  { name: "Light", var: "--font-weight-light", value: "300" },
  { name: "Normal", var: "--font-weight-normal", value: "400" },
  { name: "Medium", var: "--font-weight-medium", value: "500" },
  { name: "Demibold", var: "--font-weight-demibold", value: "600" },
  { name: "Bold", var: "--font-weight-bold", value: "700" },
];

// Detailed specifications for Btn/Link and Caption
const detailedSpecs = [
  { 
    font: "Btn/Link1", 
    fontSize: "20px, 1.25rem", 
    fontWeight: "medium 500", 
    lineHeightRatio: "1.4",
    lineHeight: "20px, 1.25rem"
  },
  { 
    font: "Btn/Link2", 
    fontSize: "16px, 1rem", 
    fontWeight: "medium 500", 
    lineHeightRatio: "1.5",
    lineHeight: "16px, 1rem"
  },
  { 
    font: "Btn/Link3", 
    fontSize: "14px, 0.875rem", 
    fontWeight: "medium 500", 
    lineHeightRatio: "1.5",
    lineHeight: "14px, 0.875rem"
  },
  { 
    font: "Btn/Link4", 
    fontSize: "12px, 0.75rem", 
    fontWeight: "medium 500", 
    lineHeightRatio: "1.5",
    lineHeight: "12px, 0.75rem"
  },
  { 
    font: "Caption1", 
    fontSize: "12px, 0.75rem", 
    fontWeight: "regular 400", 
    lineHeightRatio: "1.5",
    lineHeight: "18px, 1.125rem"
  },
  { 
    font: "Caption2", 
    fontSize: "11px, 0.6875rem", 
    fontWeight: "regular 400", 
    lineHeightRatio: "1.55",
    lineHeight: "17px, 1.0625rem"
  },
  { 
    font: "Caption3", 
    fontSize: "10px, 0.625rem", 
    fontWeight: "regular 400", 
    lineHeightRatio: "1.6",
    lineHeight: "16px, 1rem"
  },
];

// Detailed specifications for Headlines
const headlineSpecs = [
  { 
    font: "Headline1", 
    fontSize: "32px, 2rem", 
    fontWeight: "demibold 600", 
    lineHeightRatio: "1.25",
    lineHeight: "40px, 2.5rem"
  },
  { 
    font: "Headline2", 
    fontSize: "28px, 1.75rem", 
    fontWeight: "demibold 600", 
    lineHeightRatio: "1.3",
    lineHeight: "36px, 2.25rem"
  },
  { 
    font: "Headline3", 
    fontSize: "24px, 1.5rem", 
    fontWeight: "demibold 600", 
    lineHeightRatio: "1.35",
    lineHeight: "32px, 2rem"
  },
  { 
    font: "Headline4", 
    fontSize: "20px, 1.25rem", 
    fontWeight: "demibold 600", 
    lineHeightRatio: "1.4",
    lineHeight: "28px, 1.75rem"
  },
  { 
    font: "Headline5", 
    fontSize: "18px, 1.125rem", 
    fontWeight: "demibold 600", 
    lineHeightRatio: "1.45",
    lineHeight: "26px, 1.625rem"
  },
  { 
    font: "Headline6", 
    fontSize: "18px, 1.125rem", 
    fontWeight: "light 300", 
    lineHeightRatio: "1.45",
    lineHeight: "26px, 1.625rem"
  },
];

export function TypographySection() {
  return (
    <div>
      <SectionHeader
        title="Typography"
        description="The complete type scale defined via CSS custom properties. All sizes reference var() tokens — update theme.css to cascade changes everywhere."
      />

      {/* Type scale */}
      <ComponentCard title="Type Scale" description="From display headings down to table headers.">
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {typeScale.map((entry, i) => (
            <div
              key={entry.name}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "24px",
                padding: "18px 0",
                borderBottom: i < typeScale.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <div style={{ width: "140px", flexShrink: 0 }}>
                <p
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--text-table-header)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--muted-foreground)",
                    margin: "0 0 2px",
                  }}
                >
                  {entry.name}
                </p>
                <p
                  style={{
                    fontFamily: "monospace",
                    fontSize: "10px",
                    color: "var(--primary)",
                    margin: 0,
                    opacity: 0.8,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  var({entry.var})
                </p>
              </div>
              <p
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: `var(${entry.var})`,
                  fontWeight: `var(${entry.weight})`,
                  color: "var(--foreground)",
                  margin: 0,
                  lineHeight: entry.lineHeight ? `var(${entry.lineHeight})` : 1.3,
                  flex: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {entry.sample}
              </p>
            </div>
          ))}
        </div>
      </ComponentCard>

      {/* Font weights */}
      <ComponentCard title="Font Weights" description="Four weights from the TT Turns family.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
          {weights.map((w) => (
            <div key={w.name}>
              <p
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "28px",
                  fontWeight: `var(${w.var})`,
                  color: "var(--foreground)",
                  margin: "0 0 8px",
                }}
              >
                Aa
              </p>
              <p
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-label)",
                  fontWeight: "var(--font-weight-medium)",
                  color: "var(--foreground)",
                  margin: "0 0 2px",
                }}
              >
                {w.name}
              </p>
              <p
                style={{
                  fontFamily: "monospace",
                  fontSize: "11px",
                  color: "var(--muted-foreground)",
                  margin: 0,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {w.value}
              </p>
            </div>
          ))}
        </div>
      </ComponentCard>

      {/* Detailed Typography Specifications */}
      <ComponentCard title="Typography Specifications" description="Detailed font specifications for Button/Link and Caption styles with complete line-height information.">
        <div style={{ 
          backgroundColor: "var(--ds-interactive-bg)", 
          borderRadius: "8px",
          border: "1px solid var(--ds-line)",
          overflow: "hidden"
        }}>
          <table style={{ 
            width: "100%", 
            borderCollapse: "collapse",
            fontFamily: "var(--font-family)"
          }}>
            <thead>
              <tr style={{ 
                backgroundColor: "var(--ds-interactive-bg)",
              }}>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  Font
                </th>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  font-size
                </th>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  font-weight
                </th>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  line-height ratio
                </th>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  line-height
                </th>
              </tr>
            </thead>
            <tbody>
              {detailedSpecs.map((spec, index) => (
                <tr key={spec.font}>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < detailedSpecs.length - 1 ? "1px solid var(--ds-line)" : "none"
                  }}>
                    {spec.font}
                  </td>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < detailedSpecs.length - 1 ? "1px solid var(--ds-line)" : "none",
                    fontVariantNumeric: "tabular-nums"
                  }}>
                    {spec.fontSize}
                  </td>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < detailedSpecs.length - 1 ? "1px solid var(--ds-line)" : "none",
                    fontVariantNumeric: "tabular-nums"
                  }}>
                    {spec.fontWeight}
                  </td>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < detailedSpecs.length - 1 ? "1px solid var(--ds-line)" : "none",
                    fontVariantNumeric: "tabular-nums"
                  }}>
                    {spec.lineHeightRatio}
                  </td>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < detailedSpecs.length - 1 ? "1px solid var(--ds-line)" : "none",
                    fontVariantNumeric: "tabular-nums"
                  }}>
                    {spec.lineHeight}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ComponentCard>

      {/* Detailed Typography Specifications for Headlines */}
      <ComponentCard title="Typography Specifications for Headlines" description="Detailed font specifications for Headline styles with complete line-height information.">
        <div style={{ 
          backgroundColor: "var(--ds-interactive-bg)", 
          borderRadius: "8px",
          border: "1px solid var(--ds-line)",
          overflow: "hidden"
        }}>
          <table style={{ 
            width: "100%", 
            borderCollapse: "collapse",
            fontFamily: "var(--font-family)"
          }}>
            <thead>
              <tr style={{ 
                backgroundColor: "var(--ds-interactive-bg)",
              }}>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  Font
                </th>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  font-size
                </th>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  font-weight
                </th>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  line-height ratio
                </th>
                <th style={{ 
                  padding: "12px",
                  textAlign: "left",
                  fontSize: "var(--text-table-header)",
                  fontWeight: "var(--font-weight-normal)",
                  color: "var(--ds-t_secondary)",
                  borderBottom: "1px solid var(--ds-line)"
                }}>
                  line-height
                </th>
              </tr>
            </thead>
            <tbody>
              {headlineSpecs.map((spec, index) => (
                <tr key={spec.font}>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < headlineSpecs.length - 1 ? "1px solid var(--ds-line)" : "none"
                  }}>
                    {spec.font}
                  </td>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < headlineSpecs.length - 1 ? "1px solid var(--ds-line)" : "none",
                    fontVariantNumeric: "tabular-nums"
                  }}>
                    {spec.fontSize}
                  </td>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < headlineSpecs.length - 1 ? "1px solid var(--ds-line)" : "none",
                    fontVariantNumeric: "tabular-nums"
                  }}>
                    {spec.fontWeight}
                  </td>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < headlineSpecs.length - 1 ? "1px solid var(--ds-line)" : "none",
                    fontVariantNumeric: "tabular-nums"
                  }}>
                    {spec.lineHeightRatio}
                  </td>
                  <td style={{ 
                    padding: "12px",
                    fontSize: "var(--text-body2)",
                    fontWeight: "var(--font-weight-normal)",
                    color: "var(--ds-t_primay)",
                    borderBottom: index < headlineSpecs.length - 1 ? "1px solid var(--ds-line)" : "none",
                    fontVariantNumeric: "tabular-nums"
                  }}>
                    {spec.lineHeight}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ComponentCard>

      {/* Prose example */}
      <ComponentCard title="Prose Example" description="A realistic content block using the full type hierarchy.">
        <div style={{ maxWidth: "560px" }}>
          <h1
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-h2)",
              fontWeight: "var(--font-weight-demibold)",
              color: "var(--foreground)",
              margin: "0 0 8px",
            }}
          >
            Building a design system
          </h1>
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-normal)",
              color: "var(--muted-foreground)",
              margin: "0 0 20px",
            }}
          >
            Published March 11, 2026 · 8 min read
          </p>
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-normal)",
              color: "var(--foreground)",
              lineHeight: 1.7,
              margin: "0 0 16px",
            }}
          >
            A design system is a collection of reusable components, guided by clear standards, that can be assembled to build any number of applications. It bridges the gap between design and engineering, enabling teams to ship faster with higher consistency.
          </p>
          <h2
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-h3)",
              fontWeight: "var(--font-weight-demibold)",
              color: "var(--foreground)",
              margin: "0 0 10px",
            }}
          >
            Start with tokens
          </h2>
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-normal)",
              color: "var(--foreground)",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            Design tokens are the foundation. They encode your colour palette, spacing scale, typography and border radii as named variables, so that a single change propagates through every surface.
          </p>
        </div>
      </ComponentCard>
    </div>
  );
}