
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
        const { count: totalCommittees } = await supabase
          .from('committees')
          .select('*', { count: 'exact' });

        // Get active members
        const { count: activeMembers } = await supabase
          .from('members')
          .select('*', { count: 'exact' })
          .eq('status', 'active');

        // Get pending requests
        const { count: pendingRequests } = await supabase
          .from('requests')
          .select('*', { count: 'exact' })
          .eq('status', 'pending');

        // Calculate average duration (assuming you have start_date in committees table)
        const { data: committees } = await supabase
          .from('committees')
          .select('duration_months');

        let avgDuration = "0 months";
        if (committees && committees.length > 0) {
          const total = committees.reduce((acc, curr) => acc + (curr.duration_months || 0), 0);
          avgDuration = `${Math.round(total / committees.length)} months`;
        }

        // Calculate growth rate (comparing current month with previous month)
        const currentDate = new Date();
        const firstDayCurrentMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const firstDayPreviousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);

        const { count: currentMonthCount } = await supabase
          .from('committees')
          .select('*', { count: 'exact' })
          .gte('created_at', firstDayCurrentMonth.toISOString());

        const { count: previousMonthCount } = await supabase
          .from('committees')
          .select('*', { count: 'exact' })
          .gte('created_at', firstDayPreviousMonth.toISOString())
          .lt('created_at', firstDayCurrentMonth.toISOString());

        const growthRate = previousMonthCount 
          ? `${(((currentMonthCount - previousMonthCount) / previousMonthCount) * 100).toFixed(1)}%`
          : "0%";

        setStats({
          totalCommittees: totalCommittees || 0,
          activeMembers: activeMembers || 0,
          averageDuration: avgDuration,
          growthRate,
          pendingRequests: pendingRequests || 0,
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
