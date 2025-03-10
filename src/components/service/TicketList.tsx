import React, { useState } from "react";
import { TicketType } from "@/types/ticket";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Filter, AlertTriangle, Clock, CheckCircle, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface TicketListProps {
  tickets: TicketType[];
  isLoading?: boolean;
  onSelectTicket: (ticket: TicketType) => void;
}

export const TicketList: React.FC<TicketListProps> = ({ 
  tickets, 
  isLoading = false,
  onSelectTicket
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredTickets = tickets.filter(ticket => {
    // First apply tab filter
    if (activeTab !== "all" && ticket.status.toLowerCase().replace(/\s+/g, "") !== activeTab) {
      return false;
    }
    
    // Then apply search filter
    return (
      ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.createdBy.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getStatusIcon = (status: TicketType["status"]) => {
    switch (status) {
      case "Open":
        return <AlertTriangle className="size-4 text-blue-500" />;
      case "In Progress":
        return <Clock className="size-4 text-yellow-500" />;
      case "Resolved":
        return <CheckCircle className="size-4 text-green-500" />;
      case "Closed":
        return <XCircle className="size-4 text-gray-500" />;
      default:
        return null;
    }
  };

  const getPriorityColor = (priority: TicketType["priority"]) => {
    switch (priority) {
      case "Low":
        return "bg-blue-100 text-blue-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "High":
        return "bg-orange-100 text-orange-800";
      case "Urgent":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading) {
    return <div className="space-y-4">
      {[1, 2, 3].map(i => (
        <div key={i} className="p-4 border rounded-lg animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      ))}
    </div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search tickets..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
          <span className="sr-only">Filter</span>
        </Button>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="inprogress">In Progress</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-2">
        {filteredTickets.length === 0 ? (
          <div className="text-center p-8 text-muted-foreground">
            No tickets found matching your criteria
          </div>
        ) : (
          filteredTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="p-4 border rounded-lg hover:border-primary/50 cursor-pointer transition-all hover:shadow-sm"
              onClick={() => onSelectTicket(ticket)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getStatusIcon(ticket.status)}
                  <h3 className="font-medium">{ticket.title}</h3>
                </div>
                <Badge variant="outline" className={cn("text-xs", getPriorityColor(ticket.priority))}>
                  {ticket.priority}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground mb-2 line-clamp-2">
                {ticket.description}
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>By: {ticket.createdBy}</span>
                <span>
                  {format(new Date(ticket.createdAt), "MMM d, yyyy")}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
