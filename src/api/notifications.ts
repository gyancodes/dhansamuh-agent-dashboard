import { NotificationHistory, NotificationPayload, NotificationRecipient, NotificationTemplate } from "@/types/notification"
import { v4 as uuidv4 } from "@/lib/utils";

// Mock data for notification recipients
const mockRecipients: NotificationRecipient[] = [
  { id: "1", name: "John Doe", email: "john@example.com", phone: "+1234567890" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", phone: "+1987654321" },
  { id: "3", name: "Bob Johnson", email: "bob@example.com" },
  { id: "4", name: "Alice Brown", email: "alice@example.com", phone: "+1122334455" },
  { id: "5", name: "Charlie Davis", email: "charlie@example.com", phone: "+1567890123" },
];

// Enhanced mock data for notification templates with more realistic content
const mockTemplates: NotificationTemplate[] = [
  {
    id: "1",
    name: "Welcome Email",
    subject: "Welcome to DhanSamuh!",
    content: "Hello {name}, welcome to DhanSamuh! We're excited to have you join our community. Your account has been successfully created and you can now access all our services. If you have any questions, feel free to contact our support team.",
    type: "email",
    category: "Onboarding",
    createdAt: "2023-11-15T10:30:00Z",
    lastUsed: "2024-02-20T14:15:00Z",
    previewText: "Welcome to our platform! Get started with your journey today."
  },
  {
    id: "2",
    name: "Payment Reminder",
    subject: "Payment Reminder: Due in 3 Days",
    content: "Hello {name}, this is a friendly reminder that your payment of ₹{amount} for {item} is due on {dueDate}. Please ensure timely payment to avoid any late fees or service interruptions.",
    type: "email",
    category: "Billing",
    createdAt: "2023-10-05T09:45:00Z",
    lastUsed: "2024-03-01T11:20:00Z",
    previewText: "Your payment is due soon. Please take action."
  },
  {
    id: "3",
    name: "New Feature Alert",
    subject: "Exciting New Features Available!",
    content: "Hello {name}, we've added some exciting new features to our platform: \n\n• Enhanced dashboard analytics\n• Improved notification settings\n• New payment options\n\nLog in now to check them out!",
    type: "in-app",
    category: "Product Updates",
    createdAt: "2024-01-12T16:30:00Z",
    lastUsed: "2024-02-28T13:45:00Z"
  },
  {
    id: "4",
    name: "Meeting Reminder",
    subject: "Committee Meeting Reminder",
    content: "Dear {name}, this is a reminder that the {committeeName} meeting is scheduled for {meetingDate} at {meetingTime}. Please ensure your attendance. Reply HELP for assistance.",
    type: "sms",
    category: "Events",
    createdAt: "2023-12-10T08:20:00Z",
    lastUsed: "2024-03-05T09:10:00Z"
  },
  {
    id: "5",
    name: "Account Verification",
    subject: "Verify Your Account",
    content: "Your DhanSamuh verification code is: {code}. This code will expire in 10 minutes. Please do not share this code with anyone.",
    type: "sms",
    category: "Security",
    createdAt: "2023-09-20T14:15:00Z",
    lastUsed: "2024-02-15T10:30:00Z"
  },
  {
    id: "6",
    name: "Transaction Alert",
    subject: "New Transaction Alert",
    content: "A new transaction of ₹{amount} has been processed on your account on {date}. If this wasn't you, please contact support immediately.",
    type: "push",
    category: "Security",
    createdAt: "2023-11-05T13:40:00Z",
    lastUsed: "2024-03-02T16:25:00Z"
  },
  {
    id: "7",
    name: "Document Approved",
    subject: "Your Document Has Been Approved",
    content: "Good news! Your {documentType} has been reviewed and approved. You can now proceed with the next steps of your application.",
    type: "push",
    category: "KYC",
    createdAt: "2024-01-25T11:05:00Z",
    lastUsed: "2024-02-10T15:30:00Z"
  }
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
