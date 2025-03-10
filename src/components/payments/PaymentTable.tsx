import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, CheckCircle2, XCircle } from "lucide-react";
import { PaymentType } from "../../types/payment";
import { PaymentDetail } from "./PaymentDetail";
import { toast } from "sonner";

interface PaymentTableProps {
  payments?: PaymentType[];
  isLoading: boolean;
  onStatusChange?: (paymentId: string, newStatus: "Approved" | "Rejected") => void;
}

export const PaymentTable: React.FC<PaymentTableProps> = ({ 
  payments, 
  isLoading,
  onStatusChange
}) => {
  const [selectedPayment, setSelectedPayment] = useState<PaymentType | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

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

  const handleViewDetail = (payment: PaymentType) => {
    setSelectedPayment(payment);
    setIsDetailOpen(true);
  };

  const handleApprove = async (paymentId: string) => {
    if (onStatusChange) {
      setIsProcessing(true);
      try {
        onStatusChange(paymentId, "Approved");
        toast.success("Payment request approved");
      } catch (error) {
        toast.error("Failed to approve payment");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleReject = async (paymentId: string) => {
    if (onStatusChange) {
      setIsProcessing(true);
      try {
        onStatusChange(paymentId, "Rejected");
        toast.error("Payment request rejected");
      } catch (error) {
        toast.error("Failed to reject payment");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleStatusChange = (paymentId: string, newStatus: "Approved" | "Rejected") => {
    if (onStatusChange) {
      setIsProcessing(true);
      try {
        onStatusChange(paymentId, newStatus);
        setIsDetailOpen(false);
      } catch (error) {
        toast.error(`Failed to ${newStatus.toLowerCase()} payment`);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-muted-foreground">Loading payments...</p>
      </div>
    );
  }

  if (!payments || payments.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-muted-foreground">No payments found</p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-md border">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b">
              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <th className="h-12 px-4 text-left align-middle font-medium">ID</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Member</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Committee</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Type</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Amount</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Request Date</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {payments.map((payment) => (
                <tr
                  key={payment.id}
                  className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                >
                  <td className="p-4 align-middle font-medium">{payment.id}</td>
                  <td className="p-4 align-middle">{payment.memberName}</td>
                  <td className="p-4 align-middle">{payment.committeeName}</td>
                  <td className="p-4 align-middle">{payment.type}</td>
                  <td className="p-4 align-middle font-medium">
                    {payment.type === "Deposit" 
                      ? <span className="text-green-600">+{payment.amount}</span> 
                      : <span className="text-red-600">-{payment.amount}</span>}
                  </td>
                  <td className="p-4 align-middle">{new Date(payment.requestDate).toLocaleDateString()}</td>
                  <td className="p-4 align-middle">
                    <Badge variant={getStatusVariant(payment.status)}>
                      {payment.status}
                    </Badge>
                  </td>
                  <td className="p-4 align-middle">
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        title="View Details"
                        onClick={() => handleViewDetail(payment)}
                      >
                        <Eye size={16} />
                      </Button>
                      {payment.status === "Pending" && onStatusChange && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-green-600"
                            title="Approve"
                            onClick={() => handleApprove(payment.id)}
                            disabled={isProcessing}
                          >
                            <CheckCircle2 size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600"
                            title="Reject"
                            onClick={() => handleReject(payment.id)}
                            disabled={isProcessing}
                          >
                            <XCircle size={16} />
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PaymentDetail
        payment={selectedPayment}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onStatusChange={handleStatusChange}
        isProcessing={isProcessing}
      />
    </>
  );
};
