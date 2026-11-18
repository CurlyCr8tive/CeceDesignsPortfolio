import { useMemo } from "react";
import { qrPath } from "@/lib/qr";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  /** Accessible description, e.g. "QR code linking to my portfolio". */
  label: string;
  className?: string;
};

/** Crisp, scalable QR code. Always dark-on-white for reliable scanning (also in dark mode). */
export default function QrCode({ value, label, className }: Props) {
  const { size, d } = useMemo(() => qrPath(value), [value]);
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className={cn("block bg-white rounded-md", className)}
    >
      <rect width={size} height={size} fill="#ffffff" />
      <path d={d} fill="#111111" />
    </svg>
  );
}
