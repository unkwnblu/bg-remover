"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface ProcessingStatusProps {
  status: "loading" | "processing" | "success" | "error";
  message?: string;
}

export function ProcessingStatus({ status, message }: ProcessingStatusProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
      {status === "loading" || status === "processing" ? (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="w-8 h-8 text-blue-400" />
        </motion.div>
      ) : null}

      <p className="text-white/80 font-medium">
        {message ||
          (status === "processing"
            ? "Removing background..."
            : "Loading model...")}
      </p>
    </div>
  );
}
