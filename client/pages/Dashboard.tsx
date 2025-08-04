import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plus,
  FileText,
  Clock,
  Star,
  TrendingUp,
  Calendar,
  Target,
  Award,
  Brain,
  Search,
  Filter,
  Download,
  Eye,
  MoreHorizontal,
  Activity,
  Users,
  Zap,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  LineChart
} from "lucide-react";
import { format, subDays, subMonths, isAfter } from "date-fns";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";

// Mock interview data with enhanced structure
const mockInterviews = [
  {
    id: "int_1",
    date: new Date(2024, 0, 15),
    role: "Senior Frontend Developer",
    company: "TechCorp",
    score: 8.7,
    duration: 45,
    feedback: "Excellent technical knowledge and communication skills. Great problem-solving approach.",
    questions: 8,
    categories: {
      technical: 9.2,
      communication: 8.5,
      problemSolving: 8.4,
      culturalFit: 8.7
    },
    status: "completed",
    improvement: 12
  },
  {
    id: "int_2",
    date: new Date(2024, 0, 10),
    role: "React Developer",
    company: "StartupXYZ",
    score: 7.8,
    duration: 40,
    feedback: "Strong React knowledge. Could improve on system design questions.",
    questions: 6,
    categories: {
      technical: 8.5,
      communication: 7.2,
      problemSolving: 7.8,
      culturalFit: 7.5
    },
    status: "completed",
    improvement: 8
  },
  {
    id: "int_3",
    date: new Date(2024, 0, 5),
    role: "Full Stack Engineer",
    company: "BigTech Inc",
    score: 6.9,
    duration: 50,
    feedback: "Good understanding of concepts. Practice more system design and algorithms.",
    questions: 10,
    categories: {
      technical: 7.2,
      communication: 6.8,
      problemSolving: 6.5,
      culturalFit: 7.1
    },
    status: "completed",
    improvement: -3
  },
  {
    id: "int_4",
    date: new Date(2024, 0, 1),
    role: "Frontend Developer",
    company: "WebSolutions",
    score: 6.2,
    duration: 35,
    feedback: "Basic knowledge is good. Need to work on advanced concepts and confidence.",
    questions: 5,
    categories: {
      technical: 6.0,
      communication: 6.1,
      problemSolving: 6.5,
      culturalFit: 6.2
    },
    status: "completed",
    improvement: 0
  }
];

const goals = [
  { id: 1, title: "Reach 8.5 average score", current: 7.4, target: 8.5, deadline: "Feb 28" },
  { id: 2, title: "Complete 10 interviews", current: 4, target: 10, deadline: "Mar 15" },
  { id: 3, title: "Improve communication score", current: 7.2, target: 8.0, deadline: "Feb 20" }
];

const recentActivities = [
  { id: 1, type: "interview", message: "Completed interview for Senior Frontend Developer", time: "2 hours ago" },
  { id: 2, type: "achievement", message: "Reached 8+ score milestone!", time: "1 day ago" },
  { id: 3, type: "practice", message: "Practiced React interview questions", time: "3 days ago" },
  { id: 4, type: "goal", message: "Updated goal: Reach 8.5 average score", time: "5 days ago" }
];

export default function Dashboard() {
  const [interviews, setInterviews] = useState(mockInterviews);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [timeFilter, setTimeFilter] = useState("all");
  const navigate = useNavigate();
  const { user } = useAuth();
  const { currentTheme } = useTheme();

  const filteredInterviews = interviews.filter(interview => {
    const matchesSearch = interview.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         interview.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || interview.role.toLowerCase().includes(roleFilter);
    const matchesTime = timeFilter === "all" || 
                       (timeFilter === "week" && isAfter(interview.date, subDays(new Date(), 7))) ||
                       (timeFilter === "month" && isAfter(interview.date, subMonths(new Date(), 1)));
    return matchesSearch && matchesRole && matchesTime;
  });

  const stats = {
    totalInterviews: interviews.length,
    averageScore: interviews.reduce((sum, int) => sum + int.score, 0) / interviews.length,
    lastInterview: interviews.length > 0 ? interviews[0].date : null,
    totalDuration: interviews.reduce((sum, int) => sum + int.duration, 0),
    improvement: interviews.length > 1 ? interviews[0].score - interviews[interviews.length - 1].score : 0,
    bestScore: Math.max(...interviews.map(int => int.score)),
    completedThisWeek: interviews.filter(int => isAfter(int.date, subDays(new Date(), 7))).length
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

      <Navigation />
      
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Welcome back, {user?.email?.split('@')[0] || 'User'}! 👋
            </h1>
            <p className="text-xl text-slate-600">
              Here's your interview performance overview
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="lg">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button
              size="lg"
              onClick={() => navigate("/interview-setup")}
              className={`${currentTheme.colors.gradient} ${currentTheme.colors.gradientHover}`}
            >
              <Plus className="w-4 h-4 mr-2" />
              New Interview
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600">Total Interviews</CardTitle>
                <FileText className="w-4 h-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{stats.totalInterviews}</div>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +{stats.completedThisWeek} this week
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600">Average Score</CardTitle>
                <Star className="w-4 h-4 text-yellow-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{stats.averageScore.toFixed(1)}</div>
              <p className={`text-sm flex items-center mt-1 ${stats.improvement > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stats.improvement > 0 ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {stats.improvement > 0 ? '+' : ''}{stats.improvement.toFixed(1)} improvement
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600">Best Score</CardTitle>
                <Award className="w-4 h-4 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{stats.bestScore.toFixed(1)}</div>
              <p className="text-sm text-slate-500 mt-1">Personal best achieved</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600">Total Practice Time</CardTitle>
                <Clock className="w-4 h-4 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{Math.floor(stats.totalDuration / 60)}h {stats.totalDuration % 60}m</div>
              <p className="text-sm text-slate-500 mt-1">Time invested in practice</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Performance Chart */}
          <Card className="lg:col-span-2 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="w-5 h-5 text-blue-600" />
                Performance Trend
              </CardTitle>
              <CardDescription>Your interview scores over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between gap-2 p-4">
                {interviews.slice().reverse().map((interview, index) => (
                  <div key={interview.id} className="flex flex-col items-center gap-2">
                    <div className="text-xs text-slate-600">{interview.score.toFixed(1)}</div>
                    <div 
                      className="w-8 bg-gradient-to-t from-blue-600 to-indigo-600 rounded-t-md hover:from-blue-700 hover:to-indigo-700 transition-colors cursor-pointer"
                      style={{ height: `${(interview.score / 10) * 200}px` }}
                      title={`${interview.role} - ${interview.score.toFixed(1)}`}
                    ></div>
                    <div className="text-xs text-slate-500 transform -rotate-45 origin-top-left">
                      {format(interview.date, "MMM d")}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Goals Progress */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-600" />
                Goals Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {goals.map((goal) => (
                <div key={goal.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{goal.title}</span>
                    <span className="text-slate-500">{goal.deadline}</span>
                  </div>
                  <Progress value={(goal.current / goal.target) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>{goal.current} / {goal.target}</span>
                    <span>{Math.round((goal.current / goal.target) * 100)}%</span>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full mt-4">
                <Plus className="w-3 h-3 mr-2" />
                Add Goal
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 mb-8">
          {/* Category Breakdown */}
          <Card className="lg:col-span-2 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5 text-purple-600" />
                Performance by Category
              </CardTitle>
              <CardDescription>Average scores across different areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Technical Skills", score: 8.2, color: "bg-blue-500" },
                  { name: "Communication", score: 7.7, color: "bg-green-500" },
                  { name: "Problem Solving", score: 7.3, color: "bg-purple-500" },
                  { name: "Cultural Fit", score: 7.4, color: "bg-orange-500" }
                ].map((category) => (
                  <div key={category.name} className="flex items-center gap-4">
                    <div className="w-16 text-sm font-medium">{category.score.toFixed(1)}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-700">{category.name}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${category.color}`}
                          style={{ width: `${(category.score / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="lg:col-span-2 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-600" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === 'interview' ? 'bg-blue-500' :
                      activity.type === 'achievement' ? 'bg-green-500' :
                      activity.type === 'practice' ? 'bg-purple-500' : 'bg-orange-500'
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-900">{activity.message}</p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interview History */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-slate-700" />
                  Interview History
                </CardTitle>
                <CardDescription>Track your progress and review feedback</CardDescription>
              </div>
              <div className="flex gap-3 w-full lg:w-auto">
                <Input
                  placeholder="Search interviews..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="lg:w-64"
                />
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="lg:w-48">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="frontend">Frontend</SelectItem>
                    <SelectItem value="backend">Backend</SelectItem>
                    <SelectItem value="fullstack">Full Stack</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">All Interviews</TabsTrigger>
                <TabsTrigger value="recent">Recent</TabsTrigger>
                <TabsTrigger value="highest">Top Scores</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-6">
                <InterviewTable interviews={filteredInterviews} />
              </TabsContent>
              
              <TabsContent value="recent" className="mt-6">
                <InterviewTable 
                  interviews={filteredInterviews
                    .filter(int => isAfter(int.date, subDays(new Date(), 30)))
                    .sort((a, b) => b.date.getTime() - a.date.getTime())
                  } 
                />
              </TabsContent>
              
              <TabsContent value="highest" className="mt-6">
                <InterviewTable 
                  interviews={filteredInterviews
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 10)
                  } 
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InterviewTable({ interviews }: { interviews: typeof mockInterviews }) {
  const navigate = useNavigate();

  if (interviews.length === 0) {
    return (
      <Card className="p-12 text-center border-dashed">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No interviews found</h3>
        <p className="text-slate-600 mb-6">Start your interview practice journey today!</p>
        <Button onClick={() => navigate("/interview-setup")} className="bg-gradient-to-r from-blue-600 to-indigo-600">
          <Plus className="w-4 h-4 mr-2" />
          Start Your First Interview
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {interviews.map((interview) => (
        <Card key={interview.id} className="hover:shadow-md transition-all duration-300 border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-lg">{interview.role}</h3>
                  <Badge variant="secondary">{interview.company}</Badge>
                  <Badge variant={interview.score >= 8 ? "default" : interview.score >= 6 ? "secondary" : "destructive"}>
                    {interview.score.toFixed(1)} ⭐
                  </Badge>
                </div>
                <div className="flex items-center gap-6 text-sm text-slate-600">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {format(interview.date, "MMM d, yyyy")}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {interview.duration} min
                  </span>
                  <span className="flex items-center gap-1">
                    <Brain className="w-3 h-3" />
                    {interview.questions} questions
                  </span>
                </div>
                <p className="text-slate-700 line-clamp-2">{interview.feedback}</p>
              </div>
              
              <div className="flex items-center gap-3">
                {interview.improvement !== 0 && (
                  <div className={`flex items-center gap-1 text-sm px-2 py-1 rounded ${
                    interview.improvement > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {interview.improvement > 0 ? <TrendingUp className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {interview.improvement > 0 ? '+' : ''}{interview.improvement}%
                  </div>
                )}
                <Button variant="outline" size="sm">
                  <Eye className="w-3 h-3 mr-2" />
                  View Details
                </Button>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
