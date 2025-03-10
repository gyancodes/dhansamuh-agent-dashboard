import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TicketStatsType } from "@/types/ticket";
import { AlertTriangle, CheckCircle, Clock, FileQuestion, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface TicketStatsProps {
  stats: TicketStatsType;
  isLoading?: boolean;
}

export const TicketStats: React.FC<TicketStatsProps> = ({ stats, isLoading = false }) => {
  const statItems = [
    {
      title: "Open Tickets",
      value: stats.open,
      icon: FileQuestion,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: RotateCw,
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
    },
    {
      title: "Resolved",
      value: stats.resolved,
      icon: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      title: "Urgent Issues",
      value: stats.urgent,
      icon: AlertTriangle,
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statItems.map((item) => (
        <Card key={item.title} className="border">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <div className={cn("p-2 rounded-full", item.bgColor)}>
              <item.icon className={cn("size-4", item.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? (
                <div className="h-8 w-12 bg-gray-200 rounded animate-pulse" />
              ) : (
                item.value
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
