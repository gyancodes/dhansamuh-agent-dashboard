import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import {
  Calendar,
  IndianRupee,
  Users,
  Clock,
  BadgeIndianRupee,
  Percent,
} from "lucide-react";
import { Committee } from "@/types/committee";
import { Avatar } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "../ui/badge";

interface CommitteeViewProps {
  committee: Committee | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CommitteeView: React.FC<CommitteeViewProps> = ({
  committee,
  isOpen,
  onClose,
}) => {
  if (!committee) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            {committee.committee_name}
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            Committee Code: {committee.committee_code}
          </p>
        </DialogHeader>

        <Tabs defaultValue="details" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="details">Committee Details</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[60vh]">
            <TabsContent value="details" className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <IndianRupee className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Monthly Instalment</p>
                          <p className="font-medium">₹{committee.monthly_instalment}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <BadgeIndianRupee className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Late Fine</p>
                          <p className="font-medium">₹{committee.late_fine}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Percent className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Interest Rate</p>
                          <p className="font-medium">{committee.loan_interest_rate}%</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Members</p>
                          <p className="font-medium">
                            {committee.total_member - committee.seat_left}/{committee.total_member}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Current Month</p>
                          <p className="font-medium">{committee.current_month}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Percent className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Commission</p>
                          <p className="font-medium">{committee.commission}%</p>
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
                          {new Date(committee.start_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Auction Date</p>
                        <p className="font-medium">
                          {new Date(committee.auction_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Instalment Date</p>
                        <p className="font-medium">
                          {new Date(committee.instalment_date).toLocaleDateString()}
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
                    {/* This is a placeholder for committee members */}
                    {[...Array(5)].map((_, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                              <Users className="h-5 w-5 text-primary" />
                            </div>
                          </Avatar>
                          <div>
                            <p className="font-medium">Member Name {index + 1}</p>
                            <p className="text-sm text-muted-foreground">
                              Joined: {new Date().toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <Badge
                          variant={index % 2 === 0 ? "default" : "secondary"}
                          className="capitalize"
                        >
                          {index % 2 === 0 ? "Active" : "Pending"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="schedule">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Placeholder for schedule/timeline */}
                    <div className="space-y-6">
                      {[...Array(5)].map((_, index) => (
                        <div
                          key={index}
                          className="flex gap-4 items-start border-l-2 border-primary pl-4"
                        >
                          <div className="flex-1">
                            <p className="font-medium">Month {index + 1}</p>
                            <p className="text-sm text-muted-foreground">
                              Instalment Due: {new Date().toLocaleDateString()}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Amount: ₹{committee.monthly_instalment}
                            </p>
                          </div>
                          <Badge variant="outline" className="capitalize">
                            {index === 0 ? "Current" : "Upcoming"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};