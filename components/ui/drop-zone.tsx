"use client";

import { useCallback, useState } from "react";
import { Upload, FileImage } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface DropZoneProps {
  onFileSelect: (file: File) => void;
  className?: string;
  isProcessing?: boolean;
}

export function DropZone({
  onFileSelect,
  className,
  isProcessing,
}: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!isProcessing) setIsDragging(true);
    },
    [isProcessing],
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (isProcessing) return;

      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0 && files[0].type.startsWith("image/")) {
        onFileSelect(files[0]);
      }
    },
    [onFileSelect, isProcessing],
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        onFileSelect(e.target.files[0]);
      }
    },
    [onFileSelect],
  );

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative group cursor-pointer transition-all duration-300",
        isProcessing && "pointer-events-none opacity-50",
        className,
      )}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
        disabled={isProcessing}
      />

      <motion.div
        animate={{
          scale: isDragging ? 1.02 : 1,
          borderColor: isDragging
            ? "rgb(59, 130, 246)"
            : "rgba(255, 255, 255, 0.1)",
          backgroundColor: isDragging
            ? "rgba(59, 130, 246, 0.05)"
            : "rgba(255, 255, 255, 0.02)",
        }}
        className={cn(
          "flex flex-col items-center justify-center w-full h-64 rounded-xl border-2 border-dashed backdrop-blur-sm",
          "hover:border-white/20 hover:bg-white/5 transition-colors",
        )}
      >
        <div className="p-4 rounded-full bg-white/5 mb-4 group-hover:bg-white/10 transition-colors">
          {isDragging ? (
            <FileImage className="w-8 h-8 text-blue-400" />
          ) : (
            <Upload className="w-8 h-8 text-white/70" />
          )}
        </div>

        <div className="text-center space-y-2">
          <p className="text-lg font-medium text-white/90">
            {isDragging ? "Drop image here" : "Click or drag image"}
          </p>
          <p className="text-sm text-white/50">Supports PNG, JPG, WEBP</p>
        </div>
      </motion.div>
    </div>
  );
}
