import React, { useState, useRef, useEffect } from "react";

export type SliderVariant = "trade" | "color";

interface DSSliderProps {
  value: number;
  onChange: (value: number) => void;
  marks?: number[]; // e.g. [0, 25, 50, 75, 100]
  variant?: SliderVariant;
  forceHover?: boolean;
}

export function DSSlider({ value, onChange, marks = [], variant = "trade", forceHover = false }: DSSliderProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleInteract = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    let percent = (x / rect.width) * 100;
    onChange(percent);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) handleInteract(e.clientX);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleInteract(e.clientX);
  };

  // State definitions: default, hover, pressed
  const isPressed = isDragging;
  const isHoveredState = isHovered && !isPressed;
  
  // Combine hover state with forceHover prop for demo purpose
  const showHoverState = isHoveredState || (forceHover && !isPressed);

  return (
    <div 
      className="relative flex items-center h-[24px] w-full cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={handleMouseDown}
    >
      {/* Base Track */}
      {/* Light Mode: bg-[#E8E8E9] */}
      {/* Dark Mode: bg-[#1D1D1E] */}
      <div 
        className="absolute w-full h-[4px] rounded-[4px] top-1/2 -translate-y-1/2 bg-[#E8E8E9] dark:bg-[#1D1D1E] transition-colors duration-200" 
        ref={trackRef}
        style={{
          backgroundColor: (showHoverState || isPressed) ? 'var(--ds-lineStrong)' : undefined,
        }}
      />
      
      {/* Filled Track */}
      {variant === "trade" ? (
        <div 
          className="absolute left-0 h-[2px] rounded-[4px] pointer-events-none top-1/2 -translate-y-1/2"
          style={{
            width: `${value}%`,
            /* Light mode: 0.2 opacity #121213 */
            /* Dark mode: gradient */
            background: "var(--slider-filled, #12121333)", // Fallback for pure inline if needed, but we'll use classes
          }}
        >
          {/* Light Mode Filled Line */}
          <div className="w-full h-full rounded-[4px] bg-[#121213] opacity-20 block dark:hidden" />
          {/* Dark Mode Filled Line */}
          <div className="w-full h-full rounded-[4px] hidden dark:block" style={{ background: "linear-gradient(290.69deg, rgba(230, 188, 139, 0.3) 27.41%, rgba(230, 188, 139, 0.1) 72.59%)" }} />
        </div>
      ) : (
        <div 
          className="absolute left-0 h-[4px] rounded-[4px] pointer-events-none top-1/2 -translate-y-1/2"
          style={{ width: `${value}%` }}
        >
          {/* Light Mode Filled Line */}
          <div className="w-full h-full rounded-[4px] bg-[#F0F1F3] block dark:hidden" />
          {/* Dark Mode Filled Line */}
          <div className="w-full h-full rounded-[4px] hidden dark:block" style={{ background: "linear-gradient(90deg, transparent 0%, #383839 100%)" }} />
        </div>
      )}

      {/* Marks */}
      {marks.map((mark) => {
        const isActive = value >= mark;
        return (
          <div
            key={mark}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-[4px] pointer-events-none"
            style={{
              left: `${mark}%`,
              width: "4px",
              height: "4px",
              zIndex: 1
            }}
          >
             {/* Light Mode Mark */}
             <div className={`w-full h-full rounded-[4px] block dark:hidden ${isActive ? "bg-[#121213]" : "bg-[#DEDEDF]"}`} />
             {/* Dark Mode Mark */}
             <div className={`w-full h-full rounded-[4px] hidden dark:block ${isActive ? "bg-[#F4D9BB]" : "bg-[#383839]"}`} />
          </div>
        );
      })}

      {/* Knob */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none flex items-center justify-center transition-none"
        style={{
          left: `${value}%`,
          width: "12px",
          height: "12px",
          borderRadius: "20px",
          boxSizing: "border-box",
          zIndex: 2,
        }}
      >
        {variant === "trade" ? (
          <>
            {/* Dark Mode Knob */}
            <div className="relative w-full h-full rounded-[20px] hidden dark:flex items-center justify-center overflow-hidden transition-colors duration-200" style={{
              border: `1px solid ${isPressed || showHoverState ? "#F4D9BB" : "transparent"}`,
            }}>
              {/* Default background layer */}
              <div 
                className="absolute inset-0 transition-opacity duration-200" 
                style={{ 
                  background: "linear-gradient(278.03deg, #FFEDCE 0.01%, #F0CBA4 84.78%)",
                  opacity: (!isPressed && !showHoverState) ? 1 : 0 
                }} 
              />
              {/* Hover background layer */}
              <div 
                className="absolute inset-0 transition-opacity duration-200" 
                style={{ 
                  background: "linear-gradient(278.03deg, #FFFFFF 0.01%, #FFEDCE 84.78%)",
                  opacity: (!isPressed && showHoverState) ? 1 : 0 
                }} 
              />
              {/* Pressed background layer */}
              <div 
                className="absolute inset-0 bg-[#040405] transition-opacity duration-200" 
                style={{ 
                  opacity: isPressed ? 1 : 0 
                }} 
              />
              {/* Inner Dot for Hover */}
              <div 
                className="relative z-10 transition-opacity duration-200"
                style={{ 
                  width: "4px", height: "4px", background: "#040405", borderRadius: "4px",
                  opacity: (showHoverState && !isPressed) ? 1 : 0
                }} 
              />
            </div>

            {/* Light Mode Knob */}
            <div className="w-full h-full rounded-[20px] flex dark:hidden items-center justify-center bg-[#121213] transition-all duration-200">
              <div 
                className="transition-opacity duration-200"
                style={{ 
                  width: "4px", height: "4px", background: "#F4F4F8", borderRadius: "4px",
                  opacity: (showHoverState || isPressed) ? 1 : 0
                }} 
              />
            </div>
          </>
        ) : (
          <div className="w-full h-full rounded-[20px] bg-white border border-[#DEDEDF] dark:border-none shadow-[0_3px_6px_rgba(24,26,32,0.08),0_7px_14px_rgba(71,77,87,0.08),0_0px_1px_rgba(24,26,32,0.1)] dark:shadow-none" />
        )}
      </div>
    </div>
  );
}