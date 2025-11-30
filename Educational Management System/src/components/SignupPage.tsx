import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { User, Mail, Lock, Phone } from "lucide-react";

interface SignUpProps {
  setAuthView: (view: "login" | "signup") => void;
}

export default function SignUpPage({ setAuthView }: SignUpProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // 🔥 Force red & green colors overriding UI library
  const injectedStyles = `
    .signup-error { color: #e02424 !important; }
    .signup-success { color: #16a34a !important; }
  `;

  const validate = () => {
    const newErrors = { name: "", phone: "", email: "", password: "", confirmPassword: "" };
    let isValid = true;

    if (!/^[A-Za-z ]+$/.test(name)) {
      newErrors.name = "Name must contain only alphabets";
      isValid = false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Phone number must be 10 digits";
      isValid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
      newErrors.email = "Enter a valid email address";
      isValid = false;
    }

    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    setSuccessMessage("");
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMessage(`Account created successfully! Your Student ID is ${data.studentId}`);

        setName("");
        setPhone("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");

        setTimeout(() => setAuthView("login"), 1500);
      } else {
        setServerError(data.message || data.error || "Signup failed");
      }
    } catch (err) {
      setServerError("Cannot connect to backend server");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <style>{injectedStyles}</style>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-3xl text-center font-bold">Create Account</CardTitle>
              <p className="text-center text-gray-500">Join EduPortal and access your courses</p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">

                {/* FULL NAME */}
                <div>
                  <Label>Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-gray-400 h-4" />
                    <Input
                      className={`pl-10 ${errors.name ? "border-red-600" : ""}`}
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors({ ...errors, name: "" });
                      }}
                      required
                    />
                  </div>
                  {errors.name && <p className="signup-error text-sm mt-1 font-semibold">{errors.name}</p>}
                </div>

                {/* PHONE */}
                <div>
                  <Label>Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 text-gray-400 h-4" />
                    <Input
                      className={`pl-10 ${errors.phone ? "border-red-600" : ""}`}
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors({ ...errors, phone: "" });
                      }}
                      required
                    />
                  </div>
                  {errors.phone && <p className="signup-error text-sm mt-1 font-semibold">{errors.phone}</p>}
                </div>

                {/* EMAIL */}
                <div>
                  <Label>Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 text-gray-400 h-4" />
                    <Input
                      className={`pl-10 ${errors.email ? "border-red-600" : ""}`}
                      type="email"
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors({ ...errors, email: "" });
                      }}
                      required
                    />
                  </div>
                  {errors.email && <p className="signup-error text-sm mt-1 font-semibold">{errors.email}</p>}
                </div>

                {/* PASSWORD */}
                <div>
                  <Label>Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 text-gray-400 h-4" />
                    <Input
                      type="password"
                      className={`pl-10 ${errors.password ? "border-red-600" : ""}`}
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setErrors({ ...errors, password: "" });
                      }}
                      required
                    />
                  </div>
                  {errors.password && <p className="signup-error text-sm mt-1 font-semibold">{errors.password}</p>}
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <Label>Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 text-gray-400 h-4" />
                    <Input
                      type="password"
                      className={`pl-10 ${errors.confirmPassword ? "border-red-600" : ""}`}
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setErrors({ ...errors, confirmPassword: "" });
                      }}
                      required
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="signup-error text-sm mt-1 font-semibold">{errors.confirmPassword}</p>
                  )}
                </div>

                {/* SERVER ERROR */}
                {serverError && <p className="signup-error text-sm mt-1 font-semibold">{serverError}</p>}

                {/* SUBMIT BUTTON */}
                <Button className="w-full mt-2" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating account..." : "Sign Up"}
                </Button>

                {/* SUCCESS MESSAGE */}
                {successMessage && (
                  <p className="signup-success text-sm font-semibold mt-2 text-center">{successMessage}</p>
                )}

              </form>

              <p className="text-center text-sm mt-4 text-gray-600">
                Already have an account?{" "}
                <button className="text-blue-600 font-semibold hover:underline" onClick={() => setAuthView("login")}>
                  Login
                </button>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
