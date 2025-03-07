
// This file will eventually connect to Supabase, but for now uses mock data
import { MemberType } from "@/types/member";

// Mock data for development until Supabase is integrated
const mockMembers: MemberType[] = [
  {
    id: "1",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street",
    city: "Anytown",
    state: "CA",
    status: "active",
    memberType: "Regular",
    joinDate: "2022-05-15",
    committees: ["Finance", "Events"],
    activities: [
      {
        title: "Annual Meeting",
        date: "2023-06-12",
        description: "Attended the annual general meeting"
      },
      {
        title: "Volunteer Work",
        date: "2023-04-22",
        description: "Participated in community cleanup event"
      }
    ]
  },
  {
    id: "2",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    phone: "+1 (555) 987-6543",
    address: "456 Oak Avenue",
    city: "Somewhere",
    state: "NY",
    status: "active",
    memberType: "Premium",
    joinDate: "2021-11-03",
    committees: ["Outreach"],
    activities: [
      {
        title: "Fundraising Event",
        date: "2023-07-18",
        description: "Organized fundraiser that raised $5,000"
      }
    ]
  },
  {
    id: "3",
    firstName: "Robert",
    lastName: "Johnson",
    email: "robert.johnson@example.com",
    phone: "+1 (555) 246-8101",
    address: "789 Pine Road",
    city: "Elsewhere",
    state: "TX",
    status: "pending",
    memberType: "Regular",
    joinDate: "2023-01-22"
  }
];

export const fetchMembers = async (): Promise<MemberType[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  return mockMembers;
};

export const fetchMemberById = async (id: string): Promise<MemberType | undefined> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  return mockMembers.find(member => member.id === id);
};

// Future implementation for Supabase
// export const fetchMembers = async (): Promise<MemberType[]> => {
//   const { data, error } = await supabase.from('members').select('*');
//   if (error) throw error;
//   return data;
// };
// 
// export const fetchMemberById = async (id: string): Promise<MemberType | undefined> => {
//   const { data, error } = await supabase.from('members').select('*').eq('id', id).single();
//   if (error) throw error;
//   return data;
// };
