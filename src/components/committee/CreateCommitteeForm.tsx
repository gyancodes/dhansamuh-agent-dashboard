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
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import supabase from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { CurrencyInput } from "@/components/ui/currency-input";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  name: z.string().min(3, {
    message: "Committee name must be at least 3 characters.",
  }),
  type: z.enum(["Lottery", "Auction", "Samiti"], {
    required_error: "Please select a type",
  }),
  instalment: z
    .string()
    .refine((val) => !isNaN(Number(val.replace(/[₹,]/g, ""))), {
      message: "Must be a valid amount",
    }),
  late_fine: z
    .string()
    .refine((val) => !isNaN(Number(val.replace(/[₹,]/g, ""))), {
      message: "Must be a valid amount",
    }),
  interest_rate: z
    .string()
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100,
      {
        message: "Interest rate must be between 0 and 100",
      }
    ),
  commission: z
    .string()
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100,
      {
        message: "Commission must be between 0 and 100",
      }
    ),
  month: z.string().min(1, {
    message: "Please select duration in months",
  }),
  start_date: z.string().min(1, {
    message: "Please select a start date",
  }),
  auction_date: z.string().min(1, {
    message: "Please select an auction date",
  }),
  instalment_date: z.string().min(1, {
    message: "Please select instalment date",
  }),
});

interface CreateCommitteeFormProps {
  onCancel: () => void;
  onSuccess: () => void;
}

export const CreateCommitteeForm: React.FC<CreateCommitteeFormProps> = ({
  onCancel,
  onSuccess,
}) => {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      instalment: "",
      late_fine: "",
      interest_rate: "",
      commission: "",
      month: "",
      start_date: "",
      auction_date: "",
      instalment_date: "",
      type: "Lottery" as "Lottery" | "Auction" | "Samiti",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error("No authenticated user found");

      // Prepare the data with explicit fields
      const committeeData = {
        name: values.name,
        type: values.type.toLowerCase(),
        agent_id: user.id,
        instalment: Number(values.instalment.replace(/[₹,]/g, "")),
        late_fine: Number(values.late_fine.replace(/[₹,]/g, "")),
        interest_rate: Number(values.interest_rate),
        commission: Number(values.commission),
        month: Number(values.month),
        start_date: values.start_date,
        auction_date: values.auction_date,
        instalment_date: values.instalment_date,
      };

      const { data, error } = await supabase.rpc(
        "create_committee1",
        committeeData
      );
      if (error) {
        console.error("Supabase RPC Error:", error);
        throw error;
      }

      toast({
        title: "Success",
        description: "Committee created successfully",
      });

      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const formattedDate = (dateStr: string) => {
    if (!dateStr) return "";
    try {
      return format(new Date(dateStr), "PPP");
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
        <CardTitle className="text-2xl font-semibold text-blue-900 dark:text-blue-100">
          Create New Committee
        </CardTitle>
        <CardDescription className="text-blue-700 dark:text-blue-300">
          Fill in the details to set up your committee
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">
                General Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium">
                        Committee Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter committee name"
                          {...field}
                          className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium">
                        Committee Type
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Auction">Auction</SelectItem>
                          <SelectItem value="Lottery">Lottery</SelectItem>
                          <SelectItem value="Samiti">Samiti</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator className="my-2" />

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">
                Financial Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <FormField
                  control={form.control}
                  name="instalment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium">Instalment</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="₹5,000"
                          {...field}
                          className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="late_fine"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium">Late Fine</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="₹500"
                          {...field}
                          className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="interest_rate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium">
                        Interest Rate (%)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="12"
                          {...field}
                          className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="commission"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium">
                        Commission (%)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="2"
                          {...field}
                          className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <FormField
                  control={form.control}
                  name="month"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium">
                        Duration (Months)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Enter duration"
                          min="3"
                          max="100"
                          step="1"
                          {...field}
                          className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator className="my-2" />

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">
                Important Dates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                  control={form.control}
                  name="start_date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="font-medium">Start Date</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="date"
                            {...field}
                            className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="auction_date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="font-medium">
                        Auction Date
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="date"
                            {...field}
                            className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="instalment_date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="font-medium">
                        Instalment Date
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="date"
                            {...field}
                            className="border-slate-300 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="bg-slate-50 dark:bg-slate-900 flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="border-slate-300 hover:bg-slate-100 text-slate-700 dark:border-slate-700 dark:hover:bg-slate-800 dark:text-slate-300"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          onClick={form.handleSubmit(onSubmit)}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          Create Committee
        </Button>
      </CardFooter>
    </Card>
  );
};
