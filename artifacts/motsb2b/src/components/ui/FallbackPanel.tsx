import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

interface FallbackPanelProps {
  className?: string;
  src?: string;
  alt?: string;
}

export function FallbackPanel({ className = "", src, alt }: FallbackPanelProps) {
  const [error, setError] = useState(false);

  // If a real src is provided and no error yet, try to load it
  if (src && !error && !src.includes("placeholder")) {
    return (
      <img
        src={src}
        alt={alt || "Image"}
        className={`object-cover ${className}`}
        onError={() => setError(true)}
      />
    );
  }

  // Fallback panel matching the light theme
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-slate-50 ${className}`}
    >
      <div className="absolute inset-0 opacity-50 bg-gradient-to-br from-cyan-50 to-blue-50" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.03)_1px,transparent_0)] bg-[length:16px_16px]" />
      <ImageIcon className="relative z-10 w-10 h-10 text-slate-300" />
    </div>
  );
}
