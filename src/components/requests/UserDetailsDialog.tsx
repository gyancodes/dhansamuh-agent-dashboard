
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, ShieldCheck } from "lucide-react";

interface UserDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  userDetails: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    kycStatus: string;
  } | null;
}

export const UserDetailsDialog: React.FC<UserDetailsDialogProps> = ({
  isOpen,
  onClose,
  userDetails,
}) => {
  if (!userDetails) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>User Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium">{userDetails.fullName}</h3>
            <Badge
              variant="outline"
              className={
                userDetails.kycStatus === "verified"
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }
            >
              <ShieldCheck className="w-3 h-3 mr-1" />
              {userDetails.kycStatus === "verified" ? "Verified" : "Pending"}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm">
              <Mail className="w-4 h-4 text-gray-500" />
              <span>{userDetails.email}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-gray-500" />
              <span>{userDetails.phone || "Not provided"}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
