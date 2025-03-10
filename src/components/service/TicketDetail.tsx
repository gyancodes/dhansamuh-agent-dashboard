import React, { useState } from "react";
import { TicketType } from "@/types/ticket";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";
import { AlertTriangle, ArrowLeft, CheckCircle, Clock, MessageCircle, Send, User, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

interface TicketDetailProps {
  ticket: TicketType;
  isLoading?: boolean;
  onBack: () => void;
  onUpdateStatus: (ticketId: string, status: TicketType["status"]) => void;
  onAddComment: (ticketId: string, message: string) => void;
}

export const TicketDetail: React.FC<TicketDetailProps> = ({ 
  ticket, 
  isLoading = false,
  onBack,
  onUpdateStatus,
  onAddComment
}) => {
  const [newComment, setNewComment] = useState("");
  const { toast } = useToast();

  const getStatusColor = (status: TicketType["status"]) => {
    switch (status) {
      case "Open":
        return "bg-blue-100 text-blue-800";
      case "In Progress":
        return "bg-yellow-100 text-yellow-800";
      case "Resolved":
        return "bg-green-100 text-green-800";
      case "Closed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: TicketType["priority"]) => {
    switch (priority) {
      case "Low":
        return "bg-blue-100 text-blue-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "High":
        return "bg-orange-100 text-orange-800";
      case "Urgent":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleSubmitComment = () => {
    if (!newComment.trim()) {
      toast({
        title: "Comment cannot be empty",
        variant: "destructive",
      });
      return;
    }
    
    onAddComment(ticket.id, newComment);
    setNewComment("");
  };

  const handleStatusChange = (newStatus: TicketType["status"]) => {
    onUpdateStatus(ticket.id, newStatus);
  };

  if (isLoading) {
    return (
      <Card className="animate-pulse">
        <CardHeader>
          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to tickets
        </Button>
        <div className="flex gap-2">
          {ticket.status !== "Closed" && (
            <>
              {ticket.status !== "In Progress" && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleStatusChange("In Progress")}
                >
                  <Clock className="mr-2 h-4 w-4" />
                  Mark In Progress
                </Button>
              )}
              {ticket.status !== "Resolved" && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleStatusChange("Resolved")}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Mark Resolved
                </Button>
              )}
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleStatusChange("Closed")}
              >
                <XCircle className="mr-2 h-4 w-4" />
                Close Ticket
              </Button>
            </>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">{ticket.title}</CardTitle>
            <div className="flex gap-2">
              <Badge className={cn(getStatusColor(ticket.status))}>
                {ticket.status}
              </Badge>
              <Badge className={cn(getPriorityColor(ticket.priority))}>
                {ticket.priority}
              </Badge>
            </div>
          </div>
          <CardDescription>
            <span className="font-medium">Ticket #{ticket.id}</span> • 
            Opened on {format(new Date(ticket.createdAt), "MMM d, yyyy")} by {ticket.createdBy}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-medium mb-2">Description</h4>
            <p className="text-muted-foreground">{ticket.description}</p>
          </div>

          <div>
            <h4 className="font-medium mb-2">Additional Details</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Category:</span> {ticket.category}
              </div>
              <div>
                <span className="text-muted-foreground">Assigned To:</span> {ticket.assignedTo || "Unassigned"}
              </div>
              <div>
                <span className="text-muted-foreground">Created:</span> {format(new Date(ticket.createdAt), "MMM d, yyyy h:mm a")}
              </div>
              <div>
                <span className="text-muted-foreground">Last Updated:</span> {format(new Date(ticket.updatedAt), "MMM d, yyyy h:mm a")}
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <div className="flex items-center mb-4">
              <MessageCircle className="mr-2 h-4 w-4" />
              <h4 className="font-medium">Conversation</h4>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto p-1">
              {ticket.comments && ticket.comments.length > 0 ? (
                ticket.comments.map((comment) => (
                  <div 
                    key={comment.id} 
                    className={cn(
                      "p-3 rounded-lg max-w-[80%]",
                      comment.isStaff 
                        ? "bg-primary/10 ml-auto" 
                        : "bg-muted/50 mr-auto"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className={cn(
                        "size-6 rounded-full flex items-center justify-center text-xs",
                        comment.isStaff ? "bg-primary text-primary-foreground" : "bg-muted-foreground text-muted-foreground-foreground"
                      )}>
                        {comment.isStaff ? "A" : comment.createdBy.charAt(0)}
                      </div>
                      <span className="text-xs font-medium">
                        {comment.isStaff ? "Admin" : comment.createdBy}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(comment.createdAt), "MMM d, h:mm a")}
                      </span>
                    </div>
                    <p className="text-sm">{comment.message}</p>
                  </div>
                ))
              ) : (
                <div className="text-center text-muted-foreground p-4">
                  No comments yet
                </div>
              )}
            </div>
          </div>
        </CardContent>

        {ticket.status !== "Closed" && (
          <CardFooter>
            <div className="flex w-full gap-2">
              <Textarea 
                placeholder="Type your message here..." 
                className="flex-1"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.ctrlKey) {
                    handleSubmitComment();
                  }
                }}
              />
              <Button onClick={handleSubmitComment}>
                <Send className="h-4 w-4 mr-2" />
                Send
              </Button>
            </div>
          </CardFooter>
        )}
      </Card>
    </div>
  );
};
