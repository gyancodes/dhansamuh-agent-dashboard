export type KycStatus = "verified" | "pending" | "unverified" | "rejected";

export interface UserKycDetails {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  kycStatus: KycStatus;
  kycSubmissionDate?: string;
  kycVerificationDate?: string;
  documents?: {
    type: string;
    status: "verified" | "pending" | "rejected";
    submissionDate: string;
  }[];
}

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
  kycStatus?: KycStatus;
}

