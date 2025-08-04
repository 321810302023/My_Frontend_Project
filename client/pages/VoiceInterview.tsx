import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import {
  Mic,
  MicOff,
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Home,
  ArrowLeft,
  Volume2,
  Clock,
  MessageSquare
} from "lucide-react";

export default function VoiceInterview() {
  const [isRecording, setIsRecording] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const totalQuestions = 5;
  const progress = (currentQuestion / totalQuestions) * 100;
  const { currentTheme } = useTheme();

  const sampleQuestions = [
    "Tell me about yourself and your background.",
    "What are your greatest strengths and how do they relate to this role?",
    "Describe a challenging project you worked on and how you overcame obstacles.",
    "Where do you see yourself in 5 years?",
    "Why are you interested in this position and our company?"
  ];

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
            <Home className="w-4 h-4 mr-2" />
            Home
          </Link>
        </Button>
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700 border-blue-200">
              <MessageSquare className="w-4 h-4 mr-2" />
              Voice Interview Session
            </Badge>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Interview Practice
            </h1>
            <p className="text-xl text-slate-600">
              Practice with AI-generated questions tailored to your profile
            </p>
          </div>

          {/* Progress */}
          <Card className="mb-8 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Progress</CardTitle>
                  <CardDescription>Question {currentQuestion} of {totalQuestions}</CardDescription>
                </div>
                <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200">
                  {Math.round(progress)}% Complete
                </Badge>
              </div>
              <Progress value={progress} className="mt-4" />
            </CardHeader>
          </Card>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Question Card */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-blue-600" />
                  Current Question
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
                  <p className="text-lg text-slate-800 leading-relaxed">
                    {sampleQuestions[currentQuestion - 1]}
                  </p>
                </div>
                
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="hover:bg-blue-50">
                    <Play className="w-4 h-4 mr-2" />
                    Listen Again
                  </Button>
                  <Button variant="outline" size="sm" className="hover:bg-orange-50 hover:text-orange-600">
                    <SkipForward className="w-4 h-4 mr-2" />
                    Skip Question
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recording Card */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="w-5 h-5 text-green-600" />
                  Your Response
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Recording Button */}
                <div className="flex flex-col items-center space-y-4">
                  <Button
                    size="lg"
                    onClick={() => setIsRecording(!isRecording)}
                    className={`w-20 h-20 rounded-full transition-all duration-300 ${
                      isRecording 
                        ? "bg-red-500 hover:bg-red-600 animate-pulse" 
                        : "bg-green-500 hover:bg-green-600"
                    } transform hover:scale-110`}
                  >
                    {isRecording ? (
                      <MicOff className="w-8 h-8 text-white" />
                    ) : (
                      <Mic className="w-8 h-8 text-white" />
                    )}
                  </Button>
                  
                  <div className="text-center">
                    <p className="font-semibold text-slate-800">
                      {isRecording ? "Recording..." : "Click to Start Recording"}
                    </p>
                    {isRecording && (
                      <div className="flex items-center justify-center gap-2 mt-2 text-red-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-mono">00:45</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex gap-3 justify-center">
                  <Button variant="outline" size="sm" disabled={!isRecording}>
                    <Pause className="w-4 h-4 mr-2" />
                    Pause
                  </Button>
                  <Button variant="outline" size="sm">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Re-record
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Feedback Section */}
          {currentQuestion > 1 && (
            <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-700">AI Feedback - Previous Answer</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge className="bg-green-100 text-green-700 border-green-300">Strengths</Badge>
                    <p className="text-sm text-slate-700">Good structure and clear examples. Your confidence came through well.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="bg-orange-100 text-orange-700 border-orange-300">Suggestions</Badge>
                    <p className="text-sm text-slate-700">Try to be more specific about quantifiable results and impact.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Button variant="outline" asChild>
              <Link to="/interview-setup">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Setup
              </Link>
            </Button>
            
            <div className="flex gap-3">
              {currentQuestion < totalQuestions ? (
                <Button
                  onClick={() => setCurrentQuestion(prev => prev + 1)}
                  className={`${currentTheme.colors.gradient} ${currentTheme.colors.gradientHover}`}
                >
                  Next Question
                  <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                </Button>
              ) : (
                <Button asChild className={`${currentTheme.colors.gradient} ${currentTheme.colors.gradientHover}`}>
                  <Link to="/dashboard">
                    Complete Interview
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
