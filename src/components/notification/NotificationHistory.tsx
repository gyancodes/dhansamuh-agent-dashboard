
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getNotificationHistory } from "@/api/notifications";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Smartphone, Bell, Calendar, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format, formatDistanceToNow } from "date-fns";
import { NotificationType } from "@/types/notification";

export const NotificationHistory: React.FC = () => {
  const { data: history, isLoading } = useQuery({
    queryKey: ["notificationHistory"],
    queryFn: getNotificationHistory,
  });

  // Function to render the channel icons
  const renderChannelIcons = (channels: NotificationType[]) => {
    return (
      <div className="flex space-x-1">
        {channels.map((channel) => {
          switch (channel) {
            case "email":
              return (
                <span key={channel} className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800">
                  <Mail className="h-3 w-3 mr-1" />
                  Email
                </span>
              );
            case "sms":
              return (
                <span key={channel} className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300 dark:border-green-800">
                  <Smartphone className="h-3 w-3 mr-1" />
                  SMS
                </span>
              );
            case "in-app":
              return (
                <span key={channel} className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800">
                  <Bell className="h-3 w-3 mr-1" />
                  In-App
                </span>
              );
            default:
              return null;
          }
        })}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification History</CardTitle>
        <CardDescription>
          Recent notifications sent to users
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center p-4">Loading history...</div>
        ) : !history || history.length === 0 ? (
          <div className="text-center p-4 text-muted-foreground">
            No notification history found
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((notification) => (
              <div
                key={notification.id}
                className="p-4 border rounded-lg bg-background/60 transition-all"
              >
                <div className="flex flex-col space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium">{notification.subject}</h3>
                    <Badge
                      variant={notification.status === "sent" ? "default" : "destructive"}
                      className="ml-2"
                    >
                      {notification.status}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {notification.message}
                  </p>
                  
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        <span title={format(new Date(notification.sentAt), "PPpp")}>
                          {formatDistanceToNow(new Date(notification.sentAt), { addSuffix: true })}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Users className="h-3.5 w-3.5" />
                        <span>
                          {notification.recipients === "all" ? "All Users" : `${notification.recipients} Users`}
                        </span>
                      </div>
                    </div>
                    
                    {renderChannelIcons(notification.channels)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
