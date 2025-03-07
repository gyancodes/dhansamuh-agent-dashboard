
import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Search, UserPlus, CheckCircle, XCircle, Clock } from "lucide-react";

const Requests = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Join Requests</h1>
        
        <div className="flex gap-4 flex-wrap">
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Total Requests</h3>
            <p className="text-2xl font-semibold mt-1">124</p>
            <p className="text-xs text-muted-foreground mt-1">Last 30 days: 32</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Pending</h3>
            <p className="text-2xl font-semibold mt-1">8</p>
            <p className="text-xs text-amber-500 mt-1">Avg. wait: 1.2 days</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Approved</h3>
            <p className="text-2xl font-semibold mt-1">98</p>
            <p className="text-xs text-green-500 mt-1">Approval rate: 79%</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 shadow-card">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-lg font-semibold">Pending Requests</h2>
            <div className="relative w-full sm:w-[250px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input 
                type="text" 
                placeholder="Search requests..." 
                className="pl-10 pr-4 py-2 border border-input rounded-md w-full focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">ID</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Name</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Contact</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Committee</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Date</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: "REQ-2351", name: "Ajay Mehta", contact: "+91 98745 67890", committee: "Diwali Savings", date: "May 15, 2023", status: "Pending" },
                  { id: "REQ-2352", name: "Kavita Sharma", contact: "+91 87654 56789", committee: "Home Fund", date: "May 14, 2023", status: "Under Review" },
                  { id: "REQ-2353", name: "Mohan Das", contact: "+91 76543 45678", committee: "Education Fund", date: "May 13, 2023", status: "Pending" },
                  { id: "REQ-2354", name: "Sunita Patel", contact: "+91 65432 34567", committee: "Wedding Savings", date: "May 12, 2023", status: "Under Review" },
                  { id: "REQ-2355", name: "Rajesh Kumar", contact: "+91 54321 23456", committee: "Festival Fund", date: "May 11, 2023", status: "Pending" },
                ].map((request, i) => (
                  <tr key={i} className="border-b border-border hover:bg-muted/20 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium">{request.id}</td>
                    <td className="py-3 px-4 text-sm">{request.name}</td>
                    <td className="py-3 px-4 text-sm">{request.contact}</td>
                    <td className="py-3 px-4 text-sm">{request.committee}</td>
                    <td className="py-3 px-4 text-sm">{request.date}</td>
                    <td className="py-3 px-4 text-sm">
                      <div className="flex items-center gap-1">
                        {request.status === "Under Review" ? (
                          <Clock size={14} className="text-amber-500" />
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full bg-blue-500"></div>
                        )}
                        <span>{request.status}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <div className="flex gap-2">
                        <button className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors">
                          View
                        </button>
                        <button className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors">
                          Approve
                        </button>
                        <button className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors">
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Recently Approved</h2>
              <div className="p-2 rounded-full bg-green-100">
                <CheckCircle size={18} className="text-green-600" />
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                { id: "REQ-2341", name: "Vikram Singh", committee: "Diwali Savings", date: "May 10, 2023", amount: "₹5,000" },
                { id: "REQ-2342", name: "Aarti Gupta", committee: "Home Fund", date: "May 9, 2023", amount: "₹10,000" },
                { id: "REQ-2343", name: "Suresh Patel", committee: "Education Fund", date: "May 8, 2023", amount: "₹7,500" },
              ].map((request, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors">
                  <div className="p-2 rounded-full bg-green-50">
                    <UserPlus size={16} className="text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{request.name}</p>
                    <p className="text-xs text-muted-foreground">Joined {request.committee} | Initial deposit: {request.amount}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">{request.date}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Recently Rejected</h2>
              <div className="p-2 rounded-full bg-red-100">
                <XCircle size={18} className="text-red-600" />
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                { id: "REQ-2331", name: "Prakash Joshi", committee: "Diwali Savings", date: "May 7, 2023", reason: "Incomplete documentation" },
                { id: "REQ-2332", name: "Meena Rao", committee: "Home Fund", date: "May 6, 2023", reason: "Credit score below threshold" },
                { id: "REQ-2333", name: "Arjun Reddy", committee: "Education Fund", date: "May 5, 2023", reason: "Committee already at capacity" },
              ].map((request, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors">
                  <div className="p-2 rounded-full bg-red-50">
                    <XCircle size={16} className="text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{request.name}</p>
                    <p className="text-xs text-muted-foreground">Attempted to join {request.committee}</p>
                    <p className="text-xs text-red-500 mt-1">Reason: {request.reason}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">{request.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Requests;
