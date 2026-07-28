import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 font-ui text-sm font-medium tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-primary-soft text-primary",
        accent: "bg-accent-soft text-accent",
        muted: "bg-surface-muted text-fg",
        success: "bg-success-soft text-success",
        warn: "bg-warn-soft text-warn",
        outline: "border border-border text-fg",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
