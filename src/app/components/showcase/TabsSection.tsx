import React, { useState } from "react";
import { DSTab } from "../DSTab";

export function TabsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeMarketTab, setActiveMarketTab] = useState(0);
  const [activeBg14Tab, setActiveBg14Tab] = useState(0);
  const [activeBg12Tab, setActiveBg12Tab] = useState(0);

  const bgTabs14 = ["Tab1", "Tab2", "Tab3", "Tab4", "Tab5", "Tab6", "Tab7", "Tab8", "Tab9", "Tab10"];
  const bgTabs12 = ["Tab1", "Tab2", "Tab3", "Tab4", "Tab5", "Tab6", "Tab7", "Tab8", "Tab9", "Tab10"];

  return (
    <div className="flex flex-col gap-12">
      <div>
        <h2 className="mb-2 text-2xl font-semibold">Tabs</h2>
        <p className="text-[var(--muted-foreground)] mb-6 text-sm">
          Text Tab with bg. Supports dynamic corner radiuses when placed inside a container.
        </p>

        {/* Bg Tab Example from Image */}
        <div className="mb-10">
          <div className="bg-[var(--ds-interactive-bg)] p-4 rounded-lg flex flex-col gap-8 border border-[var(--ds-line)]">
            <h3 className="text-lg font-medium text-[var(--foreground)] border-b border-[var(--ds-line)] pb-2 -mx-4 px-4 -mt-2">Bg Tab</h3>
            
            {/* Small 14px */}
            <div className="flex flex-row items-center gap-6">
              <span className="text-[var(--ds-t_third)] text-[var(--text-caption1)] w-20">Small 14px</span>
              <div 
                className="flex flex-row items-center flex-1 overflow-x-auto no-scrollbar"
                style={{ borderBottom: "0.5px solid var(--ds-lineSubtle)" }}
              >
                {bgTabs14.map((label, i) => (
                  <DSTab 
                    key={`bg14-${i}`}
                    label={label}
                    size="14px"
                    state={activeBg14Tab === i ? "selected" : "default"}
                    onClick={() => setActiveBg14Tab(i)}
                    layoutId="bgTabs14Group"
                  />
                ))}
              </div>
            </div>

            {/* Tiny 12px */}
            <div className="flex flex-row items-center gap-6">
              <span className="text-[var(--ds-t_third)] text-[var(--text-caption1)] w-20">Tiny 12px</span>
              <div 
                className="flex flex-row items-center flex-1 overflow-x-auto no-scrollbar"
                style={{ borderBottom: "0.5px solid var(--ds-lineSubtle)" }}
              >
                {bgTabs12.map((label, i) => (
                  <DSTab 
                    key={`bg12-${i}`}
                    label={label}
                    size="12px"
                    state={activeBg12Tab === i ? "selected" : "default"}
                    onClick={() => setActiveBg12Tab(i)}
                    layoutId="bgTabs12Group"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Corner Radius Example */}
        <div className="mb-10">
          <p className="text-[var(--text-caption1)] mb-4" style={{ color: "var(--ds-secondary)", fontFamily: "var(--font-family)" }}>
            倒角可变：例如选中为第一个或最末端与外框重叠时，以外框倒角为准，样例：12px 多用于H5
          </p>
          
          <div 
            className="flex flex-row w-fit p-[2px]"
            style={{ 
              backgroundColor: "var(--ds-interactive-bg)", 
              borderRadius: "14px",
              border: "1px solid var(--ds-line)"
            }}
          >
            <DSTab 
              label="Market" 
              size="14px"
              state={activeMarketTab === 0 ? "selected" : "default"}
              onClick={() => setActiveMarketTab(0)}
              rounded="left"
              className="w-[100px]"
              layoutId="marketTabGroup"
            />
            <DSTab 
              label="Market" 
              size="14px"
              state={activeMarketTab === 1 ? "selected" : "default"}
              onClick={() => setActiveMarketTab(1)}
              rounded="right"
              className="w-[100px]"
              layoutId="marketTabGroup"
            />
          </div>
        </div>

        {/* 14px Size Tabs (Interactive Group) */}
        <div className="mb-8 flex flex-col gap-4">
          <h3 className="text-sm font-medium text-[var(--foreground)] mb-2">Interactive Example (14px)</h3>
          <div className="flex flex-row items-center bg-[var(--ds-bg1)] p-2 rounded-[8px] w-fit">
            <DSTab 
              label="Tab" 
              size="14px" 
              hasDropdown 
              state={activeTab === 0 ? "selected" : "default"} 
              onClick={() => setActiveTab(0)}
              layoutId="interactive14Group"
            />
            <DSTab 
              label="Advanced" 
              size="14px" 
              hasDropdown 
              state={activeTab === 1 ? "selected" : "default"} 
              onClick={() => setActiveTab(1)}
              layoutId="interactive14Group"
            />
            <DSTab 
              label="Advanced" 
              size="14px" 
              hasDropdown 
              hasDot 
              badgeCount={1}
              state={activeTab === 2 ? "selected" : "default"} 
              onClick={() => setActiveTab(2)}
              layoutId="interactive14Group"
            />
            <DSTab 
              label="Advanced" 
              size="14px" 
              hasMove 
              state={activeTab === 3 ? "selected" : "default"} 
              onClick={() => setActiveTab(3)}
              layoutId="interactive14Group"
            />
            <DSTab 
              label="Advanced" 
              size="14px" 
              state="disabled" 
            />
          </div>
        </div>

        {/* 12px Size Tabs (Static variations) */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-medium text-[var(--foreground)] mb-2">Size: 12px (States)</h3>
          <div className="flex flex-row items-center gap-4 bg-[var(--ds-bg1)] p-4 rounded-[8px] w-fit">
            <DSTab label="Tab" size="12px" hasDropdown state="selected" interactive={false} />
            <DSTab label="Advanced" size="12px" hasDropdown state="default" interactive={false} />
            <DSTab label="Advanced" size="12px" hasDropdown hasDot badgeCount={1} state="hover" interactive={false} />
            <DSTab label="Advanced" size="12px" hasMove state="hover" interactive={false} />
            <DSTab label="Advanced" size="12px" state="disabled" interactive={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
