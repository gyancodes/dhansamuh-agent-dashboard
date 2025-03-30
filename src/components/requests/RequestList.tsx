import React, { useState, useEffect } from "react";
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
import { Search, UserCheck, UserX } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { updateRequestStatus } from "@/api/requests";
import { useToast } from "@/hooks/use-toast";
import { UserDetailsDialog } from "./UserDetailsDialog";
import supabase  from "@/lib/supabase";

// TODO: Implement responded_at and responded_by functionality in the next feature update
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
  const [requestsData, setRequestsData] = useState<CommitteeRequestType[]>([]);
  const [previousActions, setPreviousActions] = useState<{[key: string]: string}>({});
  const { toast } = useToast();

  useEffect(() => {
    const fetchRequestsData = async () => {
      const { data: joinRequests, error } = await supabase
        .from('committee_join_requests')
        .select(`
          id,
          user_id,
          committee_id,
          join_status,
          requested_at,
          users:user_id (
            id,
            full_name,
            email,
            kyc_status
          ),
          committee:committee_id (
            id,
            committee_name
          )
        `)
        .order('requested_at', { ascending: false });

      if (error) {
        toast({
          title: "Error fetching requests",
          description: error.message,
          variant: "destructive",
        });
        return;
      }

      setRequestsData(joinRequests);
      
      // Store previous actions
      const actions: {[key: string]: string} = {};
      joinRequests.forEach((request: any) => {
        if (request.join_status !== 'pending') {
          actions[request.id] = request.join_status;
        }
      });
      setPreviousActions(actions);
    };

    fetchRequestsData();

    const subscription = supabase
      .channel('committee_join_requests_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'committee_join_requests'
      }, () => {
        fetchRequestsData();
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const filteredRequests = requestsData.filter(request => 
    request.users.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.users.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.committee.committee_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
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

  const handleUserNameClick = async (user_id: string) => {
    try {
      const { data: userDetails, error } = await supabase
        .from('users')
        .select('id, full_name, email, kyc_status, phone')
        .eq('id', user_id)
        .single();

      if (error) throw error;
      
      if (userDetails) {
        setSelectedUserDetails({
          id: userDetails.id,
          fullName: userDetails.full_name,
          email: userDetails.email,
          kycStatus: userDetails.kyc_status,
          phone: userDetails.phone || ''
        });
        setShowUserDetails(true);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Could not load user details at this time.",
        variant: "destructive",
      });
    }
  };

  const handleActionClick = (request: any, action: "approved" | "rejected") => {
    setSelectedRequest(request);
    setActionType(action);
    setShowDialog(true);
  };

  const handleConfirmAction = async () => {
    if (!selectedRequest || !actionType) return;
    
    setIsProcessing(true);
    try {
      const { error } = await supabase
        .from('committee_join_requests')
        .update({ 
          join_status: actionType,
          // TODO: Implement responded_at in next feature update
          // responded_at: new Date().toISOString(),
          // TODO: Implement responded_by in next feature update
          // responded_by: supabase.auth.getUser()
        })
        .eq('id', selectedRequest.id);

      if (error) throw error;
      
      // Update previous actions
      setPreviousActions(prev => ({
        ...prev,
        [selectedRequest.id]: actionType
      }));
      
      toast({
        title: actionType === "approved" ? "Request Approved" : "Request Rejected",
        description: `You have ${actionType === "approved" ? "approved" : "rejected"} ${selectedRequest.users.full_name}'s request to join ${selectedRequest.committee.committee_name}.`,
      });
      
      onRefresh();
      setShowDialog(false);
    } catch (error: any) {
      toast({
        title: "Action Failed",
        description: error.message || "There was an error processing your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const getActionButtons = (request: any) => {
    if (request.join_status === "pending") {
      return (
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
      );
    } else {
      const previousAction = previousActions[request.id];
      return (
        <div className="text-sm text-muted-foreground">
          {/* TODO: Implement responded_at display in next feature update
          {request.responded_at && (
            <>
              {previousAction === 'approved' ? (
                <span className="text-green-600">Approved</span>
              ) : (
                <span className="text-red-600">Rejected</span>
              )}{' '}
              on {format(new Date(request.responded_at), "MMM d, yyyy")}
            </>
          )} */}
          {previousAction === 'approved' ? (
            <span className="text-green-600">Approved</span>
          ) : (
            <span className="text-red-600">Rejected</span>
          )}
        </div>
      );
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
                        onClick={() => handleUserNameClick(request.user_id)}
                        className="text-left hover:underline focus:outline-none focus:underline"
                      >
                        <div className="font-medium">{request.users.full_name}</div>
                        <div className="text-sm text-muted-foreground">{request.users.email}</div>
                      </button>
                    </TableCell>
                    <TableCell>{request.committee.committee_name}</TableCell>
                    <TableCell>
                      <div className="font-medium">
                        {format(new Date(request.requested_at), "MMM d, yyyy")}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(request.requested_at), { addSuffix: true })}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(request.join_status)}</TableCell>
                    <TableCell>
                      {request.users.kyc_status === "verified" ? (
                        <Badge variant="outline" className="bg-green-100 text-green-800">Verified</Badge>
                      ) : (
                        <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Pending</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {getActionButtons(request)}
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
                ? `Are you sure you want to approve ${selectedRequest?.users.full_name}'s request to join the ${selectedRequest?.committee.committee_name} committee?`
                : `Are you sure you want to reject ${selectedRequest?.users.full_name}'s request to join the ${selectedRequest?.committee.committee_name} committee?`}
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