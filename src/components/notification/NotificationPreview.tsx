import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NotificationType } from "@/types/notification";
import { Bell, Mail, MessageSquare, Smartphone, Info, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface NotificationPreviewProps {
  type: NotificationType;
  subject: string;
  message: string;
}

export const NotificationPreview: React.FC<NotificationPreviewProps> = ({
  type,
  subject,
  message,
}) => {
  const currentTime = format(new Date(), "h:mm a");
  const currentDate = format(new Date(), "MMM d");
  
  const getPreviewContent = () => {
    switch (type) {
      case "email":
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-blue-600">
              <Mail className="h-4 w-4" />
              <div className="text-sm font-medium">notifications@dhansamuh.com</div>
              <div className="text-xs text-muted-foreground ml-auto">{currentTime}</div>
            </div>
            <div className="bg-white dark:bg-gray-900 p-3 rounded-md border border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="font-semibold">{subject}</div>
              <div className="text-sm text-muted-foreground mt-2">{message}</div>
              <div className="mt-3 text-xs text-blue-600">View Details</div>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground border-t pt-2 mt-2">
              <div>From: DhanSamuh &lt;notifications@dhansamuh.com&gt;</div>
              <div>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {currentDate}
                </span>
              </div>
            </div>
          </div>
        );
      case "sms":
        return (
          <div className="space-y-3 bg-gray-100 dark:bg-gray-800 p-4 rounded-lg max-w-[300px] mx-auto shadow-sm">
            <div className="flex items-center space-x-2 text-green-600 mb-1">
              <Smartphone className="h-4 w-4" />
              <div className="text-sm font-medium">DhanSamuh</div>
              <div className="text-xs text-muted-foreground ml-auto">{currentTime}</div>
            </div>
            <div className="bg-green-500 text-white p-3 rounded-lg rounded-tl-none text-sm shadow-sm">
              {message}
            </div>
            <div className="text-xs text-center text-muted-foreground">
              Message delivered • {currentTime}
            </div>
          </div>
        );
      case "in-app":
        return (
          <div className="space-y-3 bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 rounded-md p-3">
            <div className="flex items-center space-x-2">
              <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-300 shadow-sm">
                <Bell className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{subject}</div>
                <div className="text-xs text-muted-foreground">{currentTime} • DhanSamuh</div>
              </div>
            </div>
            <div className="text-sm pl-12">{message}</div>
            <div className="flex justify-end gap-2 pt-1 text-xs">
              <button className="text-muted-foreground hover:text-foreground">Dismiss</button>
              <button className="text-purple-600 font-medium">View</button>
            </div>
          </div>
        );
      case "push":
        return (
          <div className="space-y-2 max-w-[350px] mx-auto">
            <div className="text-xs text-center text-muted-foreground mb-1">
              {currentTime}
            </div>
            <div className="bg-[#1A1F2C] text-white rounded-xl p-3 shadow-lg animate-scale-in">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 bg-purple-600 rounded flex items-center justify-center shrink-0">
                  <Bell className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <div className="font-bold text-sm">DhanSamuh</div>
                    <div className="text-xs text-gray-400">now</div>
                  </div>
                  <div className="font-semibold text-sm">{subject}</div>
                  <div className="text-sm text-gray-300">{message}</div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Card className={cn(
      "transition-all duration-200 hover:shadow-md",
      type === "email" && "border-blue-100 dark:border-blue-950",
      type === "sms" && "border-green-100 dark:border-green-950",
      type === "in-app" && "border-purple-100 dark:border-purple-950",
      type === "push" && "border-gray-100 dark:border-gray-950"
    )}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          {type === "email" && <><Mail className="h-4 w-4 text-blue-500" /> Email Preview</>}
          {type === "sms" && <><Smartphone className="h-4 w-4 text-green-500" /> SMS Preview</>}
          {type === "in-app" && <><Bell className="h-4 w-4 text-purple-500" /> In-App Preview</>}
          {type === "push" && <><Smartphone className="h-4 w-4 text-gray-500" /><Bell className="h-4 w-4 text-gray-500" /> Push Notification Preview</>}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">{getPreviewContent()}</CardContent>
    </Card>
  );
};
