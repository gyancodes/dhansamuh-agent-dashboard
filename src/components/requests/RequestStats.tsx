import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CommitteeRequestType } from "@/types/request";
import { Inbox, UserCheck, UserX, Clock } from "lucide-react";

interface RequestStatsProps {
  requests: CommitteeRequestType[];
}

export const RequestStats: React.FC<RequestStatsProps> = ({ requests }) => {
  const pendingCount = requests.filter(req => req.status === "pending").length;
  const approvedCount = requests.filter(req => req.status === "approved").length;
  const rejectedCount = requests.filter(req => req.status === "rejected").length;
  const totalCount = requests.length;
  
  const stats = [
    {
      title: "Total Requests",
      value: totalCount,
      description: "All incoming committee requests",
      icon: <Inbox className="h-5 w-5 text-blue-500" />
    },
    {
      title: "Pending",
      value: pendingCount,
      description: "Await your approval",
      icon: <Clock className="h-5 w-5 text-yellow-500" />
    },
    {
      title: "Approved",
      value: approvedCount,
      description: "Successfully processed",
      icon: <UserCheck className="h-5 w-5 text-green-500" />
    },
    {
      title: "Rejected",
      value: rejectedCount,
      description: "Declined requests",
      icon: <UserX className="h-5 w-5 text-red-500" />
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
