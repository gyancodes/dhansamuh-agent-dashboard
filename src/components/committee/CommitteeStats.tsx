
import React from "react";
import { ListChecks, Users, Calendar, TrendingUp, AlertCircle } from "lucide-react";

export const CommitteeStats = () => {
  // This would eventually be connected to Supabase data
  const stats = [
    { label: "Total Committees", value: "24", icon: ListChecks },
    { label: "Active Members", value: "658", icon: Users },
    { label: "Average Duration", value: "12 months", icon: Calendar },
    { label: "Growth Rate", value: "8.2%", icon: TrendingUp },
    { label: "Pending Requests", value: "12", icon: AlertCircle },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat, index) => (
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
