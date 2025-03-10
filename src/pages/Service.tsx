import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { TicketStats } from "@/components/service/TicketStats";
import { TicketList } from "@/components/service/TicketList";
import { TicketDetail } from "@/components/service/TicketDetail";
import { TicketType } from "@/types/ticket";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { addTicketComment, fetchTicketById, fetchTickets, fetchTicketStats, updateTicket } from "@/api/tickets";
import { toast } from "sonner";

const Service = () => {
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Fetch all tickets
  const { 
    data: tickets = [], 
    isLoading: isLoadingTickets 
  } = useQuery({
    queryKey: ["tickets"],
    queryFn: fetchTickets
  });

  // Fetch ticket stats
  const { 
    data: ticketStats = { open: 0, inProgress: 0, resolved: 0, closed: 0, urgent: 0 },
    isLoading: isLoadingStats
  } = useQuery({
    queryKey: ["ticketStats"],
    queryFn: fetchTicketStats
  });

  // Fetch selected ticket details
  const { 
    data: selectedTicket,
    isLoading: isLoadingTicketDetail
  } = useQuery({
    queryKey: ["ticket", selectedTicketId],
    queryFn: () => selectedTicketId ? fetchTicketById(selectedTicketId) : null,
    enabled: !!selectedTicketId
  });

  const handleSelectTicket = (ticket: TicketType) => {
    setSelectedTicketId(ticket.id);
  };

  const handleBackToList = () => {
    setSelectedTicketId(null);
  };

  const handleUpdateStatus = async (ticketId: string, status: TicketType["status"]) => {
    try {
      await updateTicket(ticketId, { status });
      
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      queryClient.invalidateQueries({ queryKey: ["ticket", ticketId] });
      queryClient.invalidateQueries({ queryKey: ["ticketStats"] });
      
      toast.success(`Ticket status updated to ${status}`);
    } catch (error) {
      toast.error("Failed to update ticket status");
      console.error(error);
    }
  };

  const handleAddComment = async (ticketId: string, message: string) => {
    try {
      await addTicketComment(ticketId, message, true);
      
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["ticket", ticketId] });
      
      toast.success("Comment added successfully");
    } catch (error) {
      toast.error("Failed to add comment");
      console.error(error);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Customer Support</h1>
          <p className="text-muted-foreground">
            Manage support tickets and respond to customer inquiries
          </p>
        </div>

        <TicketStats stats={ticketStats} isLoading={isLoadingStats} />

        {selectedTicketId && selectedTicket ? (
          <TicketDetail 
            ticket={selectedTicket} 
            isLoading={isLoadingTicketDetail}
            onBack={handleBackToList}
            onUpdateStatus={handleUpdateStatus}
            onAddComment={handleAddComment}
          />
        ) : (
          <TicketList 
            tickets={tickets} 
            isLoading={isLoadingTickets}
            onSelectTicket={handleSelectTicket} 
          />
        )}
      </div>
    </AppLayout>
  );
};

export default Service;
