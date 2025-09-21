import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Ticket, Clock, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Navbar } from "../components/layout/navbar";
import { fetchTickets, createTicket } from "@/api";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    issue: "",
    category: ""
  });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) return navigate("/");

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== "student") return navigate("/");

    setUser(parsedUser);
    loadTickets(parsedUser.email);
  }, [navigate]);

  const loadTickets = async (email) => {
    try {
      const res = await fetchTickets("student", email);
      if (res.status === "success") setTickets(res.data.tickets);
    } catch (err) {
      toast({ title: "Error", description: "Failed to load tickets", variant: "destructive" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.issue || !formData.category) {
      return toast({ title: "Error", description: "Please fill all fields", variant: "destructive" });
    }

    try {
      const newTicket = {
        ...formData,
        matricNo: user.matricNo,
        studentName: user.name,
      };

      const res = await createTicket(newTicket);
      if (res.status === "success") {
        setTickets((prev) => [res.data.ticket, ...prev]);
        setFormData({ title: "", issue: "", category: "" });
        setIsDialogOpen(false);
        toast({ title: "Success", description: "Ticket submitted successfully" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to submit ticket", variant: "destructive" });
    }
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "New":
        return "bg-status-new text-status-new-foreground";
      case "In Progress":
        return "bg-status-progress text-status-progress-foreground";
      case "Solved":
        return "bg-status-solved text-status-solved-foreground";
      case "Closed":
        return "bg-status-closed text-status-closed-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "New": return <Clock className="h-4 w-4" />;
      case "In Progress": return <Clock className="h-4 w-4" />;
      case "Solved": return <CheckCircle className="h-4 w-4" />;
      case "Closed": return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        userRole={user?.role}
        userName={`${user?.name} ${user?.matricNo || ""}`}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">My Tickets</h2>
            <p className="text-muted-foreground mt-1">Track your IT support requests</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" /> New Ticket
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Submit New Ticket</DialogTitle>
                <DialogDescription>
                  Describe your IT issue and we'll help resolve it quickly.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="Brief description of the issue"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Course Issue">Course Issue</SelectItem>
                      <SelectItem value="Result Issue">Result Issue</SelectItem>
                      <SelectItem value="Bio-Data Update">Bio-Data Update</SelectItem>
                      <SelectItem value="Portal Access">Portal Access</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide detailed information about the issue"
                    rows={4}
                    value={formData.issue}
                    onChange={(e) => setFormData(prev => ({ ...prev, issue: e.target.value }))}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">Submit Ticket</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-6">
          {tickets.length === 0 ? (
            <Card className="bg-card text-card-foreground text-center py-12">
              <CardContent>
                <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No tickets yet</h3>
                <p className="text-muted-foreground mb-4">
                  Submit your first IT ticket to get started
                </p>
              </CardContent>
            </Card>
          ) : (
            tickets.map(ticket => (
              <Card
                key={ticket._id}
                className="bg-card text-card-foreground hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/tickets/${ticket._id}`)}
              >
                <CardHeader className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle>{ticket.title}</CardTitle>
                    <CardDescription>
                      {ticket.category} • {new Date(ticket.createdAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <Badge className={`flex items-center gap-1 ${getStatusClasses(ticket.status)}`}>
                    {getStatusIcon(ticket.status)}
                    {ticket.status}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{ticket.issue}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
