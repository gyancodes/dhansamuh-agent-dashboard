
import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statCardVariants = cva(
  "relative overflow-hidden rounded-xl p-6 glass-card animate-fade-in shadow-card hover:shadow-card-hover transition-all duration-300",
  {
    variants: {
      variant: {
        default: "border-primary/10",
        success: "border-green-500/10",
        warning: "border-amber-500/10",
        danger: "border-red-500/10",
        info: "border-blue-500/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface StatCardProps extends VariantProps<typeof statCardVariants> {
  title: string;
  value: string;
  icon: React.ReactNode;
  subtitle?: string;
  trend?: {
    value: number;
    positive: boolean;
  };
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  subtitle,
  trend,
  variant,
  className,
}) => {
  return (
    <div className={cn(statCardVariants({ variant }), className)}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          <h2 className="text-2xl font-semibold mt-1">{value}</h2>
        </div>
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          {icon}
        </div>
      </div>
      <div className="flex items-center justify-between">
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        {trend && (
          <div
            className={`flex items-center text-xs font-medium ${
              trend.positive ? "text-green-500" : "text-red-500"
            }`}
          >
            {trend.positive ? "+" : "-"}{trend.value}%
          </div>
        )}
      </div>
    </div>
  );
};
