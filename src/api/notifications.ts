import { NotificationHistory, NotificationPayload, NotificationRecipient, NotificationTemplate } from "@/types/notificatoin";
import { v4 as uuidv4 } from "@/lib/utils";

// Mock data for notification recipients
const mockRecipients: NotificationRecipient[] = [
  { id: "1", name: "John Doe", email: "john@example.com", phone: "+1234567890" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", phone: "+1987654321" },
  { id: "3", name: "Bob Johnson", email: "bob@example.com" },
  { id: "4", name: "Alice Brown", email: "alice@example.com", phone: "+1122334455" },
  { id: "5", name: "Charlie Davis", email: "charlie@example.com", phone: "+1567890123" },
];

// Mock data for notification templates
const mockTemplates: NotificationTemplate[] = [
  {
    id: "1",
    name: "Welcome Email",
    subject: "Welcome to DhanSamuh!",
    content: "Hello {name}, welcome to DhanSamuh. We're excited to have you join our community.",
    type: "email",
  },
  {
    id: "2",
    name: "Payment Reminder",
    subject: "Payment Reminder",
    content: "Hello {name}, this is a reminder that your payment is due on {dueDate}.",
    type: "email",
  },
  {
    id: "3",
    name: "New Feature Alert",
    subject: "New Features Available",
    content: "Hello {name}, we've added new features to our platform. Check them out!",
    type: "in-app",
  },
  {
    id: "4",
    name: "Meeting Reminder",
    subject: "Committee Meeting Reminder",
    content: "Hello {name}, don't forget about the committee meeting on {meetingDate}.",
    type: "sms",
  },
];

// Mock notification history
const mockHistory: NotificationHistory[] = [
  {
    id: "1",
    subject: "Welcome to DhanSamuh",
    message: "Welcome to our platform. We're excited to have you join us!",
    channels: ["email"],
    recipients: "all",
    sentAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: "sent",
  },
  {
    id: "2",
    subject: "Payment Reminder",
    message: "This is a reminder that your membership payment is due next week.",
    channels: ["email", "sms"],
    recipients: "12",
    sentAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: "sent",
  },
  {
    id: "3",
    subject: "New Feature Announcement",
    message: "We've added exciting new features to our platform. Check them out!",
    channels: ["in-app"],
    recipients: "all",
    sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: "sent",
  },
];

// API function to get all recipients
export const getRecipients = async (): Promise<NotificationRecipient[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockRecipients;
};

// API function to get all templates
export const getTemplates = async (): Promise<NotificationTemplate[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockTemplates;
};

// API function to get template by ID
export const getTemplateById = async (id: string): Promise<NotificationTemplate | undefined> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockTemplates.find((template) => template.id === id);
};

// API function to get notification history
export const getNotificationHistory = async (): Promise<NotificationHistory[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [...mockHistory];
};

// API function to send a notification
export const sendNotification = async (payload: NotificationPayload): Promise<{ success: boolean; message: string }> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  // Add to history
  const newNotification: NotificationHistory = {
    id: uuidv4(),
    subject: payload.subject,
    message: payload.message,
    channels: payload.channels,
    recipients: typeof payload.recipients === 'string' ? payload.recipients : payload.recipients.length.toString(),
    sentAt: new Date().toISOString(),
    status: "sent",
  };
  
  mockHistory.unshift(newNotification);
  
  return {
    success: true,
    message: "Notification sent successfully!",
  };
};
