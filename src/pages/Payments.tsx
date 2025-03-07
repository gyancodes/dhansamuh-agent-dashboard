
import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Search, CreditCard, AlertCircle } from "lucide-react";

const Payments = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Payments</h1>
        
        <div className="flex gap-4 flex-wrap">
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Total Payments</h3>
            <p className="text-2xl font-semibold mt-1">₹10,25,600</p>
            <p className="text-xs text-muted-foreground mt-1">Last 30 days: ₹2,35,000</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Pending</h3>
            <p className="text-2xl font-semibold mt-1">₹56,200</p>
            <p className="text-xs text-amber-500 mt-1">12 due payments</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Failed</h3>
            <p className="text-2xl font-semibold mt-1">₹8,500</p>
            <p className="text-xs text-red-500 mt-1">3 failed payments</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Due Payments</h2>
            <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
              <span className="flex items-center gap-2">
                <CreditCard size={16} />
                Process All
              </span>
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">ID</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Member</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Committee</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Due Date</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: "PMT-45671", member: "Anil Kumar", committee: "Diwali Savings", dueDate: "May 20, 2023", amount: "₹5,000", status: "Due", overdue: false },
                  { id: "PMT-45672", member: "Priya Singh", committee: "Home Fund", dueDate: "May 15, 2023", amount: "₹10,000", status: "Overdue", overdue: true },
                  { id: "PMT-45673", member: "Rahul Sharma", committee: "Education Fund", dueDate: "May 25, 2023", amount: "₹7,500", status: "Due", overdue: false },
                  { id: "PMT-45674", member: "Neha Patel", committee: "Wedding Savings", dueDate: "May 12, 2023", amount: "₹15,000", status: "Overdue", overdue: true },
                  { id: "PMT-45675", member: "Vikram Reddy", committee: "Festival Fund", dueDate: "May 30, 2023", amount: "₹3,000", status: "Due", overdue: false },
                ].map((payment, i) => (
                  <tr key={i} className="border-b border-border hover:bg-muted/20 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium">{payment.id}</td>
                    <td className="py-3 px-4 text-sm">{payment.member}</td>
                    <td className="py-3 px-4 text-sm">{payment.committee}</td>
                    <td className="py-3 px-4 text-sm">
                      <div className="flex items-center gap-1">
                        {payment.dueDate}
                        {payment.overdue && <AlertCircle size={14} className="text-red-500" />}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm font-medium">{payment.amount}</td>
                    <td className="py-3 px-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        payment.status === "Due" 
                          ? "bg-amber-100 text-amber-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <div className="flex gap-2">
                        <button className="px-2 py-1 text-xs bg-primary text-white rounded hover:bg-primary/90 transition-colors">
                          Process
                        </button>
                        <button className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded hover:bg-muted/80 transition-colors">
                          Remind
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 shadow-card">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-lg font-semibold">Payment History</h2>
            <div className="relative w-full sm:w-[250px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input 
                type="text" 
                placeholder="Search payments..." 
                className="pl-10 pr-4 py-2 border border-input rounded-md w-full focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">ID</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Member</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Committee</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Date</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Method</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: "PMT-45661", member: "Anil Kumar", committee: "Diwali Savings", date: "May 1, 2023", amount: "₹5,000", method: "UPI", status: "Completed" },
                  { id: "PMT-45662", member: "Priya Singh", committee: "Home Fund", date: "Apr 28, 2023", amount: "₹10,000", method: "Net Banking", status: "Completed" },
                  { id: "PMT-45663", member: "Rahul Sharma", committee: "Education Fund", date: "Apr 25, 2023", amount: "₹7,500", method: "UPI", status: "Completed" },
                  { id: "PMT-45664", member: "Neha Patel", committee: "Wedding Savings", date: "Apr 22, 2023", amount: "₹15,000", method: "Credit Card", status: "Completed" },
                  { id: "PMT-45665", member: "Vikram Reddy", committee: "Festival Fund", date: "Apr 18, 2023", amount: "₹3,000", method: "UPI", status: "Failed" },
                ].map((payment, i) => (
                  <tr key={i} className="border-b border-border hover:bg-muted/20 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium">{payment.id}</td>
                    <td className="py-3 px-4 text-sm">{payment.member}</td>
                    <td className="py-3 px-4 text-sm">{payment.committee}</td>
                    <td className="py-3 px-4 text-sm">{payment.date}</td>
                    <td className="py-3 px-4 text-sm font-medium">{payment.amount}</td>
                    <td className="py-3 px-4 text-sm">{payment.method}</td>
                    <td className="py-3 px-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        payment.status === "Completed" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Payments;
