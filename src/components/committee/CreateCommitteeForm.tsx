import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  name: z.string().min(3, {
    message: "Committee name must be at least 3 characters.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  totalAmount: z.string().refine((val) => !isNaN(Number(val.replace(/[₹,]/g, ""))), {
    message: "Must be a valid amount",
  }),
  installmentAmount: z.string().refine((val) => !isNaN(Number(val.replace(/[₹,]/g, ""))), {
    message: "Must be a valid amount",
  }),
  lateFine: z.string().refine((val) => !isNaN(Number(val.replace(/[₹,]/g, ""))), {
    message: "Must be a valid amount",
  }),
  interestRate: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100, {
    message: "Interest rate must be between 0 and 100",
  }),
  commission: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100, {
    message: "Commission must be between 0 and 100",
  }),
  duration: z.string().min(1, {
    message: "Please select a duration",
  }),
  memberLimit: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Member limit must be a positive number",
  }),
  startDate: z.string().min(1, {
    message: "Please select a start date",
  }),
  auctionDate: z.string().min(1, {
    message: "Please select an auction date",
  }),
  agentId: z.string().min(1, {
    message: "Agent ID is required",
  }),
  type: z.enum(["lottery", "committee", "samiti"], {
    required_error: "Please select a type",
  }),
});

interface CreateCommitteeFormProps {
  onCancel: () => void;
  onSuccess: () => void;
}

export const CreateCommitteeForm: React.FC<CreateCommitteeFormProps> = ({ 
  onCancel,
  onSuccess
}) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      totalAmount: "",
      installmentAmount: "",
      lateFine: "",
      interestRate: "",
      commission: "",
      duration: "",
      memberLimit: "",
      startDate: "",
      auctionDate: "",
      agentId: "",
      type: "committee",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log("Committee data:", values);
    setTimeout(() => {
      onSuccess();
    }, 500);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Create New Committee</h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Committee Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter committee name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="lottery">Lottery</SelectItem>
                      <SelectItem value="committee">Committee</SelectItem>
                      <SelectItem value="samiti">Samiti</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField
              control={form.control}
              name="totalAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Amount</FormLabel>
                  <FormControl>
                    <Input placeholder="₹50,000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="installmentAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Installment Amount</FormLabel>
                  <FormControl>
                    <Input placeholder="₹5,000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lateFine"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Late Fine</FormLabel>
                  <FormControl>
                    <Input placeholder="₹500" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField
              control={form.control}
              name="interestRate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interest Rate (%)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="commission"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Commission (%)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="2" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="agentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Agent ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter agent ID" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Describe the purpose of this committee" 
                    className="resize-none" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="3">3 months</SelectItem>
                      <SelectItem value="6">6 months</SelectItem>
                      <SelectItem value="12">12 months</SelectItem>
                      <SelectItem value="18">18 months</SelectItem>
                      <SelectItem value="24">24 months</SelectItem>
                      <SelectItem value="36">36 months</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="memberLimit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Member Limit</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Maximum members" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="auctionDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Auction Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">Create Committee</Button>
          </div>
        </form>
      </Form>
    </div>
  );

};
