import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllRequests } from "@/api/requests";
import { RequestList } from "@/components/requests/RequestList";
import { RequestStats } from "@/components/requests/RequestStats";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CommitteeRequestType } from "@/types/request";
import { AppLayout } from "@/components/layout/AppLayout";

const Requests = () => {
  const {
    data: requests,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["requests"],
    queryFn: getAllRequests,
  });

  const filterRequestsByStatus = (
    status: CommitteeRequestType["status"] | "all"
  ) => {
    if (!requests) return [];
    if (status === "all") return requests;
    return requests.filter((request) => request.status === status);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Committee Join Requests</h1>
          <p className="text-muted-foreground">
            Manage and review requests from users to join committees
          </p>
        </div>

        {/* Stats section */}
        {requests && <RequestStats requests={requests} />}

        {/* Tabs for filtering requests */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All Requests</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <RequestList
              requests={filterRequestsByStatus("all")}
              isLoading={isLoading}
              onRefresh={refetch}
            />
          </TabsContent>

          <TabsContent value="pending">
            <RequestList
              requests={filterRequestsByStatus("pending")}
              isLoading={isLoading}
              onRefresh={refetch}
            />
          </TabsContent>

          <TabsContent value="approved">
            <RequestList
              requests={filterRequestsByStatus("approved")}
              isLoading={isLoading}
              onRefresh={refetch}
            />
          </TabsContent>

          <TabsContent value="rejected">
            <RequestList
              requests={filterRequestsByStatus("rejected")}
              isLoading={isLoading}
              onRefresh={refetch}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Requests;
