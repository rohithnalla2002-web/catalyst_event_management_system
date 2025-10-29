import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Mail, ArrowLeft, Lock } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast({ title: "Please enter your email address." });
      return;
    }
    setIsSending(true);

    try {
      await new Promise((r) => setTimeout(r, 600));
      toast({
        title: "Password reset link has been sent to your email",
        description: "Check your inbox and follow the instructions to reset your password.",
      });
    } catch (err) {
      toast({ title: "Failed to send reset link. Please try again.", variant: "destructive" });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 animate-fade-in p-4">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animation-delay-4000"></div>
      </div>

      <Card className="relative w-full max-w-md p-8 shadow-2xl border border-blue-100 bg-white/98 backdrop-blur-lg rounded-2xl">
        <div className="space-y-8">
          <div className="space-y-3 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full">
                <Mail className="h-6 w-6 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-blue-900">Forgot Password?</h1>
            <p className="text-sm text-blue-700">
              No worries! Enter your registered email and we'll send you a reset link
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fp-email" className="text-sm font-semibold text-blue-900">
                Email Address
              </Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-400 group-focus-within:text-blue-600 transition-colors" />
                <Input
                  id="fp-email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-10 h-12 bg-gradient-to-br from-blue-50 to-gray-50 border-2 border-blue-100 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 rounded-lg transition-all duration-200 text-gray-900"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSending}
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/50 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSending ? (
                <span className="flex items-center justify-center">
                  <span className="animate-spin mr-2">⟳</span>
                  Sending...
                </span>
              ) : (
                "Send Reset Link"
              )}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-blue-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-blue-600 font-medium">or</span>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={() => navigate("/login")}
            className="w-full h-12 border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 text-blue-600 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Button>
        </div>
      </Card>
    </div>
  );
}
