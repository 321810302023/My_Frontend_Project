import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import {
  Mic,
  Brain,
  FileText,
  BarChart3,
  Users,
  Zap,
  ArrowRight,
  Play,
  CheckCircle,
  Star,
  Sparkles
} from "lucide-react";

export default function Index() {
  const { isAuthenticated } = useAuth();
  const { currentTheme } = useTheme();
  const navigate = useNavigate();

  const handleStartInterview = () => {
    if (!isAuthenticated) {
      navigate('/login?needsAuth=true&redirect=/interview-setup');
    } else {
      navigate('/interview-setup');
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
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br ${currentTheme.colors.gradientBackground} rounded-full blur-3xl animate-pulse delay-500`}></div>
      </div>
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-32 pb-20 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <Badge variant="secondary" className={`mb-6 bg-${currentTheme.colors.backgroundTertiary} text-${currentTheme.colors.accent} border-${currentTheme.colors.border} hover:bg-opacity-80 transform hover:scale-105 transition-all duration-300 cursor-default`}>
            <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
            AI-Powered Interview Platform
          </Badge>

          <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold text-${currentTheme.colors.text} mb-6 leading-tight animate-fade-in`}>
            Your AI-Powered
            <span className={`bg-gradient-to-r ${currentTheme.colors.primary} bg-clip-text text-transparent block hover:opacity-80 transition-all duration-300 cursor-default`}>
              Interview Assistant
            </span>
          </h1>

          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-delay">
            Practice interviews with AI, get real-time feedback, and land your dream job.
            Personalized questions tailored to your skills and experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-delay-2">
            <Button
              size="lg"
              onClick={handleStartInterview}
              className={`${currentTheme.colors.gradient} ${currentTheme.colors.gradientHover} text-lg px-8 py-6 transform hover:scale-105 hover:shadow-2xl hover:shadow-${currentTheme.colors.accent}/25 transition-all duration-300 group`}
            >
              <Play className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Start Interview
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            <Button variant="outline" size="lg" className={`text-lg px-8 py-6 hover:bg-${currentTheme.colors.backgroundSecondary} hover:border-${currentTheme.colors.border} hover:text-${currentTheme.colors.accent} transform hover:scale-105 transition-all duration-300 group`}>
              <Play className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-sm text-slate-600 animate-fade-in-delay-3">
            <div className="flex items-center gap-2 group cursor-default transform hover:scale-110 transition-all duration-300">
              <CheckCircle className="w-4 h-4 text-green-500 group-hover:animate-pulse" />
              <span className="group-hover:text-green-600 transition-colors duration-300">1000+ interviews conducted</span>
            </div>
            <div className="flex items-center gap-2 group cursor-default transform hover:scale-110 transition-all duration-300">
              <Star className="w-4 h-4 text-yellow-500 group-hover:animate-spin" />
              <span className="group-hover:text-yellow-600 transition-colors duration-300">4.9/5 success rate</span>
            </div>
            <div className="flex items-center gap-2 group cursor-default transform hover:scale-110 transition-all duration-300">
              <Users className="w-4 h-4 text-blue-500 group-hover:animate-bounce" />
              <span className="group-hover:text-blue-600 transition-colors duration-300">500+ happy users</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 hover:text-blue-600 transition-colors duration-300 cursor-default">
            Why Choose Intervox AI?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Experience the future of interview preparation with our cutting-edge AI technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group cursor-pointer transform hover:scale-105 hover:rotate-1">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                <Brain className="w-6 h-6 text-blue-600 group-hover:text-white group-hover:animate-pulse transition-all duration-300" />
              </div>
              <CardTitle className="text-xl group-hover:text-blue-600 transition-colors duration-300">AI-Generated Questions</CardTitle>
              <CardDescription className="group-hover:text-slate-700 transition-colors duration-300">
                Personalized interview questions based on your job role, experience, and skills using Gemini AI
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group cursor-pointer transform hover:scale-105 hover:-rotate-1">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                <Mic className="w-6 h-6 text-green-600 group-hover:text-white group-hover:animate-pulse transition-all duration-300" />
              </div>
              <CardTitle className="text-xl group-hover:text-green-600 transition-colors duration-300">Voice-to-Text</CardTitle>
              <CardDescription className="group-hover:text-slate-700 transition-colors duration-300">
                Practice speaking naturally with our advanced speech recognition technology
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group cursor-pointer transform hover:scale-105 hover:rotate-1">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:scale-110 transition-all duration-300">
                <BarChart3 className="w-6 h-6 text-purple-600 group-hover:text-white group-hover:animate-pulse transition-all duration-300" />
              </div>
              <CardTitle className="text-xl group-hover:text-purple-600 transition-colors duration-300">Real-time Feedback</CardTitle>
              <CardDescription className="group-hover:text-slate-700 transition-colors duration-300">
                Get instant, detailed feedback on your answers to improve your performance
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group cursor-pointer transform hover:scale-105 hover:-rotate-1">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-600 group-hover:scale-110 transition-all duration-300">
                <FileText className="w-6 h-6 text-orange-600 group-hover:text-white group-hover:animate-pulse transition-all duration-300" />
              </div>
              <CardTitle className="text-xl group-hover:text-orange-600 transition-colors duration-300">Resume Analysis</CardTitle>
              <CardDescription className="group-hover:text-slate-700 transition-colors duration-300">
                Upload your resume and get tailored questions that match your experience
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group cursor-pointer transform hover:scale-105 hover:rotate-1">
            <CardHeader>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600 group-hover:scale-110 transition-all duration-300">
                <Users className="w-6 h-6 text-red-600 group-hover:text-white group-hover:animate-pulse transition-all duration-300" />
              </div>
              <CardTitle className="text-xl group-hover:text-red-600 transition-colors duration-300">Progress Tracking</CardTitle>
              <CardDescription className="group-hover:text-slate-700 transition-colors duration-300">
                Monitor your improvement over time with detailed analytics and insights
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group cursor-pointer transform hover:scale-105 hover:-rotate-1">
            <CardHeader>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:scale-110 transition-all duration-300">
                <Zap className="w-6 h-6 text-indigo-600 group-hover:text-white group-hover:animate-pulse transition-all duration-300" />
              </div>
              <CardTitle className="text-xl group-hover:text-indigo-600 transition-colors duration-300">Quick Setup</CardTitle>
              <CardDescription className="group-hover:text-slate-700 transition-colors duration-300">
                Start practicing in minutes - just enter your details and begin your interview
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20 relative z-10">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-center text-white relative overflow-hidden group hover:from-blue-700 hover:to-indigo-700 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/25">
          {/* Animated background sparkles */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-ping"></div>
            <div className="absolute top-8 right-8 w-1 h-1 bg-white rounded-full animate-pulse delay-300"></div>
            <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-white rounded-full animate-ping delay-700"></div>
            <div className="absolute bottom-4 right-4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>

          <h2 className="text-4xl font-bold mb-4 group-hover:scale-105 transition-transform duration-300">
            Ready to Ace Your Next Interview?
          </h2>
          <p className="text-xl mb-8 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
            Join thousands of job seekers who have improved their interview skills with Intervox AI
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={handleStartInterview}
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 transform hover:scale-110 hover:shadow-xl transition-all duration-300 group/button relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Start Your First Interview
              <ArrowRight className="w-5 h-5 ml-2 group-hover/button:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 transform scale-x-0 group-hover/button:scale-x-100 transition-transform duration-300 origin-left"></div>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-slate-200 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0 group">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Mic className="w-5 h-5 text-white group-hover:animate-pulse" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-indigo-700 transition-all duration-300">
              Intervox AI
            </span>
          </div>
          <div className="flex items-center space-x-6 text-sm text-slate-600">
            <a href="#" className="hover:text-slate-900 transition-all duration-300 relative group">
              Privacy Policy
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="hover:text-slate-900 transition-all duration-300 relative group">
              Terms of Service
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="hover:text-slate-900 transition-all duration-300 relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8 hover:text-slate-700 transition-colors duration-300">
          © 2024 Intervox AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
