export interface TicketType {
    id: string;
    title: string;
    description: string;
    status: "Open" | "In Progress" | "Resolved" | "Closed";
    priority: "Low" | "Medium" | "High" | "Urgent";
    category: "Bug" | "Feature Request" | "Account" | "Billing" | "General";
    createdBy: string;
    createdAt: string;
    updatedAt: string;
    assignedTo?: string;
    comments?: TicketComment[];
  }
  
  export interface TicketComment {
    id: string;
    ticketId: string;
    message: string;
    createdBy: string;
    createdAt: string;
    isStaff: boolean;
  }
  
  export interface TicketStatsType {
    open: number;
    inProgress: number;
    resolved: number;
    closed: number;
    urgent: number;
  }
  