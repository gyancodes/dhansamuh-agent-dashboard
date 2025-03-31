import React, { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CommitteeRequestType } from "@/types/request";
import { Inbox, UserCheck, UserX, Clock } from "lucide-react";
import supabase from "@/lib/supabase";

export const RequestStats: React.FC = () => {
  const [stats, setStats] = useState({
    totalCount: 0,
    pendingCount: 0,
    approvedCount: 0,
    rejectedCount: 0,
  });

  useEffect(() => {
    // Set up real-time subscription
    const subscription = supabase
      .channel('committee_requests_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'committee_join_requests'
        },
        async () => {
          // Fetch updated stats whenever there's a change
          const { data: requests, error } = await supabase
            .from('committee_join_requests')
            .select('join_status');

          if (error) {
            console.error('Error fetching request stats:', error);
            return;
          }

          const totalCount = requests.length;
          const pendingCount = requests.filter(req => req.join_status === "pending").length;
          const approvedCount = requests.filter(req => req.join_status === "approved").length;
          const rejectedCount = requests.filter(req => req.join_status === "rejected").length;

          setStats({
            totalCount,
            pendingCount,
            approvedCount,
            rejectedCount,
          });
        }
      )
      .subscribe();

    // Initial fetch
    const fetchInitialStats = async () => {
      try {
        const { data: requests, error } = await supabase
          .from('committee_join_requests')
          .select('join_status');

        if (error) throw error;

        const totalCount = requests.length;
        const pendingCount = requests.filter(req => req.join_status === "pending").length;
        const approvedCount = requests.filter(req => req.join_status === "approved").length;
        const rejectedCount = requests.filter(req => req.join_status === "rejected").length;

        setStats({
          totalCount,
          pendingCount,
          approvedCount,
          rejectedCount,
        });
      } catch (error) {
        console.error('Error fetching request stats:', error);
      }
    };

    fetchInitialStats();

    // Cleanup subscription on component unmount
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const statsData = [
    {
      title: "Total Requests",
      value: stats.totalCount,
      description: "All incoming committee requests",
      icon: <Inbox className="h-5 w-5 text-blue-500" />
    },
    {
      title: "Pending",
      value: stats.pendingCount,
      description: "Await your approval",
      icon: <Clock className="h-5 w-5 text-yellow-500" />
    },
    {
      title: "Approved",
      value: stats.approvedCount,
      description: "Successfully processed",
      icon: <UserCheck className="h-5 w-5 text-green-500" />
    },
    {
      title: "Rejected",
      value: stats.rejectedCount,
      description: "Declined requests",
      icon: <UserX className="h-5 w-5 text-red-500" />
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statsData.map((stat, index) => (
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
