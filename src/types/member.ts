
export interface MemberActivity {
  title: string;
  date: string;
  description?: string;
}

export interface MemberType {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  status: "active" | "pending" | "inactive";
  memberType?: string;
  joinDate: string;
  committees?: string[];
  activities?: MemberActivity[];
  role?: string;
}
