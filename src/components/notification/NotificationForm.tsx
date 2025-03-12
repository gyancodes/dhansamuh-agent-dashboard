import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Smartphone, Bell, UserPlus, Users, RefreshCw } from "lucide-react";
import { NotificationPayload, NotificationType, NotificationRecipient, NotificationTemplate } from "@/types/notification";
import { sendNotification, getRecipients, getTemplates, getTemplateById } from "@/api/notifications";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { NotificationPreview } from "./NotificationPreview";

export const NotificationForm: React.FC = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [recipientType, setRecipientType] = useState<"all" | "select">("all");
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  
  const { data: recipients, isLoading: isLoadingRecipients } = useQuery({
    queryKey: ["notificationRecipients"],
    queryFn: getRecipients,
  });
  
  const { data: templates, isLoading: isLoadingTemplates } = useQuery({
    queryKey: ["notificationTemplates"],
    queryFn: getTemplates,
  });

  const form = useForm<{
    template: string;
    subject: string;
    message: string;
    channels: { value: NotificationType; label: string; checked: boolean }[];
  }>({
    defaultValues: {
      template: "",
      subject: "",
      message: "",
      channels: [
        { value: "email", label: "Email", checked: true },
        { value: "in-app", label: "In-App", checked: false },
        { value: "sms", label: "SMS", checked: false },
        { value: "push", label: "Push", checked: false },
      ],
    },
  });

  const mutation = useMutation({
    mutationFn: sendNotification,
    onSuccess: () => {
      toast({
        title: "Notification Sent",
        description: "Your notification has been sent successfully.",
      });
      form.reset();
      setSelectedRecipients([]);
      queryClient.invalidateQueries({ queryKey: ["notificationHistory"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send notification. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: any) => {
    const selectedChannels = data.channels
      .filter((channel: any) => channel.checked)
      .map((channel: any) => channel.value);
    
    if (selectedChannels.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one channel to send the notification.",
        variant: "destructive",
      });
      return;
    }
    
    const payload: NotificationPayload = {
      subject: data.subject,
      message: data.message,
      channels: selectedChannels,
      recipients: recipientType === "all" ? "all" : recipients?.filter(r => selectedRecipients.includes(r.id)) || [],
    };
    
    mutation.mutate(payload);
  };

  const handleTemplateChange = async (templateId: string) => {
    if (!templateId) return;
    
    try {
      const template = await getTemplateById(templateId);
      if (template) {
        form.setValue("subject", template.subject);
        form.setValue("message", template.content);
        
        const updatedChannels = form.getValues("channels").map(channel => ({
          ...channel,
          checked: channel.value === template.type,
        }));
        
        form.setValue("channels", updatedChannels);
      }
    } catch (error) {
      console.error("Error loading template:", error);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Send Notification</CardTitle>
        <CardDescription>
          Create and send notifications to users via multiple channels
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="template"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Template</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      handleTemplateChange(value);
                    }}
                    value={field.value}
                    disabled={isLoadingTemplates}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a template (optional)" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {templates?.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          <div className="flex flex-col">
                            <span>{template.name}</span>
                            {template.category && (
                              <span className="text-xs text-muted-foreground">
                                {template.category} • {template.type}
                              </span>
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Choose a template or create a custom notification
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <FormLabel>Notification Channels</FormLabel>
              <div className="flex flex-wrap gap-4">
                {form.getValues("channels").map((channel, index) => (
                  <FormField
                    key={channel.value}
                    control={form.control}
                    name={`channels.${index}.checked`}
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal flex items-center space-x-1">
                          {channel.value === "email" && <Mail className="h-4 w-4" />}
                          {channel.value === "in-app" && <Bell className="h-4 w-4" />}
                          {channel.value === "sms" && <Smartphone className="h-4 w-4" />}
                          {channel.value === "push" && (
                            <div className="flex items-center">
                              <Smartphone className="h-4 w-4" />
                              <Bell className="h-3 w-3 -ml-1" />
                            </div>
                          )}
                          <span>{channel.label}</span>
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <FormLabel>Notification Previews</FormLabel>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {form.getValues("channels").map((channel) => (
                  channel.checked && (
                    <NotificationPreview
                      key={channel.value}
                      type={channel.value}
                      subject={form.getValues("subject")}
                      message={form.getValues("message")}
                    />
                  )
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <FormLabel>Recipients</FormLabel>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={recipientType === "all" ? "default" : "outline"}
                  onClick={() => setRecipientType("all")}
                  className="flex items-center gap-2"
                >
                  <Users className="h-4 w-4" />
                  <span>All Users</span>
                </Button>
                <Button
                  type="button"
                  variant={recipientType === "select" ? "default" : "outline"}
                  onClick={() => setRecipientType("select")}
                  className="flex items-center gap-2"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Select Users</span>
                </Button>
              </div>

              {recipientType === "select" && (
                <Card className="border border-input">
                  <CardHeader className="p-3">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-sm">Select Recipients</CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          if (selectedRecipients.length === (recipients?.length || 0)) {
                            setSelectedRecipients([]);
                          } else {
                            setSelectedRecipients(recipients?.map(r => r.id) || []);
                          }
                        }}
                        className="h-8"
                      >
                        <RefreshCw className="h-3.5 w-3.5 mr-1" />
                        {selectedRecipients.length === (recipients?.length || 0) ? "Clear All" : "Select All"}
                      </Button>
                    </div>
                  </CardHeader>
                  <ScrollArea className="h-[200px]">
                    <CardContent className="p-0">
                      <div className="px-3 py-1 space-y-1">
                        {isLoadingRecipients ? (
                          <div className="p-2 text-sm text-muted-foreground">Loading recipients...</div>
                        ) : recipients?.length === 0 ? (
                          <div className="p-2 text-sm text-muted-foreground">No recipients found</div>
                        ) : (
                          recipients?.map((recipient) => (
                            <div key={recipient.id} className="flex items-center space-x-2 p-1">
                              <Checkbox
                                id={`recipient-${recipient.id}`}
                                checked={selectedRecipients.includes(recipient.id)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setSelectedRecipients([...selectedRecipients, recipient.id]);
                                  } else {
                                    setSelectedRecipients(selectedRecipients.filter(id => id !== recipient.id));
                                  }
                                }}
                              />
                              <label 
                                htmlFor={`recipient-${recipient.id}`}
                                className="text-sm flex-1 flex flex-col cursor-pointer"
                              >
                                <span className="font-medium">{recipient.name}</span>
                                <span className="text-xs text-muted-foreground">{recipient.email}</span>
                              </label>
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </ScrollArea>
                  <CardFooter className="py-2 px-3 border-t text-xs text-muted-foreground">
                    {selectedRecipients.length} recipient(s) selected
                  </CardFooter>
                </Card>
              )}
            </div>

            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subject</FormLabel>
                  <FormControl>
                    <Input placeholder="Notification subject" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Type your notification message here..."
                      className="min-h-[120px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full" 
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Sending..." : "Send Notification"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
