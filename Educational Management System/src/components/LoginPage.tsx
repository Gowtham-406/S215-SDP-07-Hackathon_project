import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { BookOpen, User, Lock } from "lucide-react";

interface LoginPageProps {
  onLogin: (user: { studentId: string; name: string; email?: string; phone?: string }) => void;
  setAuthView: (view: "login" | "signup") => void;
}


export default function LoginPage({ onLogin, setAuthView }: LoginPageProps) {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, password }),
      });

      const data = await res.json();

      if (data.success) {
        onLogin(data.user);
      } else {
        setErrorMessage(data.message || "Invalid Student ID or Password");
      }
    } catch (err) {
      console.error("Login fetch error:", err);
      setErrorMessage("Could not connect to server");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-primary rounded-full p-3">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold">EduPortal</h1>
          <p className="text-gray-600">Learning Management System</p>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Sign in to access your courses and assignments
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Student ID */}
              <div>
                <Label>Student ID</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-gray-400 h-4" />
                  <Input
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value);
                      setErrorMessage("");
                    }}
                    placeholder="Enter your student ID"
                    className={`pl-10 ${errorMessage ? "border-red-600" : ""}`}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <Label>Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-gray-400 h-4" />
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrorMessage("");
                    }}
                    placeholder="Enter your password"
                    className={`pl-10 ${errorMessage ? "border-red-600" : ""}`}
                    required
                  />
                </div>

                {/* Forgot Password */}
                <p
                  className="text-sm text-blue-600 mt-1 cursor-pointer hover:underline"
                  onClick={() => setAuthView("forgot")}
                >
                  Forgot Password?
                </p>
                {/* ERROR TEXT (Always RED) */}
                {errorMessage && (
                  <p
                    className="text-sm font-semibold mt-1"
                    style={{ color: "red", fontWeight: "600" }}
                  >
                    {errorMessage}
                  </p>
                )}
              </div>

              <Button className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {/* SIGN UP LINK */}
            <p className="text-center text-sm mt-4 text-gray-600">
              Don’t have an account?{" "}
              <button
                className="text-blue-600 font-semibold hover:underline"
                onClick={() => setAuthView("signup")}
              >
                Sign Up
              </button>
            </p>

          </CardContent>
        </Card>

      </div>
    </div>
  );
}
