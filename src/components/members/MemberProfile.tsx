
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, MapPin, Calendar, FileText, Edit, Activity } from "lucide-react";
import { fetchMemberById } from "@/api/members";

interface MemberProfileProps {
  memberId?: string;
}

export const MemberProfile: React.FC<MemberProfileProps> = ({ memberId }) => {
  const { data: member, isLoading, error } = useQuery({
    queryKey: ["member", memberId],
    queryFn: () => fetchMemberById(memberId || ""),
    enabled: !!memberId,
  });

  if (isLoading) {
    return <div className="flex justify-center items-center h-64">Loading member data...</div>;
  }

  if (error || !member) {
    return (
      <div className="flex flex-col justify-center items-center h-64">
        <p className="text-destructive mb-4">Failed to load member data</p>
        <Button variant="outline">Go Back</Button>
      </div>
    );
  }


  // Helper function to get badge variant based on status
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "pending":
        return "secondary";
      case "inactive":
        return "outline";
      default:
        return "default";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Member Profile</h1>
        <Button className="flex items-center gap-2">
          <Edit size={16} />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Summary Card */}
        <Card className="md:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <div className="bg-primary text-white w-full h-full rounded-full flex items-center justify-center text-2xl font-bold">
                  {member.firstName?.charAt(0)}{member.lastName?.charAt(0)}
                </div>
              </Avatar>
              <h2 className="text-2xl font-bold">{member.firstName} {member.lastName}</h2>
              <p className="text-muted-foreground">{member.role || "Member"}</p>
              
              <Badge 
                className="mt-2" 
                variant={getStatusVariant(member.status)}
              >
                {member.status}
              </Badge>
              
              <Separator className="my-4" />
              
              <div className="space-y-2 w-full text-left">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Member ID: {member.id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{member.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{member.phone || "Not provided"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Joined: {new Date(member.joinDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Information */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Member Information</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="personal">
              <TabsList className="mb-4">
                <TabsTrigger value="personal">Personal Details</TabsTrigger>
                <TabsTrigger value="membership">Membership</TabsTrigger>
                <TabsTrigger value="activities">Activities</TabsTrigger>
              </TabsList>
              
              <TabsContent value="personal" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p>{member.firstName} {member.lastName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p>{member.email}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p>{member.phone || "Not provided"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p>{member.address || "Not provided"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">City</p>
                    <p>{member.city || "Not provided"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">State</p>
                    <p>{member.state || "Not provided"}</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="membership" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Member Type</p>
                    <p>{member.memberType || "Regular"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge 
                      variant={getStatusVariant(member.status)}
                    >
                      {member.status}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Join Date</p>
                    <p>{new Date(member.joinDate).toLocaleDateString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Committees</p>
                    <div className="flex flex-wrap gap-2">
                      {member.committees?.length ? 
                        member.committees.map((committee, index) => (
                          <Badge key={index} variant="outline">{committee}</Badge>
                        )) : 
                        "None"
                      }
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="activities" className="space-y-4">
                {member.activities?.length ? (
                  <div className="space-y-4">
                    {member.activities.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
                        <Activity className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">{activity.title}</p>
                          <p className="text-sm text-muted-foreground">{activity.date}</p>
                          <p className="text-sm mt-1">{activity.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No recent activities recorded</p>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
