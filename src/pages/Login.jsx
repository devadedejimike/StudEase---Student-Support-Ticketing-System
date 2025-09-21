import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { loginUser } from "@/api";

export default function Login() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "student"; // student or admin
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    matricNo: "",
    staffID: "",
    password: ""
  });

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let credentials;
      if (role === "student") {
        if (!formData.matricNo || !formData.password) {
          throw new Error("Please enter matric number and password");
        }
        credentials = {
          matricNo: Number(formData.matricNo),
          password: formData.password.trim()
        };
      } else {
        if (!formData.staffID || !formData.password) {
          throw new Error("Please enter staff ID and password");
        }
        credentials = {
          staffID: formData.staffID.trim(),
          password: formData.password.trim()
        };
      }

      const response = await loginUser(credentials);

      if (response.status === "fail") throw new Error(response.message);

      const user = response.data.user;

      // Save token + user info to localStorage
      localStorage.setItem("user", JSON.stringify({ token: response.token, ...user }));

      toast({
        title: "Login Successful",
        description: `Welcome back, ${user.name}`,
      });

      // Redirect based on actual role
      if (user.role === "student") navigate("/student-dashboard");
      else if (user.role === "admin") navigate("/admin-dashboard");

    } catch (err) {
      toast({
        title: "Login Failed",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            {role === "student" ? "Student Login" : "Staff/Admin Login"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {role === "student" ? (
              <div>
                <Label htmlFor="matricNo">Matric No</Label>
                <Input
                  id="matricNo"
                  name="matricNo"
                  type="number"
                  placeholder="1910000000"
                  value={formData.matricNo}
                  onChange={handleInputChange}
                  required
                />
              </div>
            ) : (
              <div>
                <Label htmlFor="staffID">Staff ID</Label>
                <Input
                  id="staffID"
                  name="staffID"
                  type="text"
                  placeholder="STAFFID"
                  value={formData.staffID}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
