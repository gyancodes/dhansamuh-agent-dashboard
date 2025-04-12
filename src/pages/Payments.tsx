import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { fetchPayments } from "@/api/payments";
import { Search, Filter, Download, Plus } from "lucide-react";
import { PaymentStats } from "@/components/payments/PaymentStats";
import { PaymentTable } from "@/components/payments/PaymentTable";
import { PaymentType } from "@/types/payment";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useForm } from "react-hook-form";

interface NewPaymentFormValues {
  memberId: string;
  committeeId: string;
  amount: string;
  type: "Withdrawal";
  notes?: string;
}

const Payments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isNewPaymentOpen, setIsNewPaymentOpen] = useState(false);
  
  const queryClient = useQueryClient();
  
  const { data: payments, isLoading } = useQuery({
    queryKey: ["payments", "withdrawal"],
    queryFn: () => fetchPayments("withdrawal"),
  });

  const updatePaymentStatus = async (
    paymentId: string, 
    newStatus: "Approved" | "Rejected"
  ): Promise<PaymentType> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedPayments = payments?.map(payment => {
      if (payment.id === paymentId) {
        return {
          ...payment,
          status: newStatus,
          processDate: new Date().toISOString()
        };
      }
      return payment;
    });
    
    if (updatedPayments) {
      queryClient.setQueryData(["payments", "withdrawal"], updatedPayments);
    }
    
    const updatedPayment = updatedPayments?.find(p => p.id === paymentId);
    if (!updatedPayment) {
      throw new Error("Payment not found");
    }
    
    return updatedPayment;
  };

  const statusMutation = useMutation({
    mutationFn: ({ paymentId, newStatus }: { paymentId: string, newStatus: "Approved" | "Rejected" }) => 
      updatePaymentStatus(paymentId, newStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
    },
  });

  const handleStatusChange = (paymentId: string, newStatus: "Approved" | "Rejected") => {
    statusMutation.mutate({ paymentId, newStatus });
  };

  const filteredPayments = payments?.filter(payment => 
    payment.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.committeeName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const form = useForm<NewPaymentFormValues>({
    defaultValues: {
      memberId: "",
      committeeId: "",
      amount: "",
      type: "Withdrawal",
      notes: ""
    }
  });

  const handleCreatePayment = (values: NewPaymentFormValues) => {
    console.log("Creating withdrawal:", values);
    toast.success("Withdrawal request created successfully");
    setIsNewPaymentOpen(false);
    form.reset();
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-3xl font-bold">Withdrawals</h1>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center gap-2">
              <Download size={16} />
              Export
            </Button>
            <Button className="flex items-center gap-2" onClick={() => setIsNewPaymentOpen(true)}>
              <Plus size={16} />
              New Withdrawal
            </Button>
          </div>
        </div>

        <PaymentStats />

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Withdrawal Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
              <div className="flex gap-2">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search withdrawals..." 
                    className="pl-9" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter size={16} />
                  Filter
                </Button>
              </div>
            </div>

            <Separator className="my-4" />

            <PaymentTable 
              payments={filteredPayments} 
              isLoading={isLoading}
              onStatusChange={handleStatusChange} 
            />
          </CardContent>
        </Card>
      </div>

      <Dialog open={isNewPaymentOpen} onOpenChange={setIsNewPaymentOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Withdrawal Request</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new withdrawal request.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleCreatePayment)} className="space-y-4">
              <FormField
                control={form.control}
                name="memberId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Member</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select member" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="MEM-001">Rajesh Kumar</SelectItem>
                        <SelectItem value="MEM-002">Priya Singh</SelectItem>
                        <SelectItem value="MEM-003">Amit Sharma</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="committeeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Committee</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select committee" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="COM-001">Diwali Savings</SelectItem>
                        <SelectItem value="COM-002">Home Fund</SelectItem>
                        <SelectItem value="COM-003">Education Fund</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount (₹)</FormLabel>
                    <FormControl>
                      <Input placeholder="10,000" {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter the withdrawal amount in rupees
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notes (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Add any additional information..." 
                        className="resize-none" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button variant="outline" type="button" onClick={() => setIsNewPaymentOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Withdrawal</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default Payments;
