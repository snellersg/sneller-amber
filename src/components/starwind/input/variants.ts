import { tv } from "tailwind-variants";

export const input = tv({
  base: [
    "border-input bg-background text-foreground w-full rounded-md border",
        "file:text-foreground file:my-auto file:mr-4 file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "data-error-visible:border-error",
    "peer placeholder:text-muted-foreground",
  ],
  variants: {
    size: {
      // Brand: inputs are 36px tall; 16px text on phones (stops iOS zoom), 14px from md up.
      sm: "h-8 px-3 text-base md:text-sm",
      md: "h-9 px-3 text-base md:text-sm",
      lg: "h-10 px-3 text-base md:text-sm",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
