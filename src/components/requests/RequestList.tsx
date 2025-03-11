import React, { useState } from "react";
import { format, formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { CommitteeRequestType, UserKycDetails } from "@/types/request";
import { Input } from "@/components/ui/input";
import { Search, Mail, UserCheck, UserX } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { updateRequestStatus } from "@/api/requests";
import { useToast } from "@/hooks/use-toast";
import { UserDetailsDialog } from "./UserDetailsDialog";

const mockUserKycDetails: Record<string, UserKycDetails> = {
  "user-123": {
    id: "user-123",
    fullName: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 43210",
    kycStatus: "verified",
    kycSubmissionDate: "2023-09-15T10:30:00Z",
    kycVerificationDate: "2023-09-18T14:20:00Z",
    documents: [
      {
        type: "Government ID",
        status: "verified",
        submissionDate: "2023-09-15T10:30:00Z"
      },
      {
        type: "Proof of Address",
        status: "verified",
        submissionDate: "2023-09-15T10:30:00Z"
      }
    ]
  },
  // Add more mock users as needed
};

interface RequestListProps {
  requests: CommitteeRequestType[];
  isLoading: boolean;
  onRefresh: () => void;
}

export const RequestList: React.FC<RequestListProps> = ({ 
  requests, 
  isLoading,
  onRefresh
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<CommitteeRequestType | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [actionType, setActionType] = useState<"approved" | "rejected" | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [selectedUserDetails, setSelectedUserDetails] = useState<UserKycDetails | null>(null);
  const { toast } = useToast();

  const filteredRequests = requests.filter(request => 
    request.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.committeeName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: CommitteeRequestType["status"]) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case "approved":
        return <Badge variant="outline" className="bg-green-100 text-green-800">Approved</Badge>;
      case "rejected":
        return <Badge variant="outline" className="bg-red-100 text-red-800">Rejected</Badge>;
      default:
        return null;
    }
  };

  const handleUserNameClick = (userId: string) => {
    const userDetails = mockUserKycDetails[userId];
    if (userDetails) {
      setSelectedUserDetails(userDetails);
      setShowUserDetails(true);
    } else {
      toast({
        title: "User Details Not Found",
        description: "Could not load user details at this time.",
        variant: "destructive",
      });
    }
  };

  const handleActionClick = (request: CommitteeRequestType, action: "approved" | "rejected") => {
    setSelectedRequest(request);
    setActionType(action);
    setShowDialog(true);
  };

  const handleConfirmAction = async () => {
    if (!selectedRequest || !actionType) return;
    
    setIsProcessing(true);
    try {
      await updateRequestStatus(
        selectedRequest.id, 
        actionType, 
        "admin-current" // In a real app, this would be the current admin's ID
      );
      
      toast({
        title: actionType === "approved" ? "Request Approved" : "Request Rejected",
        description: `You have ${actionType === "approved" ? "approved" : "rejected"} ${selectedRequest.userName}'s request to join ${selectedRequest.committeeName}.`,
      });
      
      onRefresh();
      setShowDialog(false);
    } catch (error) {
      toast({
        title: "Action Failed",
        description: "There was an error processing your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return null;
  }

  return (
    <>
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search requests..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredRequests.length === 0 ? (
          <div className="text-center p-8 text-muted-foreground">
            No requests found
          </div>
        ) : (
          <div className="border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Committee</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>KYC Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <button
                        onClick={() => handleUserNameClick(request.userId)}
                        className="text-left hover:underline focus:outline-none focus:underline"
                      >
                        <div className="font-medium">{request.userName}</div>
                        <div className="text-sm text-muted-foreground">{request.userEmail}</div>
                      </button>
                    </TableCell>
                    <TableCell>{request.committeeName}</TableCell>
                    <TableCell>
                      <div className="font-medium">
                        {format(new Date(request.requestDate), "MMM d, yyyy")}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(request.requestDate), { addSuffix: true })}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell>
                      {mockUserKycDetails[request.userId]?.kycStatus === "verified" ? (
                        <Badge variant="outline" className="bg-green-100 text-green-800">Verified</Badge>
                      ) : (
                        <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Pending</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {request.status === "pending" ? (
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleActionClick(request, "approved")}
                          >
                            <UserCheck className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleActionClick(request, "rejected")}
                          >
                            <UserX className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <div className="text-sm text-muted-foreground">
                          {request.responseDate && (
                            <>Reviewed on {format(new Date(request.responseDate), "MMM d, yyyy")}</>
                          )}
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === "approved" ? "Approve Request" : "Reject Request"}
            </DialogTitle>
            <DialogDescription>
              {actionType === "approved"
                ? `Are you sure you want to approve ${selectedRequest?.userName}'s request to join the ${selectedRequest?.committeeName} committee?`
                : `Are you sure you want to reject ${selectedRequest?.userName}'s request to join the ${selectedRequest?.committeeName} committee?`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDialog(false)}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              variant={actionType === "approved" ? "default" : "destructive"}
              onClick={handleConfirmAction}
              disabled={isProcessing}
            >
              {isProcessing ? "Processing..." : actionType === "approved" ? "Approve" : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <UserDetailsDialog
        isOpen={showUserDetails}
        onClose={() => setShowUserDetails(false)}
        userDetails={selectedUserDetails}
      />
    </>
  );
};