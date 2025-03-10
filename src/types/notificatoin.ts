export type NotificationType = "email" | "in-app" | "sms";

export interface NotificationRecipient {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  type: NotificationType;
}

export interface NotificationPayload {
  recipients: NotificationRecipient[] | "all";
  subject: string;
  message: string;
  channels: NotificationType[];
}

export interface NotificationHistory {
  id: string;
  subject: string;
  message: string;
  channels: NotificationType[];
  recipients: string; // "all" or count
  sentAt: string;
  status: "sent" | "failed" | "pending";
}
