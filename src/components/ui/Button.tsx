"use client";

import Link from "next/link";
import { useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "pixel" | "ghost";

interface Common {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}
type AsLink = Common & { href: string; transitionTypes?: string[] } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >;
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

/**
 * K-10 / AN-09 Buttons. Pressing drops the button into its hard shadow; releasing throws a
 * burst of 8 pixel sparks. 44 px minimum target, visible focus ring (global :focus-visible).
 * Renders a Next <Link> when given href, otherwise a <button>.
 */
export function Button(props: AsLink | AsButton) {
  const { children, variant = "primary", className } = props;
  const [burst, setBurst] = useState(0);
  const cls = [styles.btn, styles[variant], className].filter(Boolean).join(" ");
  const sparks = (
    <span key={burst} className={burst ? styles.sparks : styles.sparksIdle} aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <i key={i} style={{ "--a": `${i * 45}deg` } as CSSProperties} />
      ))}
    </span>
  );
  const onPointerUp = () => setBurst((b) => b + 1);

  if (props.href !== undefined) {
    const { href, variant: _v, className: _c, children: _ch, ...rest } = props as AsLink;
    return (
      <Link href={href} className={cls} onPointerUp={onPointerUp} {...rest}>
        <span className={styles.label}>{children}</span>
        {sparks}
      </Link>
    );
  }
  const { variant: _v, className: _c, children: _ch, href: _h, type = "button", ...rest } = props as AsButton;
  return (
    <button type={type} className={cls} onPointerUp={onPointerUp} {...rest}>
      <span className={styles.label}>{children}</span>
      {sparks}
    </button>
  );
}
