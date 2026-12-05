import { forwardRef, type ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Defaults to "primary". */
  variant?: ButtonVariant;
}

// forwardRef lets the app grab the real <button> (to focus it, measure it, etc.).
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = "primary", type = "button", className, ...rest },
    ref,
  ) {
    const classes = ["noon-button", `noon-button--${variant}`, className]
      .filter(Boolean)
      .join(" ");
    // type="button" by default so a Button inside a <form> doesn't submit it by accident.
    return <button ref={ref} type={type} className={classes} {...rest} />;
  },
);
