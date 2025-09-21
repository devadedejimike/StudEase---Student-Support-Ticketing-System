
import { Button } from "@/components/ui/button";
import { LogOut, Ticket, User } from "lucide-react";

export const Navbar = ({ userRole, userName, onLogout }) => {
  return (
    <nav className="border-b bg-card shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="">
            <div className="flex items-center space-x-2">
              <Ticket className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-primary">StudEase</span>
            </div>
            {userRole && (
              <span className="text-sm text-muted-foreground rounded-full">
                {userRole === "admin" ? "Administrator Dashboard" : "Student Dashboard"}
              </span>
            )}
          </div>
          {userRole && (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground">{userName}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4 mr-2" />
                <span>Logout</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
