
import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Bell, Send, CheckCircle, Mail, MessageSquare, BellRing } from "lucide-react";

const Notifications = () => {
  const [selectedTab, setSelectedTab] = useState<"create" | "history">("create");
  const [notificationType, setNotificationType] = useState<"email" | "push" | "sms">("email");

  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        
        <div className="flex gap-4 flex-wrap">
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Total Sent</h3>
            <p className="text-2xl font-semibold mt-1">1,256</p>
            <p className="text-xs text-muted-foreground mt-1">Last 30 days: 185</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Email</h3>
            <p className="text-2xl font-semibold mt-1">768</p>
            <p className="text-xs text-blue-500 mt-1">Open rate: 42%</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">Push/In-app</h3>
            <p className="text-2xl font-semibold mt-1">324</p>
            <p className="text-xs text-green-500 mt-1">Click rate: 18%</p>
          </div>
          <div className="glass-card rounded-xl p-5 shadow-card flex-1 min-w-[200px]">
            <h3 className="text-sm font-medium text-muted-foreground">SMS</h3>
            <p className="text-2xl font-semibold mt-1">164</p>
            <p className="text-xs text-amber-500 mt-1">Delivery rate: 98%</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 shadow-card">
          <div className="border-b border-border mb-6">
            <ul className="flex gap-6">
              <li>
                <button 
                  className={`pb-3 px-1 font-medium text-sm relative ${
                    selectedTab === "create" 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setSelectedTab("create")}
                >
                  Create Notification
                  {selectedTab === "create" && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-lg"></div>
                  )}
                </button>
              </li>
              <li>
                <button 
                  className={`pb-3 px-1 font-medium text-sm relative ${
                    selectedTab === "history" 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setSelectedTab("history")}
                >
                  Notification History
                  {selectedTab === "history" && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-lg"></div>
                  )}
                </button>
              </li>
            </ul>
          </div>
          
          {selectedTab === "create" && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <h3 className="text-md font-medium mb-4">Notification Type</h3>
                <div className="flex flex-wrap gap-3">
                  <button 
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                      notificationType === "email" 
                        ? "bg-primary text-white" 
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setNotificationType("email")}
                  >
                    <Mail size={16} />
                    <span>Email</span>
                  </button>
                  <button 
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                      notificationType === "push" 
                        ? "bg-primary text-white" 
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setNotificationType("push")}
                  >
                    <BellRing size={16} />
                    <span>Push/In-app</span>
                  </button>
                  <button 
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                      notificationType === "sms" 
                        ? "bg-primary text-white" 
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                    onClick={() => setNotificationType("sms")}
                  >
                    <MessageSquare size={16} />
                    <span>SMS</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="target" className="block text-sm font-medium mb-1">Target Audience</label>
                    <select 
                      id="target" 
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-primary/30"
                    >
                      <option value="all">All Members</option>
                      <option value="committee">Specific Committee</option>
                      <option value="pending">Members with Pending Payments</option>
                      <option value="new">New Members (Last 30 days)</option>
                      <option value="inactive">Inactive Members</option>
                    </select>
                  </div>

                  {notificationType === "email" && (
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium mb-1">Subject Line</label>
                      <input 
                        type="text" 
                        id="subject" 
                        placeholder="Enter email subject..." 
                        className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      Message {notificationType === "sms" && <span className="text-xs text-muted-foreground">(160 characters max)</span>}
                    </label>
                    <textarea 
                      id="message" 
                      rows={notificationType === "push" ? 2 : 5} 
                      placeholder={`Enter your ${notificationType} message...`}
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    ></textarea>
                  </div>

                  <div>
                    <label htmlFor="schedule" className="block text-sm font-medium mb-1">Schedule</label>
                    <select 
                      id="schedule" 
                      className="w-full px-3 py-2 rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-primary/30"
                    >
                      <option value="now">Send Immediately</option>
                      <option value="later">Schedule for Later</option>
                      <option value="recurring">Recurring Notification</option>
                    </select>
                  </div>
                </div>

                <div className="bg-muted/40 p-4 rounded-lg">
                  <h3 className="text-sm font-medium mb-3">Preview</h3>
                  <div className={`p-4 rounded-lg ${
                    notificationType === "email" 
                      ? "bg-white border border-border" 
                      : notificationType === "push"
                      ? "bg-sidebar text-sidebar-foreground"
                      : "bg-gray-100"
                  }`}>
                    {notificationType === "email" && (
                      <div>
                        <div className="border-b border-border pb-2 mb-2">
                          <p className="font-medium">Subject: Welcome to Dhansamuh!</p>
                          <p className="text-xs text-muted-foreground">From: notifications@dhansamuh.com</p>
                          <p className="text-xs text-muted-foreground">To: [Member Email]</p>
                        </div>
                        <div className="text-sm">
                          <p>Hello [Member Name],</p>
                          <p className="my-2">Your email notification content will appear here...</p>
                          <p className="mt-4">Regards,<br />Dhansamuh Team</p>
                        </div>
                      </div>
                    )}

                    {notificationType === "push" && (
                      <div className="flex items-start gap-3">
                        <Bell size={16} className="mt-0.5" />
                        <div>
                          <p className="font-medium text-sm">Dhansamuh</p>
                          <p className="text-xs">Your push notification content will appear here...</p>
                        </div>
                      </div>
                    )}

                    {notificationType === "sms" && (
                      <div className="text-sm">
                        <p className="font-medium text-xs text-muted-foreground mb-1">SMS to: [Member Phone]</p>
                        <p>Dhansamuh: Your SMS notification content will appear here...</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6">
                    <h3 className="text-sm font-medium mb-2">Estimated Reach</h3>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded-md">~450 Members</span>
                      <span className="text-muted-foreground">will receive this notification</span>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end gap-3">
                    <button className="px-4 py-2 border border-input rounded-md text-sm hover:bg-muted transition-colors">
                      Save Draft
                    </button>
                    <button className="px-4 py-2 bg-primary text-white rounded-md text-sm hover:bg-primary/90 transition-colors flex items-center gap-2">
                      <Send size={16} />
                      <span>Send Notification</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedTab === "history" && (
            <div className="animate-fade-in">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">ID</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Type</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Subject/Title</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Date</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Recipients</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: "NOT-1291", type: "Email", subject: "May Payment Reminder", date: "May 15, 2023", recipients: "256", status: "Sent", metrics: "42% open rate" },
                      { id: "NOT-1292", type: "Push", subject: "New Committee Announcement", date: "May 12, 2023", recipients: "450", status: "Sent", metrics: "18% click rate" },
                      { id: "NOT-1293", type: "SMS", subject: "Payment Due Today", date: "May 10, 2023", recipients: "124", status: "Sent", metrics: "98% delivered" },
                      { id: "NOT-1294", type: "Email", subject: "Account Statement - April 2023", date: "May 5, 2023", recipients: "354", status: "Sent", metrics: "38% open rate" },
                      { id: "NOT-1295", type: "Push", subject: "App Update Available", date: "May 1, 2023", recipients: "450", status: "Sent", metrics: "22% click rate" },
                    ].map((notification, i) => (
                      <tr key={i} className="border-b border-border hover:bg-muted/20 transition-colors">
                        <td className="py-3 px-4 text-sm font-medium">{notification.id}</td>
                        <td className="py-3 px-4 text-sm">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            notification.type === "Email" 
                              ? "bg-blue-100 text-blue-800" 
                              : notification.type === "Push"
                              ? "bg-purple-100 text-purple-800"
                              : "bg-green-100 text-green-800"
                          }`}>
                            {notification.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm">{notification.subject}</td>
                        <td className="py-3 px-4 text-sm">{notification.date}</td>
                        <td className="py-3 px-4 text-sm">{notification.recipients}</td>
                        <td className="py-3 px-4 text-sm">
                          <div className="flex items-center gap-1">
                            <CheckCircle size={14} className="text-green-500" />
                            <span>{notification.status}</span>
                            <span className="ml-1 text-xs text-muted-foreground">({notification.metrics})</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <div className="flex gap-2">
                            <button className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors">
                              View
                            </button>
                            <button className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded hover:bg-muted/80 transition-colors">
                              Duplicate
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Notifications;
