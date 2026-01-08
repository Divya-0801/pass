import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      status: {
        pending: "bg-warning/10 text-warning",
        approved: "bg-success/10 text-success",
        rejected: "bg-destructive/10 text-destructive",
        active: "bg-success/10 text-success",
        expired: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      status: "pending",
    },
  }
);

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusLabels = {
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    active: "Active",
    expired: "Expired",
  };

  return (
    <span className={cn(statusBadgeVariants({ status }), className)}>
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "pending" && "bg-warning animate-pulse-soft",
          status === "approved" && "bg-success",
          status === "rejected" && "bg-destructive",
          status === "active" && "bg-success",
          status === "expired" && "bg-muted-foreground"
        )}
      />
      {statusLabels[status || "pending"]}
    </span>
  );
}
