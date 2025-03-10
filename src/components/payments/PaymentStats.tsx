import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPaymentStats } from "../../api/payments";
import { StatCard } from "@/components/dashboard/StatCard";
import { ArrowUpRight, ArrowDownLeft, Clock, Wallet } from "lucide-react";

export const PaymentStats: React.FC = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["paymentStats"],
    queryFn: fetchPaymentStats,
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-muted/30 animate-pulse h-32 rounded-xl"></div>
        ))}
      </div>
    );
  }

  // Default values in case data isn't loaded yet
  const data = stats || {
    totalWithdrawals: "₹75,000",
    totalDeposits: "₹55,000",
    pendingRequests: "₹45,000",
    withdrawalsChange: 15,
    depositsChange: 8,
    pendingChange: -3
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard 
        title="Withdrawals"
        value={data.totalWithdrawals}
        icon={<ArrowUpRight size={18} />}
        subtitle="Total funds withdrawn"
        trend={{ value: data.withdrawalsChange, positive: data.withdrawalsChange > 0 }}
        variant="info"
      />
      
      <StatCard 
        title="Deposits"
        value={data.totalDeposits}
        icon={<ArrowDownLeft size={18} />}
        subtitle="Total funds deposited"
        trend={{ value: data.depositsChange, positive: data.depositsChange > 0 }}
        variant="success"
      />
      
      <StatCard 
        title="Pending Requests"
        value={data.pendingRequests}
        icon={<Clock size={18} />}
        subtitle="Awaiting approval"
        trend={{ value: Math.abs(data.pendingChange), positive: data.pendingChange < 0 }}
        variant="warning"
      />
    </div>
  );
};
