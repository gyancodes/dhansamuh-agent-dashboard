import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { TicketList } from "@/components/service/TicketList";
import { TicketDetail } from "@/components/service/TicketDetail";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { addTicketComment, fetchTicketById, fetchTickets, updateTicket } from "@/api/tickets";
import { Search, Filter, Plus, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Service = () => {
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: tickets = [], isLoading: isLoadingTickets } = useQuery({
    queryKey: ["tickets"],
    queryFn: fetchTickets
  });

  const { data: selectedTicket, isLoading: isLoadingTicketDetail } = useQuery({
    queryKey: ["ticket", selectedTicketId],
    queryFn: () => selectedTicketId ? fetchTicketById(selectedTicketId) : null,
    enabled: !!selectedTicketId
  });

  return (
    <AppLayout>
      <div className="flex flex-col md:flex-row h-[calc(100vh-4rem)] bg-background">
        {/* Ticket List Section */}
        <aside 
          className={`
            w-full md:w-[380px] lg:w-[420px] 
            border-r border-border
            ${selectedTicketId ? 'hidden md:block' : 'block'}
          `}
        >
          <div className="sticky top-0 z-20 bg-background p-4 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-semibold tracking-tight">Support Tickets</h1>
              <Button size="sm" className="whitespace-nowrap">
                <Plus className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">New Ticket</span>
                <span className="sm:hidden">New</span>
              </Button>
            </div>
            
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  placeholder="Search tickets..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="shrink-0">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="h-[calc(100vh-10rem)] overflow-y-auto">
            <TicketList
              tickets={tickets}
              isLoading={isLoadingTickets}
              selectedTicketId={selectedTicketId}
              onSelectTicket={(ticket) => setSelectedTicketId(ticket.id)}
            />
          </div>
        </aside>

        {/* Ticket Details Section */}
        <main 
          className={`
            flex-1 flex flex-col min-w-0
            ${!selectedTicketId ? 'hidden md:flex' : 'flex'}
          `}
        >
          {selectedTicketId ? (
            <>
              <div className="sticky top-0 z-10 bg-background border-b border-border p-4 flex items-center gap-3">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="md:hidden"
                  onClick={() => setSelectedTicketId(null)}
                  aria-label="Back to ticket list"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h2 className="text-lg font-semibold">#{selectedTicket?.id}</h2>
                  <p className="text-sm text-muted-foreground">{selectedTicket?.title}</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <TicketDetail
                  onBack={() => setSelectedTicketId(null)}
                  ticket={selectedTicket}
                  isLoading={isLoadingTicketDetail}
                  onUpdateStatus={async (status) => {
                    if (selectedTicketId) {
                      await updateTicket(selectedTicketId, { status: status as "Open" | "In Progress" | "Resolved" | "Closed" });
                      queryClient.invalidateQueries({ queryKey: ["tickets"] });
                    }
                  }}
                  onAddComment={async (message) => {
                    if (selectedTicketId) {
                      await addTicketComment(selectedTicketId, message);
                      queryClient.invalidateQueries({ queryKey: ["ticket", selectedTicketId] });
                    }
                  }}
                />
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full p-4">
              <div className="text-center space-y-2">
                <h3 className="text-lg font-medium">No Ticket Selected</h3>
                <p className="text-sm text-muted-foreground">Select a ticket from the list to view details</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </AppLayout>
  );
};

export default Service;
