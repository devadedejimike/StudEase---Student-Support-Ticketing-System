import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Triangle, Clock, CheckCircle, XCircle, Users } from "lucide-react";
import { Navbar } from "../components/layout/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fetchTickets } from "@/api"; 
import { useToast } from "@/hooks/use-toast";

const StaffDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("total"); // NEW: track active filter

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) return navigate("/");

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== "admin") return navigate("/");

    setUser(parsedUser);
    loadTickets();
  }, [navigate]);

  const loadTickets = async () => {
    try {
      const res = await fetchTickets("all"); // fetch all tickets for admin
      if (res.status === "success") setTickets(res.data.tickets);
    } catch (err) {
      toast({ title: "Error", description: "Failed to load tickets", variant: "destructive" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const getStatusStats = () => ({
    total: tickets.length,
    New: tickets.filter(t => t.status === "New").length,
    "In Progress": tickets.filter(t => t.status === "In Progress").length,
    Solved: tickets.filter(t => t.status === "Solved").length,
    Closed: tickets.filter(t => t.status === "Closed").length,
  });

  const stats = getStatusStats();

  // NEW: apply filter
  const filteredTickets = filter === "total" ? tickets : tickets.filter(t => t.status === filter);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        userRole={user?.role}
        userName={`${user?.name} ${user?.matricNo || ""}`}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-foreground mb-2">Complaint Management</h2>
          <p className="text-muted-foreground">Manage and resolve student IT complaints</p>
        </div>

        {/* Stats Cards with filter click */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <Card 
            onClick={() => setFilter("total")}
            className={`lg:col-span-2 shadow-sm hover:shadow-md transition-shadow cursor-pointer 
              ${filter === "total" ? "ring-2 ring-primary" : ""}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl text-primary font-bold">{stats.total}</div>
                  <div className="text-sm text-muted-foreground">Total Tickets</div>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card 
            onClick={() => setFilter("New")}
            className={`shadow-sm hover:shadow-md transition-shadow cursor-pointer 
              ${filter === "New" ? "ring-2 ring-red-400" : ""}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-red-600">{stats.New}</div>
                  <div className="text-sm text-muted-foreground">New</div>
                </div>
                <Triangle className="h-8 w-8 text-red-400" />
              </div>
            </CardContent>
          </Card>

          <Card 
            onClick={() => setFilter("In Progress")}
            className={`shadow-sm hover:shadow-md transition-shadow cursor-pointer 
              ${filter === "In Progress" ? "ring-2 ring-yellow-400" : ""}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-yellow-600">{stats["In Progress"]}</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
                <Clock className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card 
            onClick={() => setFilter("Solved")}
            className={`shadow-sm hover:shadow-md transition-shadow cursor-pointer 
              ${filter === "Solved" ? "ring-2 ring-green-500" : ""}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-600">{stats.Solved}</div>
                  <div className="text-sm text-muted-foreground">Solved</div>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card 
            onClick={() => setFilter("Closed")}
            className={`shadow-sm hover:shadow-md transition-shadow cursor-pointer 
              ${filter === "Closed" ? "ring-2 ring-gray-500" : ""}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-600">{stats.Closed}</div>
                  <div className="text-sm text-muted-foreground">Closed</div>
                </div>
                <XCircle className="h-8 w-8 text-gray-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tickets Table */}
        <div className="overflow-x-auto rounded-lg shadow-sm bg-card">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-background">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-muted-foreground">ID</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-muted-foreground">Title</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-muted-foreground">Issue</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-muted-foreground">Status</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-muted-foreground">Date</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredTickets.length > 0 ? filteredTickets.map((ticket, index) => {
                const isEven = index % 2 === 0;
                const rowBg = isEven ? "bg-white" : "bg-muted/5";
                let statusColor = "";
                let StatusIcon = null;

                switch(ticket.status) {
                case "New":
                  statusColor = "bg-status-new text-status-new-foreground";
                  StatusIcon = <Triangle className="h-4 w-4 mr-1 text-status-new-foreground" />;
                  break;
                case "In Progress":
                  statusColor = "bg-status-progress text-status-progress-foreground";
                  StatusIcon = <Clock className="h-4 w-4 mr-1 text-status-progress-foreground" />;
                  break;
                case "Solved":
                  statusColor = "bg-status-solved text-status-solved-foreground";
                  StatusIcon = <CheckCircle className="h-4 w-4 mr-1 text-status-solved-foreground" />;
                  break;
                case "Closed":
                  statusColor = "bg-status-closed text-status-closed-foreground";
                  StatusIcon = <XCircle className="h-4 w-4 mr-1 text-status-closed-foreground" />;
                  break;
              }

                return (
                  <tr key={ticket._id} className={`transition-colors hover:bg-muted/20 ${rowBg}`}>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{ticket._id}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-foreground">{ticket.title}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {ticket.issue.length > 50 ? `${ticket.issue.substring(0, 50)}...` : ticket.issue}
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={`flex items-center gap-1 ${statusColor}`}>
                        {StatusIcon}
                        {ticket.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <Button size="sm" onClick={() => navigate(`/tickets/${ticket._id}`)}>Manage</Button>
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-muted-foreground">No tickets found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default StaffDashboard;
