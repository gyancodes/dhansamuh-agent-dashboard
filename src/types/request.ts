export type KycStatus = "verified" | "pending" | "unverified" | "rejected";

export interface CommitteeRequestType {
  id: string;
  user_id: string;
  committee_id: string;
  join_status: string;
  requested_at: string;
  request_id: string;
  users: {
    id: string;
    full_name: string;
    email: string;
    kyc_status: string;
  };
  committee: {
    id: string;
    committee_name: string;
    committee_code: string;
  };
}

export interface UserKycDetails {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  kycStatus: string;
}

