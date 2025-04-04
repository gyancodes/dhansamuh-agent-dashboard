import React, { useState, useEffect, useRef } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  IndianRupee,
  Users,
  Clock,
  BadgeIndianRupee,
  Percent,
  ArrowLeft,
} from "lucide-react";
import { Committee } from "@/types/committee";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import supabase from "@/lib/supabase";
import { RealtimeChannel } from '@supabase/supabase-js';
import { useNavigate, useParams } from "react-router-dom";

interface CommitteeMember {
  id: string;
  user_id: string;
  committee_id: string;
  join_date: string;
  status: string;
  user: {
    full_name: string;
    email: string;
  };
}

// Add this import
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CommitteeDetails = () => {
  // Add committees state
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState<CommitteeMember[]>([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const memberSubscription = useRef<RealtimeChannel | null>(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchCommittee = async () => {
      try {
        const { data, error } = await supabase
          .from('committees')
          .select('*')
          .eq('id', id)
          .single();
        
        if (error) throw error;
        
        setSelectedCommittee(data);
        setLoading(false);
        
        if (data) {
          fetchMembers(data.id);
        }
      } catch (error) {
        console.error('Error fetching committee:', error);
        setLoading(false);
      }
    };

    if (id) {
      fetchCommittee();
    }
  }, [id]);

  const fetchMembers = async (committeeId: string) => {
    setMembersLoading(true);
    try {
      const { data, error } = await supabase
        .from('committee_members')
        .select(`
          *,
          user:users(full_name, email)
        `)
        .eq('committee_id', committeeId);

      if (error) throw error;
      
      setMembers(data || []);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setMembersLoading(false);
    }
  };

  // Add new useEffect to fetch all committees
  useEffect(() => {
    const fetchAllCommittees = async () => {
      try {
        const { data, error } = await supabase
          .from('committees')
          .select('*')
          .order('committee_name');
        
        if (error) throw error;
        setCommittees(data || []);
      } catch (error) {
        console.error('Error fetching all committees:', error);
      }
    };

    fetchAllCommittees();
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-screen">
          <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => navigate('/committee')} // Changed from /committee to /committees
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Committees
            </Button>
            <h1 className="text-3xl font-bold">Committee Details</h1>
          </div>
          <Select
            value={selectedCommittee?.id}
            onValueChange={(value) => {
              // Fix the navigation path to match your route
              navigate(`/committees/${value}`); // Changed from /committee/ to /committees/
            }}
          >
            <SelectTrigger className="w-[280px]">
              <SelectValue placeholder="Select a committee" />
            </SelectTrigger>
            <SelectContent>
              {committees.map((committee) => (
                <SelectItem key={committee.id} value={committee.id}>
                  {committee.committee_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedCommittee ? (
          <div className="space-y-6">
            <div className="bg-card p-4 rounded-lg border">
              <h2 className="text-2xl font-semibold">{selectedCommittee.committee_name}</h2>
              <p className="text-sm text-muted-foreground">
                Committee Code: {selectedCommittee.committee_code}
              </p>
            </div>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="details">Committee Details</TabsTrigger>
                <TabsTrigger value="members">Members</TabsTrigger>
                <TabsTrigger value="schedule">Schedule</TabsTrigger>
              </TabsList>

              {/* Rest of the code remains the same */}
              {/* ... TabsContent sections ... */}
              <TabsContent value="details" className="space-y-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <IndianRupee className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm text-muted-foreground">Monthly Instalment</p>
                            <p className="font-medium">₹{selectedCommittee.monthly_instalment}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <BadgeIndianRupee className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm text-muted-foreground">Late Fine</p>
                            <p className="font-medium">₹{selectedCommittee.late_fine}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Percent className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm text-muted-foreground">Interest Rate</p>
                            <p className="font-medium">{selectedCommittee.loan_interest_rate}%</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm text-muted-foreground">Members</p>
                            <p className="font-medium">
                              {selectedCommittee.total_member - selectedCommittee.seat_left}/{selectedCommittee.total_member}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm text-muted-foreground">Current Month</p>
                            <p className="font-medium">{selectedCommittee.current_month}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Percent className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm text-muted-foreground">Commission</p>
                            <p className="font-medium">{selectedCommittee.commission}%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-lg font-semibold mb-4">Important Dates</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Start Date</p>
                          <p className="font-medium">
                            {new Date(selectedCommittee.start_date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Auction Date</p>
                          <p className="font-medium">
                            {new Date(selectedCommittee.auction_date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Instalment Date</p>
                          <p className="font-medium">
                            {new Date(selectedCommittee.instalment_date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="members">
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {membersLoading ? (
                        <div className="flex justify-center py-8">
                          <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
                        </div>
                      ) : members.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <p>No members found in this committee</p>
                        </div>
                      ) : (
                        members.map((member) => (
                          <div
                            key={member.id}
                            className="flex items-center justify-between p-4 border rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <div>
                                <p className="font-medium">{member.user.full_name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {member.user.email}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  Joined: {new Date(member.join_date).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <Badge
                              variant={member.status === "active" ? "default" : "secondary"}
                              className="capitalize"
                            >
                              {member.status}
                            </Badge>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="schedule">
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="space-y-6">
                        {[...Array(selectedCommittee.total_member)].map((_, index) => (
                          <div
                            key={index}
                            className="flex gap-4 items-start border-l-2 border-primary pl-4"
                          >
                            <div className="flex-1">
                              <p className="font-medium">Month {index + 1}</p>
                              <p className="text-sm text-muted-foreground">
                                Instalment Due: {new Date(selectedCommittee.instalment_date).toLocaleDateString()}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Amount: ₹{selectedCommittee.monthly_instalment}
                              </p>
                            </div>
                            <Badge variant="outline" className="capitalize">
                              {index + 1 === selectedCommittee.current_month ? "Current" : 
                               index + 1 < selectedCommittee.current_month ? "Completed" : "Upcoming"}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        ) : (
          <Card>
            <CardContent className="py-10">
              <div className="text-center text-muted-foreground">
                <p>Committee not found</p>
                <p className="text-sm">The requested committee could not be found</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
};

export default CommitteeDetails;
