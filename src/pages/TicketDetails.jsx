import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchTicketById, addComment, updateTicket } from "@/api";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Triangle, Clock, CheckCircle, XCircle } from "lucide-react";

const TicketDetails = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [editing, setEditing] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")); // get logged-in user

  // Load ticket
  useEffect(() => {
    const loadTicket = async () => {
      try {
        const res = await fetchTicketById(id);
        if (res.status === "success") {
          setTicket(res.data.ticket);
        } else {
          toast({
            title: "Error",
            description: res.message || "Failed to fetch ticket",
            variant: "destructive",
          });
        }
      } catch (err) {
        toast({
          title: "Error",
          description: err.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadTicket();
  }, [id, toast]);

  // Add comment
  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    try {
      const res = await addComment(id, newComment);
      if (res.status === "success") {
        const returnedComment = res.data.comment;
        setTicket(prev => ({
          ...prev,
          comments: [...prev.comments, returnedComment],
        }));
        setNewComment("");
      } else {
        toast({
          title: "Error",
          description: res.message || "Failed to add comment",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  // Update ticket (admin only)
  const handleUpdateTicket = async () => {
    try {
      const res = await updateTicket(id, {
        title: ticket.title,
        issue: ticket.issue,
        category: ticket.category,
        status: ticket.status,
      });

      if (res.status === "success") {
        setTicket(res.data.ticket);
        setEditing(false);
        toast({
          title: "Success",
          description: "Ticket updated successfully",
        });
      } else {
        toast({
          title: "Error",
          description: res.message || "Failed to update ticket",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

const getStatusStyle = (status) => {
  switch (status) {
    case "New":
      return { 
        color: "bg-status-new text-status-new-foreground px-2 py-1 rounded-full", 
        icon: <Triangle className="h-4 w-4 text-status-new-foreground" /> 
      };
    case "In Progress":
      return { 
        color: "bg-status-progress text-status-progress-foreground px-2 py-1 rounded-full", 
        icon: <Clock className="h-4 w-4 text-status-progress-foreground" /> 
      };
    case "Solved":
      return { 
        color: "bg-status-solved text-status-solved-foreground px-2 py-1 rounded-full", 
        icon: <CheckCircle className="h-4 w-4 text-status-solved-foreground" /> 
      };
    case "Closed":
      return { 
        color: "bg-status-closed text-status-closed-foreground px-2 py-1 rounded-full", 
        icon: <XCircle className="h-4 w-4 text-status-closed-foreground" /> 
      };
    default:
      return { 
        color: "bg-muted text-muted-foreground px-2 py-1 rounded-full", 
        icon: <Clock className="h-4 w-4 text-muted-foreground" /> 
      };
  }
};



  if (loading) return <div className="p-8 text-center">Loading ticket details...</div>;
  if (!ticket) return <div className="p-8 text-center text-muted-foreground">Ticket not found</div>;

  const statusStyle = getStatusStyle(ticket.status);

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <Card className="max-w-3xl mx-auto shadow-sm">
        <CardHeader className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl flex items-center justify-center w-full">{ticket.title}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Submitted by {ticket.student?.name} ({ticket.student?.matricNo}) •{" "}
              {new Date(ticket.createdAt).toLocaleString()}
            </p>
          </div>
          <Badge className={`flex items-center gap-1 ${statusStyle.color}`}>
            {statusStyle.icon}
            {ticket.status}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Admin editing */}
          {editing && user?.role === "admin" ? (
            <div className="space-y-4">
              <Select
                value={ticket.status}
                onValueChange={(val) => setTicket({ ...ticket, status: val })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {["New", "In Progress", "Solved", "Closed"].map((s) => {
                    const style = getStatusStyle(s);
                    return (
                      <SelectItem key={s} value={s}>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded`}>
                          {style.icon}
                          {s}
                        </span>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>

              <div className="flex space-x-2">
                <Button onClick={handleUpdateTicket}>Save</Button>
                <Button variant="outline" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-muted-foreground mb-2">{ticket.issue}</p>
              <p className="text-sm"><strong>Category:</strong> {ticket.category}</p>
              {user?.role === "admin" && (
                <Button className="mt-3" onClick={() => setEditing(true)}>
                  Edit Ticket
                </Button>
              )}
            </div>
          )}

          {/* Comments */}
          <div className="pt-6 border-t">
            <h3 className="font-semibold mb-3">Comments</h3>
            <div className="space-y-3">
              {ticket.comments && ticket.comments.length > 0 ? (
                ticket.comments.map((c, idx) => (
                  <div key={idx} className="p-3 bg-muted/20 rounded-lg">
                    <p className="text-sm mb-1">
                      <strong>{c.user?.name || "Unknown"} {c.user?.matricNo || ""}</strong>{" "}
                      <span className="text-xs text-muted-foreground">({c.user?.role || "user"})</span>
                    </p>
                    <p className="text-muted-foreground text-sm">{c.message}</p>
                    <span className="text-xs text-muted-foreground">
                      {new Date(c.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">No comments yet</p>
              )}
            </div>

            <div className="mt-4 flex space-x-2">
              <Input
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <Button onClick={handleAddComment}>Add</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TicketDetails;