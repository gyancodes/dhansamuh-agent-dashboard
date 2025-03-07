
import React from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Edit, Users, Calendar, IndianRupee } from "lucide-react";

type CommitteeStatus = "active" | "pending" | "all";

interface CommitteeListProps {
  status: CommitteeStatus;
}

// This would eventually come from Supabase
const mockCommittees = [
  { 
    id: "1", 
    name: "Diwali Savings", 
    description: "A committee for saving money for Diwali celebrations",
    members: 24, 
    totalAmount: "₹2,40,000", 
    duration: "12 months",
    startDate: "Jan 12, 2023", 
    status: "active",
    image: "/placeholder.svg"
  },
  { 
    id: "2", 
    name: "Home Fund", 
    description: "Save for home improvements and renovations",
    members: 15, 
    totalAmount: "₹5,25,000", 
    duration: "24 months",
    startDate: "Mar 5, 2023", 
    status: "active",
    image: "/placeholder.svg"
  },
  { 
    id: "3", 
    name: "Education Fund", 
    description: "Save for children's education expenses",
    members: 18, 
    totalAmount: "₹1,80,000", 
    duration: "36 months",
    startDate: "Nov 20, 2022", 
    status: "active",
    image: "/placeholder.svg"
  },
  { 
    id: "4", 
    name: "Wedding Savings", 
    description: "A committee to save for wedding expenses",
    members: 12, 
    totalAmount: "₹3,60,000", 
    duration: "18 months",
    startDate: "Feb 8, 2023", 
    status: "pending",
    image: "/placeholder.svg"
  },
  { 
    id: "5", 
    name: "Festival Fund", 
    description: "Save for various festival celebrations throughout the year",
    members: 30, 
    totalAmount: "₹90,000", 
    duration: "12 months",
    startDate: "Apr 15, 2023", 
    status: "pending",
    image: "/placeholder.svg"
  },
];

export const CommitteeList: React.FC<CommitteeListProps> = ({ status }) => {
  const filteredCommittees = status === "all" 
    ? mockCommittees 
    : mockCommittees.filter(committee => committee.status === status);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredCommittees.length === 0 ? (
        <div className="col-span-full text-center py-12">
          <p className="text-muted-foreground">No committees found</p>
        </div>
      ) : (
        filteredCommittees.map((committee) => (
          <Card key={committee.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{committee.name}</CardTitle>
                <Badge variant={committee.status === "active" ? "default" : "outline"}>
                  {committee.status === "active" ? "Active" : "Pending"}
                </Badge>
              </div>
              <CardDescription className="line-clamp-2">{committee.description}</CardDescription>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Users size={16} className="text-muted-foreground" />
                  <span>{committee.members} members</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <IndianRupee size={16} className="text-muted-foreground" />
                  <span>{committee.totalAmount}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-muted-foreground" />
                  <span>{committee.duration}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Eye size={16} className="mr-2" />
                View
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <Edit size={16} className="mr-2" />
                Edit
              </Button>
            </CardFooter>
          </Card>
        ))
      )}
    </div>
  );
};
