
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Smartphone, Bell } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getNotificationHistory } from "@/api/notifications";

export const NotificationStats: React.FC = () => {
  const { data: history } = useQuery({
    queryKey: ["notificationHistory"],
    queryFn: getNotificationHistory,
  });

  // Calculate stats
  const emailCount = history?.filter(n => n.channels.includes("email")).length || 0;
  const smsCount = history?.filter(n => n.channels.includes("sms")).length || 0;
  const inAppCount = history?.filter(n => n.channels.includes("in-app")).length || 0;
  const totalNotifications = history?.length || 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Notifications</CardTitle>
          <Bell className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalNotifications}</div>
          <p className="text-xs text-muted-foreground">
            All time notifications
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Email Notifications</CardTitle>
          <Mail className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{emailCount}</div>
          <p className="text-xs text-muted-foreground">
            Total email notifications sent
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">SMS Notifications</CardTitle>
          <Smartphone className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{smsCount}</div>
          <p className="text-xs text-muted-foreground">
            Total SMS notifications sent
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">In-App Notifications</CardTitle>
          <Bell className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{inAppCount}</div>
          <p className="text-xs text-muted-foreground">
            Total in-app notifications sent
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
