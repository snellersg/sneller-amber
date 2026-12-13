import { tv } from "tailwind-variants";

export const button = tv({
  base: [
    "press inline-flex items-center justify-center gap-2 rounded-md font-bold whitespace-nowrap",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
        "disabled:pointer-events-none disabled:opacity-50",
    "data-disabled:pointer-events-none data-disabled:opacity-50",
    "aria-invalid:border-error",
  ],
  variants: {
    variant: {
      default: "bg-foreground text-background hover:bg-foreground/90",
      primary: "bg-primary text-primary-foreground hover:bg-primary/90 text-base",
      secondary: "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground",
      outline: "border-input bg-background hover:bg-accent hover:text-accent-foreground border",
      ghost: "hover:bg-accent hover:text-accent-foreground",
      info: "bg-info text-info-foreground hover:bg-info/90 text-base",
      success: "bg-success text-success-foreground hover:bg-success/90",
      warning: "bg-warning text-warning-foreground hover:bg-warning/90",
      error: "bg-error text-error-foreground hover:bg-error/90",
    },
    size: {
      // Brand sizing: 32 / 36 / 40px tall, 16px icons, 14px labels (16px on Sneller Blue fills).
      sm: "h-8 gap-1.5 px-3 text-sm [&_svg:not([class*='size-'])]:size-4",
      md: "h-9 px-4 text-sm [&_svg:not([class*='size-'])]:size-4",
      lg: "h-10 px-6 text-sm [&_svg:not([class*='size-'])]:size-4",
      "icon-sm": "size-8 [&_svg:not([class*='size-'])]:size-4",
      icon: "size-9 [&_svg:not([class*='size-'])]:size-4",
      "icon-lg": "size-10 [&_svg:not([class*='size-'])]:size-4",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});
