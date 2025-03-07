
import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Search, CheckCircle, Clock } from "lucide-react";

const Service = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Customer Service</h1>
        
        <div className="flex gap-4 flex-wrap">
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Total Tickets</h3>
            <p className="text-2xl font-semibold mt-1">156</p>
            <p className="text-xs text-muted-foreground mt-1">Last 30 days: 48</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Open</h3>
            <p className="text-2xl font-semibold mt-1">18</p>
            <p className="text-xs text-amber-500 mt-1">5 high priority</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Resolved</h3>
            <p className="text-2xl font-semibold mt-1">138</p>
            <p className="text-xs text-green-500 mt-1">Avg. resolution: 1.5 days</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 shadow-card">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-lg font-semibold">Open Tickets</h2>
            <div className="relative w-full sm:w-[250px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input 
                type="text" 
                placeholder="Search tickets..." 
                className="pl-10 pr-4 py-2 border border-input rounded-md w-full focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">ID</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Subject</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Member</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Committee</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Created</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Priority</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: "TKT-3451", subject: "Payment not reflecting", member: "Anil Kumar", committee: "Diwali Savings", created: "May 15, 2023", priority: "High", status: "Open" },
                  { id: "TKT-3452", subject: "App login issue", member: "Priya Singh", committee: "Home Fund", created: "May 14, 2023", priority: "Medium", status: "In Progress" },
                  { id: "TKT-3453", subject: "Unable to view committee details", member: "Rahul Sharma", committee: "Education Fund", created: "May 13, 2023", priority: "Low", status: "Open" },
                  { id: "TKT-3454", subject: "Payment method change request", member: "Neha Patel", committee: "Wedding Savings", created: "May 12, 2023", priority: "Medium", status: "In Progress" },
                  { id: "TKT-3455", subject: "Request for payment extension", member: "Vikram Reddy", committee: "Festival Fund", created: "May 11, 2023", priority: "High", status: "Open" },
                ].map((ticket, i) => (
                  <tr key={i} className="border-b border-border hover:bg-muted/20 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium">{ticket.id}</td>
                    <td className="py-3 px-4 text-sm">{ticket.subject}</td>
                    <td className="py-3 px-4 text-sm">{ticket.member}</td>
                    <td className="py-3 px-4 text-sm">{ticket.committee}</td>
                    <td className="py-3 px-4 text-sm">{ticket.created}</td>
                    <td className="py-3 px-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        ticket.priority === "High" 
                          ? "bg-red-100 text-red-800" 
                          : ticket.priority === "Medium"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <div className="flex items-center gap-1">
                        {ticket.status === "In Progress" ? (
                          <Clock size={14} className="text-amber-500" />
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full bg-blue-500"></div>
                        )}
                        <span>{ticket.status}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <div className="flex gap-2">
                        <button className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors">
                          View
                        </button>
                        <button className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors">
                          Resolve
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
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Recently Resolved</h2>
            <button className="px-4 py-2 bg-muted text-muted-foreground rounded-md hover:bg-muted/80 transition-colors">
              View All Resolved
            </button>
          </div>
          
          <div className="space-y-4">
            {[
              { id: "TKT-3441", subject: "Incorrect interest calculation", member: "Deepak Verma", committee: "Home Fund", resolved: "May 10, 2023", resolvedBy: "Admin" },
              { id: "TKT-3442", subject: "Missing transaction receipt", member: "Meena Iyer", committee: "Diwali Savings", resolved: "May 9, 2023", resolvedBy: "Admin" },
              { id: "TKT-3443", subject: "Committee joining issue", member: "Sanjay Gupta", committee: "Education Fund", resolved: "May 8, 2023", resolvedBy: "Admin" },
            ].map((ticket, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors">
                <div className="flex items-center justify-center p-2 bg-green-100 rounded-md">
                  <CheckCircle size={16} className="text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <p className="text-sm font-medium">{ticket.subject}</p>
                    <p className="text-xs text-muted-foreground">{ticket.id}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Raised by <span className="font-medium">{ticket.member}</span> ({ticket.committee})
                  </p>
                  <div className="flex justify-between mt-2">
                    <p className="text-xs text-green-600">Resolved on {ticket.resolved}</p>
                    <p className="text-xs text-muted-foreground">by {ticket.resolvedBy}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Service;
