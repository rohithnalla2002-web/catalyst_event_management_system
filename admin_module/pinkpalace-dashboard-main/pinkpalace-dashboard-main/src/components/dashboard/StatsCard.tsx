import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down";
  icon: LucideIcon;
  iconBgColor?: string;
}

export function StatsCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  iconBgColor = "bg-primary/10",
}: StatsCardProps) {
  return (
    <Card className="p-6 hover:shadow-medium transition-all duration-300 border-border animate-fade-in">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-foreground mb-2">{value}</h3>
          {change && (
            <div className="flex items-center gap-1">
              <span
                className={`text-sm font-medium ${
                  trend === "up" ? "text-success" : "text-destructive"
                }`}
              >
                {trend === "up" ? "↑" : "↓"} {change}
              </span>
              <span className="text-xs text-muted-foreground">vs last period</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-xl ${iconBgColor}`}>
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </Card>
  );
}
