import { ISSUE } from "@/content/site";
import { ISSUE_BOX } from "@/content/cover";
import { BarcodeEgg } from "@/components/eggs/BarcodeEgg";
import styles from "./Cover.module.css";

/** Deterministic barcode bars (decorative; not a real product code). */
const BARS = "1101001110010111010011011100101101110100101101100111010011010111001011".split("").map(Number);

/**
 * N-08 The cover's issue box: issue number, edition, cover price, "display until" date and a barcode.
 * The price is part of the fiction; nothing on the site sells anything.
 */
export function IssueBox() {
  return (
    <div className={styles.issueBox}>
      <div className={styles.issueText}>
        {ISSUE_BOX.lines.map((l) => (
          <span key={l}>{l}</span>
        ))}
        <span className={styles.price}>{ISSUE.coverPrice}</span>
        <span className={styles.until}>{ISSUE_BOX.displayUntil}</span>
      </div>
      <BarcodeEgg className={styles.barcode}>
        <svg viewBox={`0 0 ${BARS.length * 2} 40`} preserveAspectRatio="none">
          {BARS.map((b, i) =>
            b ? (
              <rect key={i} x={i * 2} y={0} width={i % 7 === 0 ? 2 : 1.3} height={i % 11 === 0 ? 40 : 34} fill="#000" />
            ) : null,
          )}
        </svg>
        <span>0 12026 00001 4</span>
      </BarcodeEgg>
    </div>
  );
}
