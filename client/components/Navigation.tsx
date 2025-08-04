import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mic, LogOut, User, ChevronDown, Settings, BarChart3, FileText, Calendar, HelpCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import ThemeSelector from "@/components/ThemeSelector";

interface NavigationProps {
  variant?: "default" | "transparent";
}

export default function Navigation({ variant = "default" }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
  const { currentTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      variant === "transparent" 
        ? "bg-transparent" 
        : isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg" 
          : "bg-transparent"
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className={`w-10 h-10 ${currentTheme.colors.gradient} rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-${currentTheme.colors.accent}/25`}>
              <Mic className="w-6 h-6 text-white group-hover:animate-pulse" />
            </div>
            <span className={`text-2xl font-bold bg-gradient-to-r ${currentTheme.colors.primary} bg-clip-text text-transparent group-hover:opacity-80 transition-all duration-300`}>
              Intervox AI
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href="#features" className={`hover:text-slate-900 transition-all duration-300 relative group ${
              isScrolled ? "text-slate-700" : "text-slate-600"
            }`}>
              Features
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r ${currentTheme.colors.primary} group-hover:w-full transition-all duration-300`}></span>
            </a>
            <a href="#how-it-works" className={`hover:text-slate-900 transition-all duration-300 relative group ${
              isScrolled ? "text-slate-700" : "text-slate-600"
            }`}>
              How it Works
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r ${currentTheme.colors.primary} group-hover:w-full transition-all duration-300`}></span>
            </a>
            <a href="#pricing" className={`hover:text-slate-900 transition-all duration-300 relative group ${
              isScrolled ? "text-slate-700" : "text-slate-600"
            }`}>
              Pricing
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r ${currentTheme.colors.primary} group-hover:w-full transition-all duration-300`}></span>
            </a>

            {/* Themes Dropdown */}
            <ThemeSelector />

            {isAuthenticated ? (
              <>
                {/* Dashboard Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className={`hover:bg-${currentTheme.colors.backgroundSecondary} hover:text-${currentTheme.colors.accent} transition-all duration-300 ${
                      isScrolled ? "text-slate-700" : "text-slate-600"
                    }`}>
                      <User className="w-4 h-4 mr-2" />
                      Dashboard
                      <ChevronDown className="w-3 h-3 ml-2" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Your Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard" className="flex items-center">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/interview-setup" className="flex items-center">
                        <FileText className="w-4 h-4 mr-2" />
                        New Interview
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/interview-history" className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Interview History
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/settings" className="flex items-center">
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/help" className="flex items-center">
                        <HelpCircle className="w-4 h-4 mr-2" />
                        Help & Support
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600">
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild className={`hover:bg-${currentTheme.colors.backgroundSecondary} hover:text-${currentTheme.colors.accent} transition-all duration-300 ${
                  isScrolled ? "text-slate-700" : "text-slate-600"
                }`}>
                  <Link to="/login">Sign In</Link>
                </Button>
                <Button size="sm" className={`${currentTheme.colors.gradient} ${currentTheme.colors.gradientHover} transform hover:scale-105 hover:shadow-lg hover:shadow-${currentTheme.colors.accent}/25 transition-all duration-300`} asChild>
                  <Link to="/signup">Get Started</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
