/**
 * N-07 / AN-46 "16-bit mode": an SVG filter that re-draws art with ordered (Bayer) dithering and a
 * 5-level-per-channel palette, plus hard alpha edges. CSS applies it to images only while
 * <html data-bit16="on">. Off by default: SVG filters cost CPU on large images.
 */
const BAYER_8PX =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAOUlEQVR42mNkZ2dnYGBoaGhgYGBYsGABnM3EgAOwHDhwAK4KmY1TB6O5uTlcVUJCAhE6vn//TpoOAHuMGE95KjHSAAAAAElFTkSuQmCC";

export function Bit16Filter() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <defs>
        <filter id="enuk-16bit" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
          <feImage href={BAYER_8PX} x="0" y="0" width="8" height="8" result="cell" />
          <feTile in="cell" result="bayer" />
          {/* add the threshold pattern: colour + (bayer - 0.5) * 0.22 */}
          <feComposite
            in="SourceGraphic"
            in2="bayer"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.22"
            k4="-0.11"
            result="dithered"
          />
          <feComponentTransfer in="dithered">
            <feFuncR type="discrete" tableValues="0 0.25 0.5 0.75 1" />
            <feFuncG type="discrete" tableValues="0 0.25 0.5 0.75 1" />
            <feFuncB type="discrete" tableValues="0 0.25 0.5 0.75 1" />
            <feFuncA type="discrete" tableValues="0 1" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}
