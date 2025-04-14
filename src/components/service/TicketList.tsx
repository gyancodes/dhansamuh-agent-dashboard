import React from "react";
import { TicketType } from "@/types/ticket";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

interface TicketListProps {
  tickets: TicketType[];
  isLoading: boolean;
  selectedTicketId: string | null;
  onSelectTicket: (ticket: TicketType) => void;
}

export const TicketList: React.FC<TicketListProps> = ({
  tickets,
  isLoading,
  selectedTicketId,
  onSelectTicket,
}) => {
  const getStatusColor = (status: string) => {
    const colors = {
      Open: "bg-blue-500/10 text-blue-500",
      "In Progress": "bg-yellow-500/10 text-yellow-500",
      Resolved: "bg-green-500/10 text-green-500",
      Closed: "bg-gray-500/10 text-gray-500",
    };
    return colors[status as keyof typeof colors] || colors.Open;
  };

  if (isLoading) {
    return (
      <div className="space-y-2 p-2 sm:p-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-24 sm:h-20 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2 p-2 sm:p-4">
      {tickets.map((ticket) => (
        <div
          key={ticket.id}
          className={`
            p-3 sm:p-4 rounded-lg border cursor-pointer transition-all
            ${
              selectedTicketId === ticket.id
                ? "border-primary bg-primary/5"
                : "border-border bg-card hover:border-primary/50"
            }
          `}
          onClick={() => onSelectTicket(ticket)}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
            <h3 className="font-medium line-clamp-1 flex-1">{ticket.title}</h3>
            <Badge 
              variant="secondary" 
              className={`${getStatusColor(ticket.status)} whitespace-nowrap text-xs`}
            >
              {ticket.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {ticket.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center">
              <span className="w-2 h-2 rounded-full bg-primary/50 mr-2"></span>
              {ticket.createdBy}
            </span>
            <span className="ml-auto">
              {format(new Date(ticket.createdAt), "MMM d, yyyy")}
            </span>
          </div>
        </div>
      ))}
      {tickets.length === 0 && (
        <div className="flex items-center justify-center h-40 text-muted-foreground">
          No tickets found
        </div>
      )}
    </div>
  );
};
