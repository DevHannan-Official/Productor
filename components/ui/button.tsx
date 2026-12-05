import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Slot } from "radix-ui";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-4xl border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-150 outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-linear-to-b from-primary/90 to-primary text-primary-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] hover:from-primary hover:to-primary/90 active:from-primary active:to-primary aria-expanded:from-primary aria-expanded:to-primary/90",
        outline:
          "border-border bg-linear-to-b from-background to-muted/40 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:from-muted/30 hover:to-muted/70 aria-expanded:from-muted/40 aria-expanded:to-muted/80",
        secondary:
          "border-border/50 bg-linear-to-b from-secondary to-secondary/75 text-secondary-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] hover:from-secondary/90 hover:to-secondary/65 aria-expanded:from-secondary/90 aria-expanded:to-secondary/65",
        ghost:
          "text-foreground/80 hover:bg-linear-to-b hover:from-muted/50 hover:to-muted/80 hover:text-foreground aria-expanded:bg-linear-to-b aria-expanded:from-muted/50 aria-expanded:to-muted/80 aria-expanded:text-foreground",
        destructive:
          "border-destructive/20 bg-linear-to-b from-destructive/2 to-destructive/8 text-destructive shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:from-destructive/5 hover:to-destructive/10 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:from-destructive/25 dark:to-destructive/35 dark:hover:from-destructive/30 dark:hover:to-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 gap-1.5 px-3.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-6 gap-1 px-2.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        lg: "h-11 gap-2 px-5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-10",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
