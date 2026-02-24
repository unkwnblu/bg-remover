"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Download, X, RotateCcw, MoveHorizontal } from "lucide-react";

interface ComparisonSliderProps {
  original: string;
  processed: string;
  onDownload: () => void;
  onReset: () => void;
}

export function ComparisonSlider({
  original,
  processed,
  onDownload,
  onReset,
}: ComparisonSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback(() => setIsResizing(true), []);
  const handleMouseUp = useCallback(() => setIsResizing(false), []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      setSliderPosition(percentage);
    },
    [isResizing],
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isResizing || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(
        0,
        Math.min(e.touches[0].clientX - rect.left, rect.width),
      );
      const percentage = (x / rect.width) * 100;
      setSliderPosition(percentage);
    },
    [isResizing],
  );

  useEffect(() => {
    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleMouseUp);
    };
  }, [isResizing, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Controls */}
      <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Start Over
        </button>

        <button
          onClick={onDownload}
          className="flex items-center gap-2 px-6 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20"
        >
          <Download className="w-4 h-4" />
          Download PNG
        </button>
      </div>

      {/* Slider Container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] md:aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-neutral-900 select-none"
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        {/* Background (Processed - Transparent) */}
        <div className="absolute inset-0">
          {/* Checker pattern for transparency */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(45deg, #4b5563 25%, transparent 25%), linear-gradient(-45deg, #4b5563 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #4b5563 75%), linear-gradient(-45deg, transparent 75%, #4b5563 75%)",
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
            }}
          />
          <img
            src={processed}
            alt="Processed"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          />
        </div>

        {/* Foreground (Original) - Clipped */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={original}
            alt="Original"
            className="absolute inset-0 w-full h-full object-contain"
          />
          {/* Label appearing only on the original side */}
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-medium text-white/90">
            Original
          </div>
        </div>

        {/* Label for processed side (visible when clipped reveals it) */}
        <div className="absolute top-4 right-4 bg-blue-600/80 backdrop-blur px-2 py-1 rounded text-xs font-medium text-white/90 pointer-events-none">
          Removed Background
        </div>

        {/* Slider Handle Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white cursor-ew-resize z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Handle Circle */}
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.3)] hover:scale-110 transition-transform">
            <MoveHorizontal className="w-4 h-4 text-blue-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
