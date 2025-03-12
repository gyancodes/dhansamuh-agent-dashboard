import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { NotificationStats } from "@/components/notification/NotificationStats";
import { NotificationForm } from "@/components/notification/NotificationForm";
import { NotificationHistory } from "@/components/notification/NotificationHistory";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, History } from "lucide-react";

const Notifications: React.FC = () => {
  return (
    <AppLayout>
      <div className="container mx-auto py-6 space-y-6">
        <h1 className="text-2xl font-bold">Notification Management</h1>
        
        <NotificationStats />
        
        <Tabs defaultValue="send" className="w-full">
          <TabsList>
            <TabsTrigger value="send" className="flex items-center">
              <Mail className="h-4 w-4 mr-2" />
              Send Notifications
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center">
              <History className="h-4 w-4 mr-2" />
              History
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="send" className="space-y-4 mt-6">
            <div className="grid grid-cols-1">
              <NotificationForm />
            </div>
          </TabsContent>
          
          <TabsContent value="history" className="space-y-4 mt-6">
            <NotificationHistory />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Notifications;
