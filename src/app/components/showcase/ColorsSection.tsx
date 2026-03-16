import { useState } from "react";
import { motion } from "motion/react";
import { Palette, Copy, Check } from "lucide-react";

interface ColorToken {
  name: string;
  variable: string;
  description?: string;
  isGradient?: boolean;
}

const colorCategories = [
  {
    title: "Primary 主色系",
    colors: [
      {
        name: "Primary",
        variable: "--ds-primary",
        description: "主要品牌色",
      },
      {
        name: "Primary Hover",
        variable: "--ds-primaryHover",
        description: "主色悬停态",
      },
      {
        name: "Primary Accent",
        variable: "--ds-primaryAccent-01",
        description: "主色强调",
      },
      {
        name: "Highlight",
        variable: "--ds-highlight",
        description: "高亮色",
      },
      {
        name: "Brand",
        variable: "--ds-brand",
        description: "品牌色",
      },
      {
        name: "Secondary",
        variable: "--ds-secondary",
        description: "次要色",
      },
    ],
  },
  {
    title: "Buy/Sell 交易色系",
    colors: [
      {
        name: "Buy",
        variable: "--ds-buy",
        description: "买入背景色",
      },
      {
        name: "Buy Hover",
        variable: "--ds-buyHover",
        description: "买入悬停态",
      },
      {
        name: "Sell",
        variable: "--ds-sell",
        description: "卖出背景色",
      },
      {
        name: "Sell Hover",
        variable: "--ds-sellHover",
        description: "卖出悬停态",
      },
    ],
  },
  {
    title: "Text/Icons 文字与图标",
    colors: [
      {
        name: "Primary Text",
        variable: "--ds-t_primay",
        description: "主要文字",
      },
      {
        name: "Secondary Text",
        variable: "--ds-t_secondary",
        description: "次要文字",
      },
      {
        name: "Third Text",
        variable: "--ds-t_third",
        description: "三级文字",
      },
      {
        name: "Disabled Text",
        variable: "--ds-t_disabled",
        description: "禁用文字",
      },
      {
        name: "Placeholder",
        variable: "--ds-t_placeholder",
        description: "占位符",
      },
      {
        name: "White",
        variable: "--ds-t_white",
        description: "白色",
      },
      {
        name: "Black",
        variable: "--ds-t_black",
        description: "黑色",
      },
      {
        name: "Inverse",
        variable: "--ds-t_inverse",
        description: "反色",
      },
      {
        name: "Buy Text",
        variable: "--ds-t_buy",
        description: "买入文字",
      },
      {
        name: "Sell Text",
        variable: "--ds-t_sell",
        description: "卖出文字",
      },
      {
        name: "Error",
        variable: "--ds-t_error",
        description: "错误",
      },
      {
        name: "Success",
        variable: "--ds-t_success",
        description: "成功",
      },
      {
        name: "Warning",
        variable: "--ds-t_warning",
        description: "警告",
      },
      {
        name: "Link",
        variable: "--ds-t_link",
        description: "链接",
      },
      {
        name: "Link Hover",
        variable: "--ds-t_linkHover",
        description: "链接悬停",
      },
    ],
  },
  {
    title: "Line 线条",
    colors: [
      {
        name: "Line",
        variable: "--ds-line",
        description: "默认线条",
      },
      {
        name: "Line Subtle",
        variable: "--ds-lineSubtle",
        description: "弱线条",
      },
      {
        name: "Line Strong",
        variable: "--ds-lineStrong",
        description: "强线条",
      },
    ],
  },
  {
    title: "Background 背景",
    colors: [
      {
        name: "BG1",
        variable: "--ds-bg1",
        description: "主背景",
      },
      {
        name: "Interactive BG",
        variable: "--ds-interactive-bg",
        description: "交互背景",
      },
      {
        name: "Interactive BG Hover",
        variable: "--ds-interactive-bg-hover",
        description: "交互背景悬停",
      },
      {
        name: "Interactive 01",
        variable: "--ds-interactive-01",
        description: "交互层级 01",
      },
      {
        name: "Interactive 01 Hover",
        variable: "--ds-interactive-01-hover",
        description: "交互层级 01 悬停",
      },
      {
        name: "Interactive 02",
        variable: "--ds-interactive-02",
        description: "交互层级 02",
      },
      {
        name: "Interactive 02 Hover",
        variable: "--ds-interactive-02-hover",
        description: "交互层级 02 悬停",
      },
      {
        name: "Interactive 03",
        variable: "--ds-interactive-03",
        description: "交互层级 03",
      },
      {
        name: "Interactive 03 Hover",
        variable: "--ds-interactive-03-hover",
        description: "交互层级 03 悬停",
      },
      {
        name: "Interactive Disabled",
        variable: "--ds-interactive-disabled",
        description: "禁用状态",
      },
    ],
  },
  {
    title: "Gradients 渐变",
    colors: [
      {
        name: "Button",
        variable: "--ds-button",
        description: "按钮渐变",
        isGradient: true,
      },
      {
        name: "Button Hover",
        variable: "--ds-button-hover",
        description: "按钮悬停渐变",
        isGradient: true,
      },
      {
        name: "Button Line",
        variable: "--ds-button-line",
        description: "按钮边框渐变",
        isGradient: true,
      },
      {
        name: "Filter Selected Border",
        variable: "--ds-filter-selected-broderline",
        description: "筛选边框渐变",
        isGradient: true,
      },
      {
        name: "Dialog Line",
        variable: "--ds-dialog-line",
        description: "对话框边框渐变",
        isGradient: true,
      },
      {
        name: "Dialog",
        variable: "--ds-dialog",
        description: "对话框背景渐变",
        isGradient: true,
      },
    ],
  },
];

function ColorCard({ color }: { color: ColorToken }) {
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);

  const copyToClipboard = async () => {
    const text = `var(${color.variable})`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }
    } catch (e) {
      fallbackCopy(text);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const fallbackCopy = (text: string) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand("copy");
    } catch (e) {
      // silently fail
    }
    document.body.removeChild(textarea);
  };

  // Get computed color value
  const colorValue = getComputedStyle(document.documentElement)
    .getPropertyValue(color.variable)
    .trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
        padding: "12px",
        cursor: "pointer",
        position: "relative",
        transition: "border-color 0.15s ease",
        borderColor: hovered
          ? "var(--primary)"
          : "var(--border)",
      }}
      onClick={copyToClipboard}
    >
      {/* Color swatch */}
      <div
        style={{
          width: "100%",
          height: "64px",
          borderRadius: "10px",
          background: `var(${color.variable})`,
          marginBottom: "12px",
          border: "1px solid var(--border)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Copy indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: copied ? 1 : 0,
            scale: copied ? 1 : 0.8,
          }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "rgba(0, 0, 0, 0.8)",
            borderRadius: "8px",
            padding: "6px 10px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "white",
            fontSize: "12px",
            fontFamily: "var(--font-family)",
            fontWeight: "var(--font-weight-medium)",
            backdropFilter: "blur(8px)",
          }}
        >
          <Check size={14} />
          Copied!
        </motion.div>
      </div>

      {/* Color info */}
      <div style={{ marginBottom: "8px" }}>
        <p
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-label)",
            fontWeight: "var(--font-weight-medium)",
            color: "var(--foreground)",
            margin: "0 0 2px",
          }}
        >
          {color.name}
        </p>
        {color.description && (
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "11px",
              color: "var(--muted-foreground)",
              margin: "0 0 6px",
            }}
          >
            {color.description}
          </p>
        )}
      </div>

      {/* Variable name and copy button */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
        }}
      >
        <code
          style={{
            fontFamily: "monospace",
            fontSize: "11px",
            color: "var(--primary)",
            background:
              "color-mix(in srgb, var(--primary) 8%, transparent)",
            padding: "3px 6px",
            borderRadius: "4px",
            flex: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          var({color.variable})
        </code>
        <motion.div
          animate={{
            opacity: copied ? 1 : hovered ? 0.6 : 0.3,
            scale: copied ? 1.1 : 1,
          }}
          transition={{ duration: 0.15 }}
          style={{
            color: copied
              ? "var(--primary)"
              : "var(--muted-foreground)",
            display: "flex",
            alignItems: "center",
          }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </motion.div>
      </div>

      {/* Hex value or gradient info */}
      {color.isGradient ? (
        <p
          style={{
            fontFamily: "monospace",
            fontSize: "10px",
            color: "var(--muted-foreground)",
            margin: "6px 0 0",
            textAlign: "right",
          }}
        >
          gradient
        </p>
      ) : (
        <p
          style={{
            fontFamily: "monospace",
            fontSize: "10px",
            color: "var(--muted-foreground)",
            margin: "6px 0 0",
            textAlign: "right",
          }}
        >
          {colorValue || "N/A"}
        </p>
      )}
    </motion.div>
  );
}

export function ColorsSection() {
  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: "36px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background:
              "color-mix(in srgb, var(--primary) 12%, transparent)",
            border:
              "1px solid color-mix(in srgb, var(--primary) 30%, transparent)",
            borderRadius: "999px",
            padding: "4px 12px",
            marginBottom: "16px",
          }}
        >
          <Copy size={12} style={{ color: "var(--primary)" }} />
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "12px",
              fontWeight: "var(--font-weight-medium)",
              color: "var(--primary)",
            }}
          >
            Color Palette
          </span>
        </div>

        <h2
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-h2)",
            fontWeight: "var(--font-weight-demibold)",
            color: "var(--foreground)",
            margin: "0 0 12px",
          }}
        >
          Dark/Light Colors
        </h2>
        <p
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--text-base)",
            color: "var(--muted-foreground)",
            margin: 0,
            maxWidth: "640px",
            lineHeight: 1.6,
          }}
        >
          Complete dual-mode color system from Figma design
          specs. All colors automatically switch between Dark
          and Light modes based on the{" "}
          <code
            style={{
              fontFamily: "monospace",
              fontSize: "13px",
              color: "var(--primary)",
            }}
          >
            html.light
          </code>{" "}
          class. Click any color to copy the CSS variable.
        </p>
      </div>

      {/* Color Categories */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        {colorCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: categoryIndex * 0.1,
              duration: 0.4,
              ease: "easeOut",
            }}
          >
            {/* Category title */}
            <div
              style={{
                marginBottom: "16px",
                paddingBottom: "10px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--text-h3)",
                  fontWeight: "var(--font-weight-demibold)",
                  color: "var(--foreground)",
                  margin: 0,
                }}
              >
                {category.title}
              </h3>
            </div>

            {/* Color grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(220px, 1fr))",
                gap: "12px",
              }}
            >
              {category.colors.map((color) => (
                <ColorCard key={color.variable} color={color} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info box */}
      <div
        style={{
          marginTop: "40px",
          background:
            "color-mix(in srgb, var(--primary) 6%, transparent)",
          border:
            "1px solid color-mix(in srgb, var(--primary) 20%, transparent)",
          borderRadius: "var(--radius-card)",
          padding: "20px 24px",
          display: "flex",
          gap: "16px",
          alignItems: "flex-start",
        }}
      >
        <Copy size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "2px" }} />
        <div>
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-medium)",
              color: "var(--foreground)",
              margin: "0 0 4px",
            }}
          >
            Design Token Architecture
          </p>
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-label)",
              color: "var(--muted-foreground)",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            All colors are defined in{" "}
            <code
              style={{
                fontFamily: "monospace",
                fontSize: "12px",
                color: "var(--primary)",
              }}
            >
              /src/styles/theme.css
            </code>
            . Dark mode colors are in{" "}
            <code
              style={{
                fontFamily: "monospace",
                fontSize: "12px",
                color: "var(--primary)",
              }}
            >
              :root
            </code>
            , Light mode overrides are in{" "}
            <code
              style={{
                fontFamily: "monospace",
                fontSize: "12px",
                color: "var(--primary)",
              }}
            >
              html.light
            </code>
            . Toggle the theme to see all colors update in
            real-time.
          </p>
        </div>
      </div>
    </div>
  );
}