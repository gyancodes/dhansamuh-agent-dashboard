
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { fetchTransactions } from "@/api/transactions";
import { 
  Search, 
  Filter, 
  Download, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  Wallet, 
  Calendar, 
  IndianRupee 
} from "lucide-react";
import { TransactionStats } from "@/components/transactions/TransactionStats";
import { TransactionTable } from "@/components/transactions/TransactionTable";

const Transactions: React.FC = () => {
  const [transactionType, setTransactionType] = useState<string>("all");
  
  const { data: transactions, isLoading } = useQuery({
    queryKey: ["transactions", transactionType],
    queryFn: () => fetchTransactions(transactionType),
  });

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-3xl font-bold">Transactions</h1>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center gap-2">
              <Download size={16} />
              Export
            </Button>
          </div>
        </div>

        <TransactionStats />

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Transaction History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
              <Tabs defaultValue="all" className="w-full max-w-md" onValueChange={setTransactionType}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="collection">Collections</TabsTrigger>
                  <TabsTrigger value="disbursement">Disbursements</TabsTrigger>
                  <TabsTrigger value="fee">Fees</TabsTrigger>
                </TabsList>
              </Tabs>
              
              <div className="flex gap-2">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search transactions..." className="pl-9" />
                </div>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter size={16} />
                  Filter
                </Button>
              </div>
            </div>

            <Separator className="my-4" />

            <TransactionTable transactions={transactions} isLoading={isLoading} />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Transactions;
