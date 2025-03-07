
export interface TransactionType {
  id: string;
  description: string;
  date: string;
  memberId: string;
  memberName: string;
  committeeId: string;
  committeeName: string;
  amount: string;
  type: "collection" | "disbursement" | "fee";
  status: "Completed" | "Pending" | "Failed";
}

export interface TransactionStatsType {
  totalAmount: string;
  collectionsAmount: string;
  disbursementsAmount: string;
  pendingAmount: string;
  collectionsChange: number;
  disbursementsChange: number;
  pendingChange: number;
}
