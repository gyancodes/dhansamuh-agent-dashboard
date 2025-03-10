export interface CommitteeRequestType {
    id: string;
    userId: string;
    userName: string;
    userEmail: string;
    committeeId: string;
    committeeName: string;
    status: "pending" | "approved" | "rejected";
    requestDate: string;
    responseDate?: string;
    message?: string;
    reviewedBy?: string;
  }
  