import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GraduationCap, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            StudEase
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Digital Support System for DDTS
          </p>
          <p className="text-muted-foreground mt-2">
            Submit IT complaints, track progress, and get quick resolutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Student Portal */}
          <Card className="p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 bg-primary/10 rounded-full">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Student Portal</h3>
              <p className="text-muted-foreground text-center">
                Submit IT complaints and track their status
              </p>
              <Link to="/auth?role=student" className="w-full">
                <Button className="w-full" size="lg">
                  Student Login
                </Button>
              </Link>
            </div>
          </Card>

          {/* Staff/Admin Portal */}
          <Card className="p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-accent/20">
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 bg-accent/10 rounded-full">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Staff Portal</h3>
              <p className="text-muted-foreground text-center">
                Manage and resolve student complaints
              </p>
              <Link to="/auth?role=admin" className="w-full">
                <Button variant="outline" className="w-full" size="lg">
                  Staff Login
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* <div className="mt-12 text-sm text-muted-foreground">
          Need help? Contact IT Support at support@ddts.edu
        </div> */}
      </div>
    </div>
  );
};

export default Index;
