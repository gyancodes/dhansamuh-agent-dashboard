
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { TransactionType } from "@/types/transaction";

interface TransactionTableProps {
  transactions?: TransactionType[];
  isLoading: boolean;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ 
  transactions, 
  isLoading 
}) => {
  // Helper function to get badge variant based on status
  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "success";
      case "pending":
        return "warning";
      case "failed":
        return "destructive";
      default:
        return "secondary";
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-muted-foreground">Loading transactions...</p>
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-muted-foreground">No transactions found</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <div className="relative w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              <th className="h-12 px-4 text-left align-middle font-medium">ID</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Description</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Date</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Member</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Committee</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Amount</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
              >
                <td className="p-4 align-middle font-medium">{transaction.id}</td>
                <td className="p-4 align-middle">{transaction.description}</td>
                <td className="p-4 align-middle">{new Date(transaction.date).toLocaleDateString()}</td>
                <td className="p-4 align-middle">{transaction.memberName}</td>
                <td className="p-4 align-middle">{transaction.committeeName}</td>
                <td className="p-4 align-middle font-medium">
                  {transaction.type === "collection" 
                    ? <span className="text-green-600">+{transaction.amount}</span> 
                    : <span className="text-red-600">-{transaction.amount}</span>}
                </td>
                <td className="p-4 align-middle">
                  <Badge variant={getStatusVariant(transaction.status)}>
                    {transaction.status}
                  </Badge>
                </td>
                <td className="p-4 align-middle">
                  <Button
                    variant="ghost"
                    size="icon"
                  >
                    <Eye size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
