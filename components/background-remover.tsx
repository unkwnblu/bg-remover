"use client";

import { useState, useRef, useEffect } from "react";
// Dynamically import to avoid SSR issues with WASM if needed, though imgly usually handles it.
import { removeBackground } from "@imgly/background-removal";
import { DropZone } from "@/components/ui/drop-zone";
import { ProcessingStatus } from "@/components/ui/processing-status";
import { ComparisonSlider } from "@/components/ui/comparison-slider";

type AppState = "idle" | "processing" | "success" | "error";

export default function BackgroundRemover() {
  const [state, setState] = useState<AppState>("idle");
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (originalImage) URL.revokeObjectURL(originalImage);
      if (processedImage) URL.revokeObjectURL(processedImage);
    };
  }, [originalImage, processedImage]);

  const handleFileSelect = async (file: File) => {
    if (originalImage) URL.revokeObjectURL(originalImage);
    const objectUrl = URL.createObjectURL(file);
    setOriginalImage(objectUrl);
    setProcessedImage(null);
    setState("processing");
    setErrorMsg("");

    try {
      // Configuration for @imgly/background-removal
      // In some Next.js setups, you might need to serve the WASM/ONNX files from public/
      // but the library often fetches from CDN by default if not found locally.
      // We'll rely on the default CDN behavior for simplicity in this "local" app
      // (it downloads to browser cache once).
      const blob = await removeBackground(file, {
        progress: (key: string, current: number, total: number) => {
          // Optional: Update progress state if we want detailed progress bar
          console.log(`Downloading ${key}: ${current} of ${total}`);
        },
      });

      const processedUrl = URL.createObjectURL(blob);
      setProcessedImage(processedUrl);
      setState("success");
    } catch (err) {
      console.error("Background removal failed:", err);
      setErrorMsg("Failed to process image. Please try again.");
      setState("error");
    }
  };

  const handleDownload = () => {
    if (processedImage) {
      const a = document.createElement("a");
      a.href = processedImage;
      a.download = "background-removed.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleReset = () => {
    setState("idle");
    setOriginalImage(null);
    setProcessedImage(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {state === "error" && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-200 text-center">
          {errorMsg}
          <button
            onClick={() => setState("idle")}
            className="ml-4 underline hover:text-red-100"
          >
            Try Again
          </button>
        </div>
      )}

      {state === "idle" && <DropZone onFileSelect={handleFileSelect} />}

      {state === "processing" && (
        <div className="relative w-full max-w-4xl mx-auto space-y-8">
          {/* Show the original image being processed with a skeleton overlay */}
          <div className="relative aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10">
            {originalImage && (
              <img
                src={originalImage}
                alt="Processing"
                className="w-full h-full object-contain blur-sm opacity-50"
              />
            )}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <ProcessingStatus status="processing" />
            </div>
          </div>
        </div>
      )}

      {state === "success" && originalImage && processedImage && (
        <ComparisonSlider
          original={originalImage}
          processed={processedImage}
          onDownload={handleDownload}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
