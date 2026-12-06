import type { ElementType, HTMLAttributes, ReactNode } from "react";

export type TypographyVariant = "heading1" | "heading1Bold" | "body" | "label";
export type TypographyColor =
  | "subtle"
  | "default"
  | "emphasis"
  | "inverse"
  | "success";

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  /** Visual style. Defaults to "body". */
  variant?: TypographyVariant;
  /** Text color. Defaults to "default". */
  color?: TypographyColor;
  /** Which HTML tag to render. Lets a "heading" look be an h1, h2, h3… */
  as?: ElementType;
  children: ReactNode;
}

// Sensible default tag for each variant. The look and the tag are separate on purpose:
// the tag is for meaning (accessibility, SEO), the variant is for appearance.
const defaultTag: Record<TypographyVariant, ElementType> = {
  heading1: "h1",
  heading1Bold: "h2",
  body: "p",
  label: "span",
};

export function Typography({
  variant = "body",
  color = "default",
  as,
  className,
  children,
  ...rest
}: TypographyProps) {
  const Tag = as ?? defaultTag[variant];
  const classes = [
    "noon-typography",
    `noon-typography--${variant}`,
    `noon-typography--text-${color}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
