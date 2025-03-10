import React from "react";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Calendar, CheckCircle, Clock, IndianRupee, Info, User, XCircle } from "lucide-react";
import { PaymentType } from "../../types/payment";
import { toast } from "sonner";

interface PaymentDetailProps {
  payment: PaymentType | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (paymentId: string, newStatus: "Approved" | "Rejected") => void;
  isProcessing?: boolean;
}

export const PaymentDetail: React.FC<PaymentDetailProps> = ({
  payment,
  isOpen,
  onClose,
  onStatusChange,
  isProcessing = false,
}) => {
  if (!payment) return null;

  // Helper function to get badge variant based on status
  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "processed":
        return "default";
      case "approved":
        return "secondary";
      case "pending":
        return "outline";
      case "rejected":
        return "destructive";
      default:
        return "outline";
    }
  };

  const handleApprove = () => {
    onStatusChange(payment.id, "Approved");
    toast.success("Payment request approved");
  };

  const handleReject = () => {
    onStatusChange(payment.id, "Rejected");
    toast.error("Payment request rejected");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>Payment Request {payment.id}</span>
            <Badge variant={getStatusVariant(payment.status)}>{payment.status}</Badge>
          </DialogTitle>
          <DialogDescription>
            {payment.type} request from {payment.memberName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium flex items-center gap-2">
                <User className="h-4 w-4" /> Member
              </p>
              <p className="text-sm text-muted-foreground">{payment.memberName}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Committee
              </p>
              <p className="text-sm text-muted-foreground">{payment.committeeName}</p>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium flex items-center gap-2">
                <IndianRupee className="h-4 w-4" /> Amount
              </p>
              <p className="text-lg font-bold">
                {payment.type === "Deposit" 
                  ? <span className="text-green-600">+{payment.amount}</span> 
                  : <span className="text-red-600">-{payment.amount}</span>}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium flex items-center gap-2">
                <Clock className="h-4 w-4" /> Request Date
              </p>
              <p className="text-sm text-muted-foreground">
                {new Date(payment.requestDate).toLocaleDateString()}
              </p>
            </div>
          </div>

          {payment.processDate && (
            <div className="space-y-1">
              <p className="text-sm font-medium">Process Date</p>
              <p className="text-sm text-muted-foreground">
                {new Date(payment.processDate).toLocaleDateString()}
              </p>
            </div>
          )}

          {payment.notes && (
            <div className="space-y-1">
              <p className="text-sm font-medium flex items-center gap-2">
                <Info className="h-4 w-4" /> Notes
              </p>
              <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">{payment.notes}</p>
            </div>
          )}
        </div>

        <DialogFooter>
          {payment.status === "Pending" ? (
            <>
              <Button 
                variant="outline" 
                onClick={onClose}
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                onClick={handleReject}
                disabled={isProcessing}
                className="gap-2"
              >
                <XCircle className="h-4 w-4" />
                Reject
              </Button>
              <Button 
                onClick={handleApprove}
                disabled={isProcessing}
                className="gap-2"
              >
                <CheckCircle className="h-4 w-4" />
                Approve
              </Button>
            </>
          ) : (
            <Button onClick={onClose}>Close</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
