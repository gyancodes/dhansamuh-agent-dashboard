import React, { useEffect, useState } from "react";
import { ListChecks, Users, Calendar, TrendingUp, AlertCircle } from "lucide-react";
import supabase from "@/lib/supabase";

interface CommitteeStats {
  totalCommittees: number;
  activeMembers: number;
  averageDuration: string;
  growthRate: string;
  pendingRequests: number;
}

export const CommitteeStats = () => {
  const [stats, setStats] = useState<CommitteeStats>({
    totalCommittees: 0,
    activeMembers: 0,
    averageDuration: "0 months",
    growthRate: "0%",
    pendingRequests: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Get total committees
        const { data: committeesData, error: committeesError } = await supabase
          .from('committees')
          .select('*');
        
        if (committeesError) throw committeesError;
        const totalCommittees = committeesData?.length || 0;

        // Get active members
        const { data: membersData, error: membersError } = await supabase
          .from('committee_members')
          .select('*')
          
          // .eq('status', 'active');
        
        if (membersError) throw membersError;
        const activeMembers = membersData?.length || 0;

        // Get pending requests
        const { data: requestsData, error: requestsError } = await supabase
          .from('committee_join_requests')
          .select('*')
          .eq('join_status', 'pending');
        
        if (requestsError) throw requestsError;
        const pendingRequests = requestsData?.length || 0;

        // Calculate average duration
        const { data: committees, error: durationError } = await supabase
          .from('committees')
          .select('total_month');
        
        if (durationError) throw durationError;

        let avgDuration = "0 months";
        if (committees && committees.length > 0) {
          const total = committees.reduce((acc, curr) => acc + (curr.total_month || 0), 0);
          avgDuration = `${Math.round(total / committees.length)} months`;
        }

        // Calculate growth rate
        const currentDate = new Date();
        const firstDayCurrentMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const firstDayPreviousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);

        const { data: currentMonthData, error: currentMonthError } = await supabase
          .from('committees')
          .select('*')
          .gte('created_at', firstDayCurrentMonth.toISOString());
        
        if (currentMonthError) throw currentMonthError;
        const currentMonthCount = currentMonthData?.length || 0;

        const { data: previousMonthData, error: previousMonthError } = await supabase
          .from('committees')
          .select('*')
          .gte('created_at', firstDayPreviousMonth.toISOString())
          .lt('created_at', firstDayCurrentMonth.toISOString());
        
        if (previousMonthError) throw previousMonthError;
        const previousMonthCount = previousMonthData?.length || 0;

        const growthRate = previousMonthCount 
          ? `${(((currentMonthCount - previousMonthCount) / previousMonthCount) * 100).toFixed(1)}%`
          : "0%";

        setStats({
          totalCommittees,
          activeMembers,
          averageDuration: avgDuration,
          growthRate,
          pendingRequests,
        });

      } catch (error) {
        console.error('Error fetching committee stats:', error);
      }
    };

    fetchStats();
  }, []);

  const statsConfig = [
    { label: "Total Committees", value: stats.totalCommittees.toString(), icon: ListChecks },
    { label: "Active Members", value: stats.activeMembers.toString(), icon: Users },
    { label: "Average Duration", value: stats.averageDuration, icon: Calendar },
    { label: "Growth Rate", value: stats.growthRate, icon: TrendingUp },
    { label: "Pending Requests", value: stats.pendingRequests.toString(), icon: AlertCircle },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {statsConfig.map((stat, index) => (
        <div 
          key={index} 
          className="glass-card rounded-xl p-4 animate-fade-in shadow-card hover:shadow-card-hover transition-all duration-300"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10 text-primary">
              <stat.icon size={20} />
            </div>
            <div>
              <h3 className="text-lg font-semibold">{stat.value}</h3>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
