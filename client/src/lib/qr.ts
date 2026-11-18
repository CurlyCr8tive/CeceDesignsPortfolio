import QRCode from "qrcode";

/** Quiet zone (blank border) in modules; 4 is the QR spec minimum for reliable scanning. */
const MARGIN = 4;

/**
 * Builds a QR code as a single SVG path, so the same output can be drawn by
 * React DOM (<svg>) and by @react-pdf/renderer (<Svg>).
 */
export function qrPath(text: string) {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = modules.size;
  let d = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (modules.get(x, y)) d += `M${x + MARGIN} ${y + MARGIN}h1v1h-1z`;
    }
  }
  return { size: n + MARGIN * 2, d };
}
