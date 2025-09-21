import { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, GraduationCap, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { loginUser, registerUser } from "@/api";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const role = searchParams.get("role") || "student";
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    matricNo: "",
    staffID: "",
    password: "",
    confirmPassword: ""
  });

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    // Prepare credentials based on role
    const credentials =
      role === "student"
        ? { matricNo: Number(formData.matricNo), password: formData.password.trim() }
        : { staffID: formData.staffID.trim(), password: formData.password.trim() };

    const response = await loginUser(credentials);

    if (response.status === "fail") throw new Error(response.message);

    // Normalize role: map "staff" -> "admin", convert to lowercase
    const backendRole = response.data.user.role.toLowerCase();
    const normalizedRole = backendRole === "staff" ? "admin" : backendRole;

    const userWithRole = { ...response.data.user, role: normalizedRole };

    // Store user + token in localStorage
    localStorage.setItem("user", JSON.stringify({ token: response.token, ...userWithRole }));

    // Toast notification
    toast({
      title: "Success",
      description: "Logged in successfully",
    });

    // Debug: check stored user
    // console.log("User stored in localStorage:", JSON.parse(localStorage.getItem("user")));

    // Navigate to dashboard based on role
    if (normalizedRole === "student") navigate("/student-dashboard");
    else if (normalizedRole === "admin") navigate("/admin-dashboard");

  } catch (err) {
    toast({
      title: "Error",
      description: err.message,
      variant: "destructive",
    });
  }
};

// Register New User
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      if (formData.password !== formData.confirmPassword) {
        throw new Error("Passwords do not match");
      }

      const response = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        matricNo: Number(formData.matricNo),
        password: formData.password.trim(),
        role: "student"
      });

      if (response.status === "fail") throw new Error(response.message);

      toast({ title: "Account created!", description: "You can now login" });
      setIsLogin(true); // switch back to login tab

    } catch (err) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };





  const RoleIcon = role === "student" ? GraduationCap : Users;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 flex items-center justify-center p-4">
      <div className="max-w-md mx-auto w-full">
        <div className="flex items-center mb-6">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className={`p-3 rounded-full ${role === "student" ? "bg-primary/10" : "bg-accent/10"}`}>
                <RoleIcon className={`h-8 w-8 ${role === "student" ? "text-primary" : "text-accent"}`} />
              </div>
            </div>
            <CardTitle className="text-2xl">{role === "student" ? "Student Portal" : "Staff Portal"}</CardTitle>
            <CardDescription>{isLogin ? "Sign in to your account" : "Create a new account"}</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={isLogin ? "login" : "register"} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login" onClick={() => setIsLogin(true)}>Login</TabsTrigger>
                {role === "student" && (<TabsTrigger value="register" onClick={() => setIsLogin(false)}>Register</TabsTrigger>)}
              </TabsList>
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  {role === "student" ? (
                    <div>
                      <Label htmlFor="matricNo">Matric No</Label>
                      <Input id="matricNo" name="matricNo" type="number" placeholder="123456" value={formData.matricNo} onChange={handleInputChange} required />
                    </div>
                  ) : (
                    <div>
                      <Label htmlFor="staffID">Staff ID</Label>
                      <Input id="staffID" name="staffID" type="text" placeholder="ADM001" value={formData.staffID} onChange={handleInputChange} required />
                    </div>
                  )}
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" value={formData.password} onChange={handleInputChange} required />
                  </div>
                  <Button type="submit" className="w-full">Sign In</Button>
                </form>
              </TabsContent>
              {/* Register User */}
              {role === "student" && (
                <TabsContent value="register">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" name="name" type="text" placeholder="John Doe" value={formData.name} onChange={handleInputChange} required />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" placeholder="your.email@gmail.com" value={formData.email} onChange={handleInputChange} required />
                    </div>
                    <div>
                      <Label htmlFor="matricNo">Matric No</Label>
                      <Input id="matricNo" name="matricNo" type="number" placeholder="191000000" value={formData.matricNo} onChange={handleInputChange} required />
                    </div>
                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" name="password" type="password" value={formData.password} onChange={handleInputChange} required />
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input id="confirmPassword" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleInputChange} required />
                    </div>
                    <Button type="submit" className="w-full">Create Account</Button>
                  </form>
                </TabsContent>
              )}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
