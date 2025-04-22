import React, { useState, useEffect, useRef } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  IndianRupee,
  Users,
  Clock,
  BadgeIndianRupee,
  Percent,
  ArrowLeft,
  ChevronRight,
  BarChart4,
  CalendarDays,
  UserPlus,
} from "lucide-react";
import { Committee } from "@/types/committee";
import { Badge } from "@/components/ui/badge";
import supabase from "@/lib/supabase";
import { RealtimeChannel } from "@supabase/supabase-js";
import { useNavigate, useParams } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Play } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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

const CommitteeDetails = () => {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState<CommitteeMember[]>([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const [auctionData, setAuctionData] = useState<{
    base: string;
    type: string;
    timer: string;
    start: string;
  }>({
    base: "",
    type: "",
    timer: "",
    start: "",
  });
  const [isAuctionRunning, setIsAuctionRunning] = useState(false);

  const memberSubscription = useRef<RealtimeChannel | null>(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchCommittee = async () => {
      try {
        const { data, error } = await supabase
          .from("committees")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;

        setSelectedCommittee(data);
        setLoading(false);

        if (data) {
          fetchMembers(data.committee_id);
        }
      } catch (error) {
        console.error("Error fetching committee:", error);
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
      // console.log(committeeId);
      const { data, error } = await supabase
        .from("committee_members")
        .select(
          `
          *,
          user:users(full_name, email)
        `
        )
        .eq("committee_id", committeeId);

      if (error) throw error;

      setMembers(data || []);
    } catch (error) {
      console.error("Error fetching members:", error);
    } finally {
      setMembersLoading(false);
    }
  };

  useEffect(() => {
    const fetchAllCommittees = async () => {
      try {
        const { data, error } = await supabase
          .from("committees")
          .select("*")
          .order("committee_name");

        if (error) throw error;
        setCommittees(data || []);
      } catch (error) {
        console.error("Error fetching all committees:", error);
      }
    };

    fetchAllCommittees();
  }, []);

  // Calculate committee progress percentage
  const getProgress = () => {
    if (!selectedCommittee) return 0;
    return Math.round(
      (selectedCommittee.current_month / selectedCommittee.total_member) * 100
    );
  };

  // Format date to be more readable
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-screen">
          <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
        </div>
      </AppLayout>
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setAuctionData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCreateAuction = async () => {
    if (!selectedCommittee) return;

    try {
      // Create a timestamp for today with the selected time
      const [hours, minutes] = auctionData.start.split(":");
      const timeString = `${hours}:${minutes}:00`;

      const { data, error } = await supabase.rpc("create_auction", {
        base: Number(auctionData.base),
        c_id: selectedCommittee.committee_id,
        type: selectedCommittee.committee_type,
        month: selectedCommittee.current_month,
        timer: Number(auctionData.timer),
        start: timeString, // Send as ISO timestamp
      });

      if (error) throw error;

      toast.success("Auction created successfully");
      navigate(`/committees/${selectedCommittee.id}`);
    } catch (error) {
      console.error("Error creating auction:", error);
      toast.error("Failed to create auction");
    }
  };

  const handleStartAuction = async () => {
    if (!selectedCommittee) return;

    try {
      const {
        data: { auction_id },
        error: auctionError,
      } = await supabase
        .from("auctions")
        .select("auction_id")
        .eq("committee_id", selectedCommittee.committee_id)
        .single();

      if (auctionError) throw auctionError;

      const { data, error } = await supabase.rpc("start_auction", {
        a_id: auction_id,
      });

      if (error) {
        if (error.code === "P0001" && error.message === "Invalid") {
          // If auction is already running, we should still call the edge function
          setIsAuctionRunning(true);
          const response = await fetch(
            "https://odrvtotnonlshqleczeg.supabase.co/functions/v1/decrement-auction-timer",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${
                  import.meta.env.VITE_SUPABASE_ANON_KEY
                }`,
              },
              body: JSON.stringify({
                committeeId: selectedCommittee.committee_id,
              }),
            }
          );

          if (!response.ok) throw new Error("Failed to start auction timer");

          toast.success("Auction is running");
          return;
        }
        throw error;
      }

      if (data === "Started") {
        setIsAuctionRunning(true);
        const response = await fetch(
          "https://odrvtotnonlshqleczeg.supabase.co/functions/v1/decrement-auction-timer",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              committeeId: selectedCommittee.committee_id,
            }),
          }
        );

        if (!response.ok) throw new Error("Failed to start auction timer");

        toast.success("Auction started successfully");
      }
    } catch (error: Error | unknown) {
      console.error("Error starting auction:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to start auction"
      );
    }
  };

  // Modify the top section of the component where the committee cards are rendered
  return (
    <AppLayout>
      <div className="space-y-6 p-4 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/committee")}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Committees</span>
            </Button>
            <span className="text-muted-foreground mx-1">
              <ChevronRight className="h-4 w-4" />
            </span>
            <Select
              value={selectedCommittee?.id}
              onValueChange={(value) => {
                navigate(`/committees/${value}`);
              }}
            >
              <SelectTrigger className="w-[280px] bg-primary/5 hover:bg-primary/10 transition-colors border-primary/20">
                <SelectValue>
                  <span className="font-medium text-foreground">
                    {selectedCommittee?.committee_name || "Select a committee"}
                  </span>
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="border-primary/20">
                {committees.map((committee) => (
                  <SelectItem
                    key={committee.id}
                    value={committee.id}
                    className="hover:bg-primary/5 focus:bg-primary/5 cursor-pointer"
                  >
                    {committee.committee_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedCommittee && (
            <div className="flex gap-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2">
                    <Play className="h-4 w-4" />
                    Create Auction
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Create New Auction</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="base">Base Amount</Label>
                      <Input
                        id="base"
                        type="number"
                        value={auctionData.base}
                        onChange={(e) =>
                          handleInputChange("base", e.target.value)
                        }
                        placeholder="Enter base amount"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="type">Auction Type</Label>
                      <Select
                        value={selectedCommittee?.committee_type || ""}
                        disabled
                      >
                        <SelectTrigger>
                          <SelectValue>
                            {selectedCommittee?.committee_type || "Loading..."}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem
                            value={selectedCommittee?.committee_type || ""}
                          >
                            {selectedCommittee?.committee_type || "Loading..."}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="timer">Timer (seconds)</Label>
                      <Input
                        id="timer"
                        type="number"
                        value={auctionData.timer}
                        onChange={(e) =>
                          handleInputChange("timer", e.target.value)
                        }
                        placeholder="Enter auction duration"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="start">Start Time</Label>
                      <Input
                        id="start"
                        type="time"
                        value={auctionData.start}
                        onChange={(e) =>
                          handleInputChange("start", e.target.value)
                        }
                      />
                    </div>
                    <Button onClick={handleCreateAuction} className="w-full">
                      Create Auction
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Button
                className={`flex items-center gap-2 ${
                  isAuctionRunning
                    ? "bg-green-600 hover:bg-green-700 animate-pulse-soft"
                    : "bg-blue-600 hover:bg-blue-700"
                } text-white`}
                onClick={handleStartAuction}
                disabled={isAuctionRunning}
              >
                <Play className="h-4 w-4" />
                {isAuctionRunning ? "Auction Running" : "Start Auction"}
              </Button>
            </div>
          )}
        </div>

        {selectedCommittee ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Committee Status Card */}
              <Card className="overflow-hidden">
                <CardHeader className="bg-primary/5 border-b pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart4 className="h-5 w-5 text-primary" />
                    Committee Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">
                          Progress
                        </span>
                        <span className="text-sm font-medium">
                          {getProgress()}%
                        </span>
                      </div>
                      <Progress value={getProgress()} className="h-2" />
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Current Month
                        </p>
                        <p className="font-medium">
                          {selectedCommittee.current_month}/
                          {selectedCommittee.total_member}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Members</p>
                        <p className="font-medium">
                          {selectedCommittee.total_member -
                            selectedCommittee.seat_left}
                          /{selectedCommittee.total_member}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Details Card */}
              <Card className="overflow-hidden">
                <CardHeader className="bg-primary/5 border-b pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    Financial Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        Monthly Instalment
                      </p>
                      <p className="font-medium">
                        ₹{selectedCommittee.monthly_instalment.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">Late Fine</p>
                      <p className="font-medium">
                        ₹{selectedCommittee.late_fine}
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        Interest Rate
                      </p>
                      <p className="font-medium">
                        {selectedCommittee.loan_interest_rate}%
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        Commission
                      </p>
                      <p className="font-medium">
                        {selectedCommittee.commission}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Important Dates Card */}
              <Card className="overflow-hidden">
                <CardHeader className="bg-primary/5 border-b pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CalendarDays className="h-5 w-5 text-primary" />
                    Important Dates
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        Start Date
                      </p>
                      <p className="font-medium">
                        {formatDate(selectedCommittee.start_date)}
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        Auction Date
                      </p>
                      <p className="font-medium">
                        {formatDate(selectedCommittee.auction_date)}
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        Instalment Date
                      </p>
                      <p className="font-medium">
                        {formatDate(selectedCommittee.instalment_date)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="mb-6 w-full justify-start bg-background border-b rounded-none h-auto p-0">
                <TabsTrigger
                  value="details"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3"
                >
                  Details
                </TabsTrigger>
                <TabsTrigger
                  value="members"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3"
                >
                  Members ({members.length})
                </TabsTrigger>
                <TabsTrigger
                  value="schedule"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3"
                >
                  Schedule
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="mt-0">
                <Card className="overflow-hidden shadow-sm">
                  <CardHeader className="pb-0">
                    <CardTitle className="text-xl">
                      {selectedCommittee.committee_name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Committee Code: {selectedCommittee.committee_code}
                    </p>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                          Committee Overview
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          This committee has {selectedCommittee.total_member}{" "}
                          members and is currently in month{" "}
                          {selectedCommittee.current_month}. The monthly
                          instalment is ₹
                          {selectedCommittee.monthly_instalment.toLocaleString()}{" "}
                          with an interest rate of{" "}
                          {selectedCommittee.loan_interest_rate}%.
                        </p>
                        <div className="pt-4">
                          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                            Committee Details
                          </h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Committee Name
                              </p>
                              <p className="font-medium">
                                {selectedCommittee.committee_name}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Committee Code
                              </p>
                              <p className="font-medium">
                                {selectedCommittee.committee_code}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Total Members
                              </p>
                              <p className="font-medium">
                                {selectedCommittee.total_member}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Seats Left
                              </p>
                              <p className="font-medium">
                                {selectedCommittee.seat_left}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                          Financial Information
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Monthly Instalment
                            </p>
                            <p className="font-medium">
                              ₹
                              {selectedCommittee.monthly_instalment.toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Late Fine
                            </p>
                            <p className="font-medium">
                              ₹{selectedCommittee.late_fine}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Interest Rate
                            </p>
                            <p className="font-medium">
                              {selectedCommittee.loan_interest_rate}%
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Commission
                            </p>
                            <p className="font-medium">
                              {selectedCommittee.commission}%
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="members" className="mt-0">
                <Card className="overflow-hidden shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between pb-4">
                    <CardTitle className="text-xl">Committee Members</CardTitle>
                    <Button size="sm" className="gap-1" variant="outline">
                      <UserPlus className="h-4 w-4" />
                      <span>Invite Member</span>
                    </Button>
                  </CardHeader>
                  <CardContent>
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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {members.map((member) => (
                            <div
                              key={member.id}
                              className="flex items-center justify-between p-4 bg-card rounded-lg border hover:border-primary/50 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                  {member.user.full_name.charAt(0)}
                                </div>
                                <div>
                                  <p className="font-medium">
                                    {member.user.full_name}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {member.user.email}
                                  </p>
                                </div>
                              </div>
                              <div className="flex flex-col items-end">
                                <Badge
                                  variant={
                                    member.status === "active"
                                      ? "default"
                                      : "secondary"
                                  }
                                  className="capitalize"
                                >
                                  {member.status}
                                </Badge>
                                <p className="text-xs text-muted-foreground mt-1">
                                  Joined: {formatDate(member.join_date)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="schedule" className="mt-0">
                <Card className="overflow-hidden shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-xl">Payment Schedule</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[...Array(selectedCommittee.total_member)].map(
                        (_, index) => {
                          const status =
                            index + 1 === selectedCommittee.current_month
                              ? "current"
                              : index + 1 < selectedCommittee.current_month
                              ? "completed"
                              : "upcoming";

                          return (
                            <div
                              key={index}
                              className={`flex gap-4 items-start p-4 rounded-lg border 
                              ${
                                status === "current"
                                  ? "border-primary bg-primary/5"
                                  : ""
                              }
                              ${
                                status === "completed"
                                  ? "border-green-500/30 bg-green-500/5"
                                  : ""
                              }
                            `}
                            >
                              <div className="flex-none w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <p className="font-medium">
                                      Month {index + 1}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      Due:{" "}
                                      {formatDate(
                                        selectedCommittee.instalment_date
                                      )}
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-medium">
                                      ₹
                                      {selectedCommittee.monthly_instalment.toLocaleString()}
                                    </p>
                                    <Badge
                                      variant={
                                        status === "current"
                                          ? "default"
                                          : status === "completed"
                                          ? "outline"
                                          : "secondary"
                                      }
                                      className="capitalize mt-1"
                                    >
                                      {status}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        }
                      )}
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
                <p className="text-sm">
                  The requested committee could not be found
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
};

export default CommitteeDetails;
