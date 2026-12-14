import styles from "./language.module.css";

/**
 * Text written in Talri, the Enukar alphabet. The font turns ordinary letters into Talri (th, sh and ch join by
 * ligature), so the markup holds the romanised word. Screen readers skip it: the romanised word is always printed
 * next to it, so nobody hears it spelled out letter by letter.
 */
export function Talri({
  text,
  size = "md",
  className = "",
}: {
  text: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  return (
    <span className={`${styles.talri} ${styles[`t_${size}`]} ${className}`} aria-hidden="true" lang="x-enukar">
      {text.toLowerCase()}
    </span>
  );
}
