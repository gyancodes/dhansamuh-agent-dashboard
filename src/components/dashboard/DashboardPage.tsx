
import React from "react";
import { StatCard } from "./StatCard";
import { RecentActivity } from "./RecentActivity";
import { Users, ListChecks, ArrowRightLeft, CreditCard, Bell } from "lucide-react";

export const DashboardPage: React.FC = () => {
  const activities = [
    {
      id: "1",
      title: "New committee created",
      description: "A new savings committee 'Family Savings Group' was created",
      timestamp: "2h ago",
      type: "committee" as const,
    },
    {
      id: "2",
      title: "New member joined",
      description: "Rakesh Sharma joined the Diwali Savings committee",
      timestamp: "5h ago",
      type: "member" as const,
    },
    {
      id: "3",
      title: "Payment processed",
      description: "₹25,000 payment processed for Education Savings committee",
      timestamp: "8h ago",
      type: "payment" as const,
    },
    {
      id: "4",
      title: "Join request pending",
      description: "Priya Patel requested to join Wedding Savings committee",
      timestamp: "1d ago",
      type: "request" as const,
    },
    {
      id: "5",
      title: "Transaction completed",
      description: "Monthly payout of ₹50,000 to Vacation Savings members",
      timestamp: "1d ago",
      type: "transaction" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="text-sm text-muted-foreground">Last updated: Today, 12:30 PM</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Committees"
          value="24"
          icon={<ListChecks size={20} />}
          subtitle="Active committees"
          trend={{ value: 12, positive: true }}
        />
        <StatCard
          title="Total Members"
          value="658"
          icon={<Users size={20} />}
          subtitle="Across all committees"
          trend={{ value: 8, positive: true }}
          variant="success"
        />
        <StatCard
          title="Transactions"
          value="₹4.2L"
          icon={<ArrowRightLeft size={20} />}
          subtitle="This month"
          trend={{ value: 5, positive: true }}
          variant="info"
        />
        <StatCard
          title="Pending Payments"
          value="₹56,200"
          icon={<CreditCard size={20} />}
          subtitle="12 payments due"
          trend={{ value: 3, positive: false }}
          variant="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-xl p-6 animate-fade-in shadow-card">
          <h2 className="text-lg font-semibold mb-4">Committee Health</h2>
          <div className="h-[300px] flex items-center justify-center">
            <p className="text-muted-foreground">Chart will be displayed here</p>
          </div>
        </div>
        <RecentActivity activities={activities} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-6 animate-fade-in shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Pending Requests</h2>
            <span className="px-2.5 py-0.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">8 pending</span>
          </div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="p-3 border border-border rounded-lg flex items-center justify-between">
                <div>
                  <p className="font-medium">Member Request #{i+1}</p>
                  <p className="text-sm text-muted-foreground">Submitted on {['May 15', 'May 14', 'May 12'][i]}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-sm bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
                    Approve
                  </button>
                  <button className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded-md hover:bg-muted/80 transition-colors">
                    Deny
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card rounded-xl p-6 animate-fade-in shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Notifications</h2>
            <Bell size={18} className="text-muted-foreground" />
          </div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="p-3 border border-border rounded-lg">
                <div className="flex justify-between">
                  <p className="font-medium">System Notification</p>
                  <p className="text-xs text-muted-foreground">{['2h', '5h', '1d'][i]} ago</p>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {[
                    'New members have joined Diwali Savings committee.',
                    'Payment reminder sent to 12 members with pending dues.',
                    'System update completed successfully.'
                  ][i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
