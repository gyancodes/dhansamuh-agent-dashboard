import { TicketStatsType, TicketType, TicketComment } from "../types/ticket";

// Mock data for tickets
const MOCK_TICKETS: TicketType[] = [
  {
    id: "ticket-001",
    title: "Cannot access my committee details",
    description: "When I try to view my committee details, I get an error message saying 'Access denied'.",
    status: "Open",
    priority: "High",
    category: "Bug",
    createdBy: "Raj Mehta",
    createdAt: "2023-05-15T10:30:00Z",
    updatedAt: "2023-05-15T10:30:00Z",
    comments: [
      {
        id: "comment-001",
        ticketId: "ticket-001",
        message: "I've tried logging out and back in but the issue persists.",
        createdBy: "Raj Mehta",
        createdAt: "2023-05-15T10:45:00Z",
        isStaff: false,
      }
    ]
  },
  {
    id: "ticket-002",
    title: "Need help with payment withdrawal",
    description: "I submitted a withdrawal request 5 days ago but haven't received the funds yet.",
    status: "In Progress",
    priority: "Medium",
    category: "Billing",
    createdBy: "Priya Sharma",
    createdAt: "2023-05-12T14:20:00Z",
    updatedAt: "2023-05-14T09:15:00Z",
    assignedTo: "Admin User",
    comments: [
      {
        id: "comment-002",
        ticketId: "ticket-002",
        message: "Could you please check the status of my withdrawal?",
        createdBy: "Priya Sharma",
        createdAt: "2023-05-12T14:30:00Z",
        isStaff: false,
      },
      {
        id: "comment-003",
        ticketId: "ticket-002",
        message: "We're looking into this issue. The delay might be due to bank processing time.",
        createdBy: "Admin User",
        createdAt: "2023-05-14T09:15:00Z",
        isStaff: true,
      }
    ]
  },
  {
    id: "ticket-003",
    title: "Feature request: Add notification preferences",
    description: "It would be helpful to be able to customize which notifications we receive.",
    status: "Open",
    priority: "Low",
    category: "Feature Request",
    createdBy: "Amit Patel",
    createdAt: "2023-05-10T11:00:00Z",
    updatedAt: "2023-05-10T11:00:00Z",
  },
  {
    id: "ticket-004",
    title: "Unable to update profile picture",
    description: "When I try to upload a new profile picture, it gives an error about file size limits.",
    status: "Resolved",
    priority: "Medium",
    category: "Bug",
    createdBy: "Neha Gupta",
    createdAt: "2023-05-08T16:45:00Z",
    updatedAt: "2023-05-09T13:20:00Z",
    assignedTo: "Admin User",
    comments: [
      {
        id: "comment-004",
        ticketId: "ticket-004",
        message: "What is the maximum file size allowed?",
        createdBy: "Neha Gupta",
        createdAt: "2023-05-08T17:10:00Z",
        isStaff: false,
      },
      {
        id: "comment-005",
        ticketId: "ticket-004",
        message: "The maximum file size is 2MB. We've adjusted the error message to make this clearer.",
        createdBy: "Admin User",
        createdAt: "2023-05-09T10:30:00Z",
        isStaff: true,
      },
      {
        id: "comment-006",
        ticketId: "ticket-004",
        message: "Thank you, I was able to resize and upload my picture successfully.",
        createdBy: "Neha Gupta",
        createdAt: "2023-05-09T13:15:00Z",
        isStaff: false,
      }
    ]
  },
  {
    id: "ticket-005",
    title: "App crashes on startup",
    description: "After the latest update, the mobile app crashes immediately when I open it.",
    status: "Open",
    priority: "Urgent",
    category: "Bug",
    createdBy: "Vikram Singh",
    createdAt: "2023-05-16T08:00:00Z",
    updatedAt: "2023-05-16T08:00:00Z",
  }
];

// Get all tickets
export const fetchTickets = async (): Promise<TicketType[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_TICKETS);
    }, 800);
  });
};

// Get ticket by ID
export const fetchTicketById = async (id: string): Promise<TicketType | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const ticket = MOCK_TICKETS.find((t) => t.id === id);
      resolve(ticket);
    }, 500);
  });
};

// Update ticket
export const updateTicket = async (
  ticketId: string,
  updates: Partial<TicketType>
): Promise<TicketType> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const ticketIndex = MOCK_TICKETS.findIndex((t) => t.id === ticketId);
      if (ticketIndex >= 0) {
        const updatedTicket = {
          ...MOCK_TICKETS[ticketIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        MOCK_TICKETS[ticketIndex] = updatedTicket;
        resolve(updatedTicket);
      } else {
        throw new Error("Ticket not found");
      }
    }, 500);
  });
};

// Add comment to ticket
export const addTicketComment = async (
  ticketId: string,
  message: string,
  isStaff: boolean = true
): Promise<TicketComment> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const ticketIndex = MOCK_TICKETS.findIndex((t) => t.id === ticketId);
      if (ticketIndex >= 0) {
        const newComment = {
          id: `comment-${Date.now()}`,
          ticketId,
          message,
          createdBy: isStaff ? "Admin User" : MOCK_TICKETS[ticketIndex].createdBy,
          createdAt: new Date().toISOString(),
          isStaff,
        };
        
        if (!MOCK_TICKETS[ticketIndex].comments) {
          MOCK_TICKETS[ticketIndex].comments = [];
        }
        
        MOCK_TICKETS[ticketIndex].comments?.push(newComment);
        MOCK_TICKETS[ticketIndex].updatedAt = new Date().toISOString();
        
        resolve(newComment);
      } else {
        throw new Error("Ticket not found");
      }
    }, 500);
  });
};

// Get ticket stats
export const fetchTicketStats = async (): Promise<TicketStatsType> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const stats = {
        open: MOCK_TICKETS.filter(t => t.status === "Open").length,
        inProgress: MOCK_TICKETS.filter(t => t.status === "In Progress").length,
        resolved: MOCK_TICKETS.filter(t => t.status === "Resolved").length,
        closed: MOCK_TICKETS.filter(t => t.status === "Closed").length,
        urgent: MOCK_TICKETS.filter(t => t.priority === "Urgent").length,
      };
      resolve(stats);
    }, 300);
  });
};
