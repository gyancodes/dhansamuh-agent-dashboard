import { PaymentType, PaymentStatsType } from "@/types/payment";

// Mock payments data (this would be replaced with Supabase calls)
const mockPayments: PaymentType[] = [
  {
    id: "PAY-001",
    memberId: "MEM-001",
    memberName: "Rajesh Kumar",
    committeeId: "COM-001",
    committeeName: "Diwali Savings",
    amount: "₹20,000",
    status: "Pending",
    type: "Withdrawal",
    requestDate: "2023-06-10",
    notes: "Need funds for medical emergency"
  },
  {
    id: "PAY-002",
    memberId: "MEM-003",
    memberName: "Amit Sharma",
    committeeId: "COM-002",
    committeeName: "Home Fund",
    amount: "₹35,000",
    status: "Approved",
    type: "Withdrawal",
    requestDate: "2023-06-08",
    processDate: "2023-06-09",
    notes: "Home renovation"
  },
  {
    id: "PAY-003",
    memberId: "MEM-002",
    memberName: "Priya Singh",
    committeeId: "COM-003",
    committeeName: "Education Fund",
    amount: "₹15,000",
    status: "Processed",
    type: "Withdrawal",
    requestDate: "2023-06-05",
    processDate: "2023-06-07"
  },
  {
    id: "PAY-004",
    memberId: "MEM-005",
    memberName: "Vikram Malhotra",
    committeeId: "COM-001",
    committeeName: "Diwali Savings",
    amount: "₹10,000",
    status: "Rejected",
    type: "Withdrawal",
    requestDate: "2023-06-04",
    processDate: "2023-06-06",
    notes: "Insufficient committee balance"
  },
  {
    id: "PAY-005",
    memberId: "MEM-004",
    memberName: "Neha Patel",
    committeeId: "COM-004",
    committeeName: "Wedding Savings",
    amount: "₹25,000",
    status: "Pending",
    type: "Deposit",
    requestDate: "2023-06-03"
  },
  {
    id: "PAY-006",
    memberId: "MEM-007",
    memberName: "Ravi Gupta",
    committeeId: "COM-002",
    committeeName: "Home Fund",
    amount: "₹30,000",
    status: "Processed",
    type: "Deposit",
    requestDate: "2023-06-01",
    processDate: "2023-06-02"
  },
  {
    id: "PAY-007",
    memberId: "MEM-006",
    memberName: "Sunita Verma",
    committeeId: "COM-003",
    committeeName: "Education Fund",
    amount: "₹5,000",
    status: "Processed",
    type: "Refund",
    requestDate: "2023-05-30",
    processDate: "2023-05-31",
    notes: "Overpayment refund"
  }
];

// Mock stats data
const mockPaymentStats: PaymentStatsType = {
  totalWithdrawals: "₹75,000",
  totalDeposits: "₹55,000",
  pendingRequests: "₹45,000",
  withdrawalsChange: 15,
  depositsChange: 8,
  pendingChange: -3
};

// Function to fetch all payments
export const fetchPayments = async (type: string = "all"): Promise<PaymentType[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (type === "all") {
    return mockPayments;
  } else {
    return mockPayments.filter(payment => payment.type.toLowerCase() === type.toLowerCase());
  }
};

// Function to fetch payment stats
export const fetchPaymentStats = async (): Promise<PaymentStatsType> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return mockPaymentStats;
};

// This function would get a specific payment by ID
export const fetchPaymentById = async (id: string): Promise<PaymentType | undefined> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return mockPayments.find(payment => payment.id === id);
};
