import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Star, Mail, Lock, HelpCircle } from "lucide-react";

interface LoginFormProps {
  onLogin: (email: string, password: string) => void;
  onGoogleLogin: () => void;
  onSignUp: () => void;
  onForgotPassword: () => void;
}

export default function LoginForm({ 
  onLogin, 
  onGoogleLogin, 
  onSignUp, 
  onForgotPassword 
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email, password);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Star className="w-8 h-8 text-primary" />
            <CardTitle className="text-2xl">Operators Store</CardTitle>
          </div>
          <CardDescription>
            Sign in to your account to access telecom products
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  data-testid="input-email"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  data-testid="input-password"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onForgotPassword}
                className="px-0 text-primary"
                data-testid="link-forgot-password"
              >
                Forgot Password?
              </Button>
            </div>

            <Button 
              type="submit" 
              className="w-full"
              disabled={!email || !password}
              data-testid="button-login"
            >
              Login
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            onClick={onGoogleLogin}
            className="w-full"
            data-testid="button-google-login"
          >
            <Mail className="mr-2 h-4 w-4" />
            Continue with Gmail
          </Button>

          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Button 
                variant="ghost" 
                onClick={onSignUp}
                className="px-0 font-medium text-primary"
                data-testid="link-signup"
              >
                Register
              </Button>
            </p>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => console.log('Contact admin for help')}
              className="text-xs"
              data-testid="button-contact-help"
            >
              <HelpCircle className="mr-1 h-3 w-3" />
              Contact Admin for Help
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}