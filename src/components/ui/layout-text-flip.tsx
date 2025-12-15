"use client";
import React, { useState, useEffect, useRef } from "react";
import "./Layout-text-flip.css";

export const LayoutTextFlip = ({
  text = "Monetize",
  words = ["Apps", "Websites", "Bussines"],
  lineThickness = 3,
  lineVerticalOffset = 0,
  leftLineOffset = 40,
  rightLineOffset = 40,
}: {
  text?: string;
  words?: string[];
  lineThickness?: number;
  lineVerticalOffset?: number;
  leftLineOffset?: number;
  rightLineOffset?: number;
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const rightTextRef = useRef<HTMLDivElement>(null);

  // 🔄 Word rotation with fade transition
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setFade(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
  <>
    {/* === Independent Header Lines (do not affect layout) === */}
    <div className="hero-header-text">Welcome to AlQalam</div>
    <div className="hero-subheader-text">Your Trusted Source for Safe Advertising</div>

    {/* === Main Text + Lines Component === */}
    <div className="hero-text-container">
      {/* Left Line */}
      <div
        className="hero-line hero-line-left"
        style={{
          height: `${lineThickness}px`,
          transform: `translateY(${lineVerticalOffset}px)`,
          marginRight: `${leftLineOffset}px`,
        }}
      />

      {/* Text Wrapper (Static + Animated) */}
      <div
        className="hero-text-wrapper"
        style={{ gap: `${Math.max(leftLineOffset, rightLineOffset)}px` }}
      >
        <div className="layout-text-flip-title">{text}</div>

        <div
          ref={rightTextRef}
          className={`layout-text-flip-word ${fade ? "fade-in" : "fade-out"}`}
        >
          {words[currentWordIndex]}
        </div>
      </div>

      {/* Right Line */}
      <div
        className="hero-line hero-line-right"
        style={{
          height: `${lineThickness}px`,
          transform: `translateY(${lineVerticalOffset}px)`,
          marginLeft: `${rightLineOffset}px`,
        }}
      />
    </div>
  </>
);

};
