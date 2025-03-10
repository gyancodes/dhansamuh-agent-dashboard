import { CommitteeRequestType } from "../types/request";

// Mock data for committee join requests
const mockRequests: CommitteeRequestType[] = [
  {
    id: "req-1",
    userId: "user-123",
    userName: "Rahul Sharma",
    userEmail: "rahul.sharma@example.com",
    committeeId: "1",
    committeeName: "Diwali Savings",
    status: "pending",
    requestDate: "2023-10-15T10:30:00Z",
    message: "I would like to join this committee to save for Diwali celebrations."
  },
  {
    id: "req-2",
    userId: "user-456",
    userName: "Priya Patel",
    userEmail: "priya.patel@example.com",
    committeeId: "2",
    committeeName: "Home Fund",
    status: "pending",
    requestDate: "2023-10-14T14:45:00Z",
    message: "Looking to save for home renovations. Can I join this committee?"
  },
  {
    id: "req-3",
    userId: "user-789",
    userName: "Amit Kumar",
    userEmail: "amit.kumar@example.com",
    committeeId: "3",
    committeeName: "Education Fund",
    status: "approved",
    requestDate: "2023-10-10T09:15:00Z",
    responseDate: "2023-10-12T11:20:00Z",
    reviewedBy: "admin-1"
  },
  {
    id: "req-4",
    userId: "user-321",
    userName: "Sunita Verma",
    userEmail: "sunita.verma@example.com",
    committeeId: "1",
    committeeName: "Diwali Savings",
    status: "rejected",
    requestDate: "2023-10-08T16:20:00Z",
    responseDate: "2023-10-11T10:05:00Z",
    message: "I want to save for Diwali and would like to join this committee.",
    reviewedBy: "admin-2"
  },
  {
    id: "req-5",
    userId: "user-654",
    userName: "Vikram Singh",
    userEmail: "vikram.singh@example.com",
    committeeId: "4",
    committeeName: "Wedding Savings",
    status: "pending",
    requestDate: "2023-10-16T08:30:00Z",
    message: "Planning for my sister's wedding next year."
  },
];

// Function to get all requests
export const getAllRequests = async (): Promise<CommitteeRequestType[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  return mockRequests;
};

// Function to get requests by status
export const getRequestsByStatus = async (status: CommitteeRequestType["status"]): Promise<CommitteeRequestType[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  return mockRequests.filter(request => request.status === status);
};

// Function to update request status
export const updateRequestStatus = async (
  requestId: string, 
  status: "approved" | "rejected",
  adminId: string
): Promise<CommitteeRequestType> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  const requestIndex = mockRequests.findIndex(req => req.id === requestId);
  
  if (requestIndex === -1) {
    throw new Error("Request not found");
  }
  
  const updatedRequest = {
    ...mockRequests[requestIndex],
    status,
    responseDate: new Date().toISOString(),
    reviewedBy: adminId
  };
  
  // In a real app, we would update the database here
  mockRequests[requestIndex] = updatedRequest;
  
  return updatedRequest;
};
