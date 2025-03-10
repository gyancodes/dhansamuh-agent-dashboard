
export interface PaymentType {
    id: string;
    memberId: string;
    memberName: string;
    committeeId: string;
    committeeName: string;
    amount: string;
    status: "Pending" | "Approved" | "Rejected" | "Processed";
    type: "Withdrawal" | "Deposit" | "Refund";
    requestDate: string;
    processDate?: string;
    notes?: string;
    reason?: string;
  }
  
  export interface PaymentStatsType {
    totalWithdrawals: string;
    totalDeposits: string;
    pendingRequests: string;
    withdrawalsChange: number;
    depositsChange: number;
    pendingChange: number;
  }