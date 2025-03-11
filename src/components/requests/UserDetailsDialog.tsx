
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { UserKycDetails } from "@/types/request";
import { format } from "date-fns";
import { UserCheck, UserX, FileText, Calendar, Phone, Mail, Info } from "lucide-react";

interface UserDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  userDetails: UserKycDetails | null;
}

export function UserDetailsDialog({ isOpen, onClose, userDetails }: UserDetailsDialogProps) {
  if (!userDetails) return null;

  const getKycStatusBadge = (status: UserKycDetails["kycStatus"]) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-100 text-green-800">Verified</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case "unverified":
        return <Badge variant="outline" className="bg-gray-100 text-gray-800">Unverified</Badge>;
      case "rejected":
        return <Badge variant="outline" className="bg-red-100 text-red-800">Rejected</Badge>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>User Details</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">{userDetails.fullName}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Mail className="h-4 w-4" />
                {userDetails.email}
              </div>
              {userDetails.phone && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Phone className="h-4 w-4" />
                  {userDetails.phone}
                </div>
              )}
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2">
                {userDetails.kycStatus === "verified" ? (
                  <UserCheck className="h-5 w-5 text-green-500" />
                ) : userDetails.kycStatus === "rejected" ? (
                  <UserX className="h-5 w-5 text-red-500" />
                ) : (
                  <Info className="h-5 w-5 text-yellow-500" />
                )}
                {getKycStatusBadge(userDetails.kycStatus)}
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="font-medium">KYC Information</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="space-y-1">
                <p className="text-muted-foreground">Submission Date</p>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  {userDetails.kycSubmissionDate ? (
                    format(new Date(userDetails.kycSubmissionDate), "PPP")
                  ) : (
                    "Not submitted"
                  )}
                </div>
              </div>
              {userDetails.kycVerificationDate && (
                <div className="space-y-1">
                  <p className="text-muted-foreground">Verification Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    {format(new Date(userDetails.kycVerificationDate), "PPP")}
                  </div>
                </div>
              )}
            </div>
          </div>

          {userDetails.documents && userDetails.documents.length > 0 && (
            <>
              <Separator />
              <div className="space-y-3">
                <h4 className="font-medium">Documents</h4>
                <div className="space-y-2">
                  {userDetails.documents.map((doc, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 rounded-md bg-muted"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        <span>{doc.type}</span>
                      </div>
                      {getKycStatusBadge(doc.status)}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
