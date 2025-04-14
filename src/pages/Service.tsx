import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { TicketStats } from "@/components/service/TicketStats";
import { TicketList } from "@/components/service/TicketList";
import { TicketDetail } from "@/components/service/TicketDetail";
import { TicketType } from "@/types/ticket";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { addTicketComment, fetchTicketById, fetchTickets, fetchTicketStats, updateTicket } from "@/api/tickets";
import { toast } from "sonner";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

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
      <div className="min-h-screen bg-gradient-to-b from-background to-background/50">
        <div className="max-w-[1600px] mx-auto">
          {/* Header Section */}
          <div className="flex flex-col gap-2 mb-8">
            <div className="flex items-center justify-between">
              {/* <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary/80 to-primary bg-clip-text text-transparent">
                  Customer Support
                </h1>
                <p className="text-muted-foreground mt-1">
                  Manage support tickets and respond to customer inquiries
                </p>
              </div> */}
              
              {/* Search Bar - You'll need to implement the search functionality */}
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search tickets..." 
                  className="pl-9 bg-background/50 border-muted"
                />
              </div>
            </div>
          </div>

          {/* Stats Cards with Glass Effect */}
          <div className="mb-8">
            <TicketStats 
              stats={ticketStats} 
              isLoading={isLoadingStats} 
            />
          </div>

          {/* Main Content with Glass Effect */}
          <div className="glass-panel rounded-xl p-6">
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
        </div>
      </div>
    </AppLayout>
  );
};

export default Service;
