
import { TransactionType, TransactionStatsType } from "@/types/transaction";

// Mock transactions data (this would be replaced with Supabase calls)
const mockTransactions: TransactionType[] = [
  { 
    id: "TR-98761", 
    description: "Monthly Collection", 
    date: "2023-05-15", 
    memberName: "Rajesh Kumar", 
    memberId: "MEM-001",
    committeeName: "Diwali Savings", 
    committeeId: "COM-001",
    amount: "₹25,000", 
    type: "collection",
    status: "Completed" 
  },
  { 
    id: "TR-98762", 
    description: "Disbursement", 
    date: "2023-05-12", 
    memberName: "Priya Singh", 
    memberId: "MEM-002",
    committeeName: "Home Fund", 
    committeeId: "COM-002",
    amount: "₹50,000", 
    type: "disbursement",
    status: "Completed" 
  },
  { 
    id: "TR-98763", 
    description: "Late Payment Fee", 
    date: "2023-05-10", 
    memberName: "Amit Sharma", 
    memberId: "MEM-003",
    committeeName: "Education Fund", 
    committeeId: "COM-003",
    amount: "₹500", 
    type: "fee",
    status: "Completed" 
  },
  { 
    id: "TR-98764", 
    description: "Monthly Collection", 
    date: "2023-05-08", 
    memberName: "Neha Patel", 
    memberId: "MEM-004",
    committeeName: "Wedding Savings", 
    committeeId: "COM-004",
    amount: "₹30,000", 
    type: "collection",
    status: "Pending" 
  },
  { 
    id: "TR-98765", 
    description: "Registration Fee", 
    date: "2023-05-05", 
    memberName: "Vikram Malhotra", 
    memberId: "MEM-005",
    committeeName: "Festival Fund", 
    committeeId: "COM-005",
    amount: "₹1,000", 
    type: "fee",
    status: "Completed" 
  },
  { 
    id: "TR-98766", 
    description: "Monthly Disbursement", 
    date: "2023-05-02", 
    memberName: "Sunita Verma", 
    memberId: "MEM-006",
    committeeName: "Home Fund", 
    committeeId: "COM-002",
    amount: "₹45,000", 
    type: "disbursement",
    status: "Failed" 
  },
  { 
    id: "TR-98767", 
    description: "Monthly Collection", 
    date: "2023-04-28", 
    memberName: "Ravi Gupta", 
    memberId: "MEM-007",
    committeeName: "Diwali Savings", 
    committeeId: "COM-001",
    amount: "₹25,000", 
    type: "collection",
    status: "Completed" 
  },
  { 
    id: "TR-98768", 
    description: "Processing Fee", 
    date: "2023-04-25", 
    memberName: "Meena Reddy", 
    memberId: "MEM-008",
    committeeName: "Education Fund", 
    committeeId: "COM-003",
    amount: "₹750", 
    type: "fee",
    status: "Completed" 
  },
];

// Mock stats data
const mockTransactionStats: TransactionStatsType = {
  totalAmount: "₹12,45,600",
  collectionsAmount: "₹8,25,400",
  disbursementsAmount: "₹4,20,200",
  pendingAmount: "₹56,200",
  collectionsChange: 12,
  disbursementsChange: 8,
  pendingChange: -5
};

// Function to fetch all transactions
export const fetchTransactions = async (type: string = "all"): Promise<TransactionType[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (type === "all") {
    return mockTransactions;
  } else {
    return mockTransactions.filter(tx => tx.type === type);
  }
};

// Function to fetch transaction stats
export const fetchTransactionStats = async (): Promise<TransactionStatsType> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return mockTransactionStats;
};

// This function would get a specific transaction by ID
export const fetchTransactionById = async (id: string): Promise<TransactionType | undefined> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return mockTransactions.find(tx => tx.id === id);
};
