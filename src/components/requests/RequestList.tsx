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
import { CommitteeRequestType } from "@/types/request";
import { Input } from "@/components/ui/input";
import { Search, Mail, UserCheck, UserX } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { updateRequestStatus } from "@/api/requests";
import { useToast } from "@/hooks/use-toast";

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
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="p-4 border rounded-lg animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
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
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div className="font-medium">{request.userName}</div>
                      <div className="text-sm text-muted-foreground">{request.userEmail}</div>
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
    </>
  );
};
