import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Mic, ArrowLeft, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { currentTheme } = useTheme();

  const needsAuth = searchParams.get('needsAuth') === 'true';
  const redirectTo = searchParams.get('redirect') || '/dashboard';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo);
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email, password);
    }
  };
  return (
    <div
      className={`min-h-screen relative overflow-hidden ${
        currentTheme.type === 'image'
          ? 'bg-slate-50'
          : `bg-gradient-to-br ${currentTheme.colors.background}`
      }`}
      style={currentTheme.type === 'image' ? {
        backgroundImage: currentTheme.backgroundImage,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      } : {}}
    >
      {/* Background overlay for image themes */}
      {currentTheme.type === 'image' && (
        <div className={`absolute inset-0 bg-gradient-to-br ${currentTheme.colors.background}`}></div>
      )}

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br ${currentTheme.colors.gradientBackground} rounded-full blur-3xl animate-pulse`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br ${currentTheme.colors.gradientBackground} rounded-full blur-3xl animate-pulse delay-1000`}></div>
      </div>

      {/* Navigation */}
      <div className="absolute top-6 left-6 z-10">
        <Button variant="ghost" size="sm" asChild className={`hover:bg-${currentTheme.colors.backgroundSecondary} hover:text-${currentTheme.colors.accent} transition-all duration-300`}>
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>

      <div className="flex items-center justify-center min-h-screen px-4 relative z-10">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="flex items-center justify-center space-x-3 mb-8 group cursor-pointer">
            <div className={`w-10 h-10 ${currentTheme.colors.gradient} rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-${currentTheme.colors.accent}/25`}>
              <Mic className="w-6 h-6 text-white group-hover:animate-pulse" />
            </div>
            <span className={`text-2xl font-bold bg-gradient-to-r ${currentTheme.colors.primary} bg-clip-text text-transparent group-hover:opacity-80 transition-all duration-300`}>
              Intervox AI
            </span>
          </Link>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader className="space-y-1 text-center">
              <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
              <CardDescription>
                Sign in to your account to continue practicing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {needsAuth && (
                <Alert className="border-blue-200 bg-blue-50">
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-blue-700">
                    You need to login to start a mock interview. Please sign in to continue.
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    placeholder="Enter your email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    placeholder="Enter your password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Button
                  type="submit"
                  className={`w-full ${currentTheme.colors.gradient} ${currentTheme.colors.gradientHover} transform hover:scale-105 transition-all duration-300`}
                  disabled={!email || !password}
                >
                  Sign In
                </Button>
              </form>

              <div className="text-center text-sm">
                Don't have an account?{" "}
                <Link to="/signup" className="text-blue-600 hover:underline">
                  Sign up
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
