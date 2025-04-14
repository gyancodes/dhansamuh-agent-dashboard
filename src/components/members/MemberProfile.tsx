
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  FileText,
  Edit,
  Activity,
  Building,
  CreditCard,
  Users,
  Shield
} from "lucide-react";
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
    return (
      <div className="flex justify-center items-center h-64">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="flex flex-col justify-center items-center h-64">
        <p className="text-destructive mb-4">Failed to load member data</p>
        <Button variant="outline">Go Back</Button>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-emerald-500/10 text-emerald-500";
      case "inactive":
        return "bg-gray-500/10 text-gray-500";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500";
      default:
        return "bg-gray-500/10 text-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Member Profile</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Mail size={16} />
            Contact
          </Button>
          <Button className="flex items-center gap-2">
            <Edit size={16} />
            Edit Profile
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                  {member.firstName?.charAt(0)}{member.lastName?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold">{member.firstName} {member.lastName}</h2>
              <p className="text-muted-foreground">{member.role || "Member"}</p>
              
              <span className={`px-3 py-1 rounded-full text-sm mt-2 ${getStatusColor(member.status)}`}>
                {member.status}
              </span>
              
              <Separator className="my-6" />
              
              <div className="space-y-4 w-full text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{member.phone || "Not provided"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Calendar className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Member Since</p>
                    <p className="font-medium">{new Date(member.joinDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardContent className="pt-6">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start mb-6">
                <TabsTrigger value="overview" className="flex items-center gap-2">
                  <User size={16} />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="committees" className="flex items-center gap-2">
                  <Users size={16} />
                  Committees
                </TabsTrigger>
                <TabsTrigger value="activities" className="flex items-center gap-2">
                  <Activity size={16} />
                  Activities
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Building size={18} />
                        Address Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p>{member.address || "Not provided"}</p>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <p className="text-sm text-muted-foreground">City</p>
                          <p>{member.city || "Not provided"}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">State</p>
                          <p>{member.state || "Not provided"}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Shield size={18} />
                        Account Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Member ID</p>
                        <p className="font-medium">{member.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Role</p>
                        <p className="font-medium">{member.role || "Regular Member"}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="committees">
                <div className="space-y-4">
                  {member.committees?.length ? (
                    member.committees.map((committee, index) => (
                      <Card key={index}>
                        <CardContent className="flex items-center justify-between p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-primary/10">
                              <Users className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{committee}</p>
                              <p className="text-sm text-muted-foreground">Active Member</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">View Details</Button>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      Not a member of any committees
                    </div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="activities">
                <div className="space-y-4">
                  {member.activities?.length ? (
                    member.activities.map((activity, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="p-2 rounded-full bg-primary/10 mt-1">
                              <Activity className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{activity.title}</p>
                              <p className="text-sm text-muted-foreground">{activity.date}</p>
                              <p className="text-sm mt-1">{activity.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      No recent activities recorded
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
