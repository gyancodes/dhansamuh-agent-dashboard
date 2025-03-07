
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTransactionStats } from "@/api/transactions";
import { StatCard } from "@/components/dashboard/StatCard";
import { ArrowUpRight, ArrowDownLeft, IndianRupee, Clock } from "lucide-react";

export const TransactionStats: React.FC = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["transactionStats"],
    queryFn: fetchTransactionStats,
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-muted/30 animate-pulse h-32 rounded-xl"></div>
        ))}
      </div>
    );
  }

  // Default values in case data isn't loaded yet
  const data = stats || {
    totalAmount: "₹12,45,600",
    collectionsAmount: "₹8,25,400",
    disbursementsAmount: "₹4,20,200",
    pendingAmount: "₹56,200",
    collectionsChange: 12,
    disbursementsChange: 8,
    pendingChange: -5
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        title="Total Transaction Value"
        value={data.totalAmount}
        icon={<IndianRupee size={18} />}
        subtitle="All time transaction value"
      />
      
      <StatCard 
        title="Collections"
        value={data.collectionsAmount}
        icon={<ArrowDownLeft size={18} />}
        subtitle="Money collected from members"
        trend={{ value: data.collectionsChange, positive: data.collectionsChange > 0 }}
        variant="success"
      />
      
      <StatCard 
        title="Disbursements"
        value={data.disbursementsAmount}
        icon={<ArrowUpRight size={18} />}
        subtitle="Money paid out to members"
        trend={{ value: data.disbursementsChange, positive: data.disbursementsChange > 0 }}
        variant="info"
      />
      
      <StatCard 
        title="Pending Transactions"
        value={data.pendingAmount}
        icon={<Clock size={18} />}
        subtitle="Transactions awaiting processing"
        trend={{ value: Math.abs(data.pendingChange), positive: data.pendingChange < 0 }}
        variant="warning"
      />
    </div>
  );
};
