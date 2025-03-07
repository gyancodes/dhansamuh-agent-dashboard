
import React from "react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "committee" | "member" | "transaction" | "payment" | "request";
}

interface RecentActivityProps {
  activities: Activity[];
  className?: string;
}

export const RecentActivity: React.FC<RecentActivityProps> = ({
  activities,
  className,
}) => {
  const getActivityIcon = (type: Activity["type"]) => {
    const bgColorClass = {
      committee: "bg-blue-100 text-blue-600",
      member: "bg-green-100 text-green-600",
      transaction: "bg-purple-100 text-purple-600",
      payment: "bg-amber-100 text-amber-600",
      request: "bg-indigo-100 text-indigo-600",
    }[type];

    return (
      <div className={`w-9 h-9 rounded-full flex items-center justify-center ${bgColorClass}`}>
        {type.charAt(0).toUpperCase()}
      </div>
    );
  };

  return (
    <div className={cn("glass-card rounded-xl p-6 animate-fade-in shadow-card", className)}>
      <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div 
            key={activity.id}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {getActivityIcon(activity.type)}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{activity.title}</p>
              <p className="text-sm text-muted-foreground line-clamp-1">{activity.description}</p>
            </div>
            <div className="text-xs text-muted-foreground">{activity.timestamp}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
