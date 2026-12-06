import { forwardRef, type ButtonHTMLAttributes } from "react";

export type ButtonVariant = "emphasis" | "subtle" | "neutral";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Defaults to "emphasis". */
  variant?: ButtonVariant;
}

// forwardRef lets the app grab the real <button> (to focus it, measure it, etc.).
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = "emphasis", type = "button", className, ...rest },
    ref,
  ) {
    const classes = ["noon-button", `noon-button--${variant}`, className]
      .filter(Boolean)
      .join(" ");
    // type="button" by default so a Button inside a <form> doesn't submit it by accident.
    return <button ref={ref} type={type} className={classes} {...rest} />;
  },
);
