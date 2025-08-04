import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import {
  Mic,
  FileText,
  Briefcase,
  Clock,
  Brain,
  Play,
  Home,
  ArrowLeft,
  Upload,
  Check,
  Sparkles,
  Plus,
  X,
  Lightbulb,
  AlertCircle,
  CheckCircle,
  Eye,
  Download
} from "lucide-react";

// Skill suggestions database organized by job role keywords
const skillSuggestions = {
  frontend: [
    "JavaScript", "React", "Vue.js", "Angular", "TypeScript", "HTML5", "CSS3", "SASS/SCSS",
    "Tailwind CSS", "Bootstrap", "Webpack", "Vite", "Redux", "Next.js", "Nuxt.js", "Jest",
    "Cypress", "Responsive Design", "Git", "npm/yarn", "RESTful APIs", "GraphQL"
  ],
  backend: [
    "Node.js", "Python", "Java", "C#", "Go", "Rust", "PHP", "Ruby", "Express.js", "Django",
    "Flask", "Spring Boot", "ASP.NET", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker",
    "Kubernetes", "AWS", "Azure", "GCP", "Microservices", "RESTful APIs", "GraphQL"
  ],
  fullstack: [
    "JavaScript", "Python", "Node.js", "React", "Vue.js", "Angular", "Express.js", "Django",
    "PostgreSQL", "MongoDB", "Docker", "AWS", "Git", "RESTful APIs", "GraphQL", "TypeScript",
    "Redux", "Jest", "CI/CD", "Agile", "Scrum"
  ],
  mobile: [
    "React Native", "Flutter", "Swift", "Kotlin", "Java", "Dart", "iOS Development",
    "Android Development", "Xamarin", "Ionic", "Firebase", "Redux", "MobX", "REST APIs",
    "GraphQL", "Git", "App Store", "Google Play"
  ],
  devops: [
    "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Jenkins", "GitLab CI", "GitHub Actions",
    "Terraform", "Ansible", "Chef", "Puppet", "Linux", "Bash", "Python", "Monitoring",
    "Prometheus", "Grafana", "ELK Stack", "Nginx", "Apache"
  ],
  data: [
    "Python", "R", "SQL", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch",
    "Jupyter", "Matplotlib", "Seaborn", "Tableau", "Power BI", "Apache Spark", "Hadoop",
    "Kafka", "Airflow", "Statistics", "Machine Learning", "Deep Learning"
  ],
  product: [
    "Product Strategy", "User Research", "Market Analysis", "Roadmapping", "Agile", "Scrum",
    "JIRA", "Confluence", "Figma", "Sketch", "Analytics", "A/B Testing", "SQL", "Excel",
    "Stakeholder Management", "Go-to-Market", "Competitive Analysis"
  ],
  design: [
    "Figma", "Sketch", "Adobe XD", "Photoshop", "Illustrator", "InVision", "Principle",
    "Framer", "User Research", "Wireframing", "Prototyping", "User Testing", "Design Systems",
    "Typography", "Color Theory", "Accessibility", "Responsive Design"
  ],
  marketing: [
    "Digital Marketing", "SEO", "SEM", "Google Ads", "Facebook Ads", "Content Marketing",
    "Email Marketing", "Social Media", "Analytics", "Google Analytics", "HubSpot", "Salesforce",
    "A/B Testing", "Conversion Optimization", "Brand Management", "Market Research"
  ]
};

const getJobRoleCategory = (jobRole: string): string[] => {
  const role = jobRole.toLowerCase();
  let suggestions: string[] = [];

  if (role.includes('frontend') || role.includes('front-end') || role.includes('react') || role.includes('vue') || role.includes('angular')) {
    suggestions = [...skillSuggestions.frontend];
  } else if (role.includes('backend') || role.includes('back-end') || role.includes('api') || role.includes('server')) {
    suggestions = [...skillSuggestions.backend];
  } else if (role.includes('full') || role.includes('fullstack') || role.includes('full-stack')) {
    suggestions = [...skillSuggestions.fullstack];
  } else if (role.includes('mobile') || role.includes('ios') || role.includes('android') || role.includes('react native') || role.includes('flutter')) {
    suggestions = [...skillSuggestions.mobile];
  } else if (role.includes('devops') || role.includes('sre') || role.includes('infrastructure') || role.includes('platform')) {
    suggestions = [...skillSuggestions.devops];
  } else if (role.includes('data') || role.includes('analyst') || role.includes('scientist') || role.includes('ml') || role.includes('ai')) {
    suggestions = [...skillSuggestions.data];
  } else if (role.includes('product') || role.includes('pm')) {
    suggestions = [...skillSuggestions.product];
  } else if (role.includes('design') || role.includes('ui') || role.includes('ux')) {
    suggestions = [...skillSuggestions.design];
  } else if (role.includes('marketing') || role.includes('growth') || role.includes('seo')) {
    suggestions = [...skillSuggestions.marketing];
  } else {
    // Default suggestions for generic software roles
    suggestions = [
      "JavaScript", "Python", "React", "Node.js", "SQL", "Git", "Agile", "Problem Solving",
      "Communication", "Leadership", "Teamwork", "Critical Thinking"
    ];
  }

  return suggestions;
};

export default function InterviewSetup() {
  const [jobRole, setJobRole] = useState("");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState("");
  const [duration, setDuration] = useState("");
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [typingValue, setTypingValue] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const [showTypingSuggestions, setShowTypingSuggestions] = useState(false);
  const { isAuthenticated } = useAuth();
  const { currentTheme } = useTheme();
  const navigate = useNavigate();
  const skillsInputRef = useRef<HTMLInputElement>(null);

  const canStartInterview = jobRole && experience;

  useEffect(() => {
    // Update skills string when selectedSkills changes
    setSkills(selectedSkills.join(', '));
  }, [selectedSkills]);

  useEffect(() => {
    // Set default duration based on experience level
    if (experience && !duration) {
      if (experience.includes("Entry Level") || experience.includes("Mid Level")) {
        setDuration("30");
      } else if (experience.includes("Senior Level")) {
        setDuration("45");
      } else if (experience.includes("Lead/Principal")) {
        setDuration("60");
      }
    }
  }, [experience, duration]);

  useEffect(() => {
    // Show skill suggestions popup when job role is entered
    if (jobRole && selectedSkills.length === 0) {
      const timer = setTimeout(() => {
        setShowSkillSuggestions(true);
      }, 500); // Small delay to not be jarring

      return () => clearTimeout(timer);
    }
  }, [jobRole, selectedSkills.length]);

  const handleStartInterview = () => {
    if (!isAuthenticated) {
      // Redirect to login with authentication required message
      navigate('/login?needsAuth=true&redirect=/voice-interview');
      return;
    }

    if (canStartInterview) {
      navigate('/voice-interview');
    }
  };

  const addSkill = (skill: string) => {
    if (!selectedSkills.includes(skill)) {
      const newSkills = [...selectedSkills, skill];
      setSelectedSkills(newSkills);
      setSkills(newSkills.join(', '));
    }
  };

  const removeSkill = (skillToRemove: string) => {
    const newSkills = selectedSkills.filter(skill => skill !== skillToRemove);
    setSelectedSkills(newSkills);
    setSkills(newSkills.join(', '));
  };

  const getSuggestedSkills = () => {
    if (!jobRole) return [];
    const suggestions = getJobRoleCategory(jobRole);
    // Filter out already selected skills
    return suggestions.filter(skill => !selectedSkills.includes(skill));
  };

  const getAllSkills = () => {
    // Get all skills from all categories
    const allSkills = Object.values(skillSuggestions).flat();
    return [...new Set(allSkills)]; // Remove duplicates
  };

  const handleTypingChange = (value: string) => {
    setTypingValue(value);

    if (value.trim().length === 0) {
      setFilteredSuggestions([]);
      setShowTypingSuggestions(false);
      return;
    }

    // Filter skills based on typing
    const allSkills = getAllSkills();
    const roleSkills = getSuggestedSkills();

    // Prioritize role-specific skills, then all skills
    const prioritizedSkills = [...roleSkills, ...allSkills.filter(skill => !roleSkills.includes(skill))];

    const filtered = prioritizedSkills
      .filter(skill =>
        skill.toLowerCase().includes(value.toLowerCase()) &&
        !selectedSkills.includes(skill)
      )
      .slice(0, 10); // Limit to 10 suggestions

    setFilteredSuggestions(filtered);
    setShowTypingSuggestions(filtered.length > 0);
  };

  const handleSkillSelect = (skill: string) => {
    addSkill(skill);
    setTypingValue("");
    setFilteredSuggestions([]);
    setShowTypingSuggestions(false);
    if (skillsInputRef.current) {
      skillsInputRef.current.focus();
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ',' || e.key === 'Tab') && typingValue.trim()) {
      e.preventDefault();
      if (filteredSuggestions.length > 0 && (e.key === 'Enter' || e.key === 'Tab')) {
        // Add the first suggestion for Enter/Tab
        handleSkillSelect(filteredSuggestions[0]);
      } else {
        // Add the typed value as a custom skill
        const trimmedValue = typingValue.trim().replace(/,$/, ''); // Remove trailing comma
        if (trimmedValue) {
          addSkill(trimmedValue);
          setTypingValue("");
          setFilteredSuggestions([]);
          setShowTypingSuggestions(false);
        }
      }
    } else if (e.key === 'Escape') {
      setShowTypingSuggestions(false);
      setTypingValue("");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    handleTypingChange(value);
  };

  const handleFileUpload = () => {
    // Trigger local file input
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleLocalFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResumeUploaded(true);
      setUploadedFileName(file.name);
      setUploadedFile(file);

      // Create preview URL for PDF files
      if (file.type === 'application/pdf') {
        const url = URL.createObjectURL(file);
        setFilePreviewUrl(url);
      } else {
        setFilePreviewUrl("");
      }
    }
  };

  const removeUploadedFile = () => {
    setResumeUploaded(false);
    setUploadedFileName("");
    setUploadedFile(null);
    setShowPreview(false);

    // Clean up the object URL to prevent memory leaks
    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
      setFilePreviewUrl("");
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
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
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="hover:bg-blue-50 hover:text-blue-600 transition-all duration-300">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Back
        </Button>
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700 border-blue-200">
              <Briefcase className="w-4 h-4 mr-2" />
              Interview Setup
            </Badge>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Prepare Your Interview
            </h1>
            <p className="text-xl text-slate-600">
              Tell us about the role you're applying for and we'll generate personalized questions
            </p>
          </div>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-blue-600" />
                Interview Configuration
              </CardTitle>
              <CardDescription>
                Provide your details to get AI-generated questions tailored to your profile
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Job Role */}
              <div className="space-y-2">
                <Label htmlFor="job-role" className="text-base font-semibold">
                  Job Role *
                </Label>
                <Input
                  id="job-role"
                  placeholder="e.g., Software Engineer, Product Manager, Data Scientist"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  className="focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              {/* Experience Level */}
              <div className="space-y-2">
                <Label htmlFor="experience" className="text-base font-semibold">
                  Experience Level *
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  {["Entry Level (0-2 years)", "Mid Level (3-5 years)", "Senior Level (6-10 years)", "Lead/Principal (10+ years)"].map((level) => (
                    <Button
                      key={level}
                      variant={experience === level ? "default" : "outline"}
                      onClick={() => setExperience(level)}
                      className={`justify-start h-auto p-3 ${
                        experience === level 
                          ? "bg-blue-600 hover:bg-blue-700" 
                          : "hover:bg-blue-50 hover:border-blue-300"
                      }`}
                    >
                      <div className="text-left">
                        <div className="font-medium text-sm">{level.split(" (")[0]}</div>
                        <div className="text-xs opacity-70">({level.split(" (")[1]}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Key Skills */}
              <div className="space-y-3">
                <Label htmlFor="skills" className="text-base font-semibold">
                  Key Skills
                  <span className="text-sm font-normal text-slate-500 ml-2">(Optional)</span>
                </Label>

                {/* Job Role Skills Suggestion Alert */}
                {jobRole && selectedSkills.length === 0 && (
                  <Alert className="border-blue-200 bg-blue-50">
                    <Lightbulb className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-700">
                      <strong>💡 Tip:</strong> We've found {getSuggestedSkills().length} skills perfect for {jobRole} roles!
                      <Button
                        variant="link"
                        size="sm"
                        className="h-auto p-0 ml-1 text-blue-700 underline"
                        onClick={() => setShowSkillSuggestions(true)}
                      >
                        Browse suggestions
                      </Button>
                      {" "}or start typing to search.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Selected Skills Display */}
                {selectedSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    {selectedSkills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-blue-100 text-blue-800 border-blue-300 hover:bg-blue-200 transition-colors group cursor-pointer"
                        onClick={() => removeSkill(skill)}
                      >
                        {skill}
                        <X className="w-3 h-3 ml-1 group-hover:text-red-600 transition-colors" />
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="relative">
                  {/* Main typing input */}
                  <Input
                    ref={skillsInputRef}
                    id="skills"
                    placeholder={selectedSkills.length > 0
                      ? "Add more skills..."
                      : "Type skills (e.g., JavaScript, React, Python) - Press Enter or comma to add"
                    }
                    value={typingValue}
                    onChange={handleInputChange}
                    onKeyDown={handleInputKeyDown}
                    onFocus={() => {
                      if (typingValue.trim()) {
                        setShowTypingSuggestions(filteredSuggestions.length > 0);
                      }
                    }}
                    className="focus:border-blue-500 focus:ring-blue-500 pr-20"
                  />

                  {/* Real-time typing suggestions dropdown */}
                  {showTypingSuggestions && filteredSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                      <div className="p-2">
                        <div className="text-xs text-slate-500 mb-2 px-2">
                          {filteredSuggestions.length} suggestion{filteredSuggestions.length !== 1 ? 's' : ''} found
                        </div>
                        {filteredSuggestions.map((skill, index) => (
                          <Button
                            key={skill}
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSkillSelect(skill)}
                            className="w-full justify-start h-auto p-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                          >
                            <Plus className="w-3 h-3 mr-2 text-green-600" />
                            <span className="text-sm">
                              {skill.toLowerCase().includes(typingValue.toLowerCase()) ? (
                                <>
                                  {skill.substring(0, skill.toLowerCase().indexOf(typingValue.toLowerCase()))}
                                  <span className="bg-yellow-200 font-semibold">
                                    {skill.substring(
                                      skill.toLowerCase().indexOf(typingValue.toLowerCase()),
                                      skill.toLowerCase().indexOf(typingValue.toLowerCase()) + typingValue.length
                                    )}
                                  </span>
                                  {skill.substring(skill.toLowerCase().indexOf(typingValue.toLowerCase()) + typingValue.length)}
                                </>
                              ) : (
                                skill
                              )}
                            </span>
                            {index === 0 && (
                              <Badge variant="outline" className="ml-auto text-xs">
                                Press Enter
                              </Badge>
                            )}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Browse all suggestions button */}
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                    <Popover open={showSkillSuggestions} onOpenChange={setShowSkillSuggestions}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          title="Browse all suggestions"
                        >
                          <Lightbulb className="w-4 h-4 text-yellow-600" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-full p-0"
                        align="start"
                        side="bottom"
                        sideOffset={5}
                      >
                        <div className="p-4">
                          <div className="flex items-center gap-2 mb-3">
                            <Lightbulb className="w-4 h-4 text-yellow-600" />
                            <span className="text-sm font-medium text-slate-700">
                              {jobRole ? `All suggested skills for ${jobRole}` : "Enter a job role to see suggestions"}
                            </span>
                          </div>

                          {jobRole ? (
                            <ScrollArea className="h-48">
                              <div className="grid grid-cols-1 gap-1">
                                {getSuggestedSkills().slice(0, 30).map((skill) => (
                                  <Button
                                    key={skill}
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => addSkill(skill)}
                                    className="justify-start h-auto p-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                                  >
                                    <Plus className="w-3 h-3 mr-2 text-green-600" />
                                    <span className="text-sm">{skill}</span>
                                  </Button>
                                ))}
                              </div>

                              {getSuggestedSkills().length === 0 && selectedSkills.length > 0 && (
                                <div className="text-center py-4 text-sm text-slate-500">
                                  <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
                                  Great! You've selected skills for this role.
                                </div>
                              )}

                              {getSuggestedSkills().length > 30 && (
                                <div className="text-center pt-2 text-xs text-slate-500">
                                  And {getSuggestedSkills().length - 30} more suggestions...
                                </div>
                              )}
                            </ScrollArea>
                          ) : (
                            <div className="text-center py-6 text-sm text-slate-500">
                              <Brain className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                              Enter a job role above to see personalized skill suggestions
                            </div>
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-3 border">
                  <p className="text-sm text-slate-600 mb-2">
                    <strong>How to add skills:</strong>
                  </p>
                  <ul className="text-xs text-slate-500 space-y-1">
                    <li>• <strong>Type & Press Enter/Comma:</strong> Adds the skill or first suggestion</li>
                    <li>• <strong>Click suggestions:</strong> Select from the dropdown list</li>
                    <li>• <strong>Browse all:</strong> Click 💡 to see all {jobRole ? jobRole : 'role-specific'} suggestions</li>
                    <li>• <strong>Remove skills:</strong> Click the ✕ on any selected skill</li>
                  </ul>
                </div>
              </div>

              {/* Interview Duration */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  Interview Duration
                  <span className="text-sm font-normal text-slate-500 ml-2">
                    {experience ? "(Auto-selected based on experience)" : "(Optional)"}
                  </span>
                </Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { value: "15", label: "15 min", description: "Quick practice" },
                    { value: "30", label: "30 min", description: "Standard interview" },
                    { value: "45", label: "45 min", description: "In-depth session" },
                    { value: "60", label: "60 min", description: "Comprehensive" }
                  ].map((option) => (
                    <Button
                      key={option.value}
                      variant={duration === option.value ? "default" : "outline"}
                      onClick={() => setDuration(option.value)}
                      className={`h-auto p-4 flex flex-col items-center gap-2 ${
                        duration === option.value
                          ? "bg-blue-600 hover:bg-blue-700 border-blue-600"
                          : "hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span className="font-semibold">{option.label}</span>
                      </div>
                      <span className="text-xs opacity-80">{option.description}</span>
                    </Button>
                  ))}
                </div>
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-3 border border-green-200">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-green-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-green-800 font-medium mb-1">
                        {experience ? "Auto-Selected Duration (Click to Change):" : "Duration Recommendations:"}
                      </p>
                      <ul className="text-green-700 space-y-1 text-xs">
                        <li>
                          <strong>15 min:</strong> Perfect for quick skill assessment or specific topic practice
                        </li>
                        <li className={experience?.includes("Entry Level") || experience?.includes("Mid Level") ? "bg-blue-200 px-2 py-1 rounded font-semibold" : ""}>
                          <strong>30 min:</strong> Standard for Entry & Mid Level positions
                        </li>
                        <li className={experience?.includes("Senior Level") ? "bg-blue-200 px-2 py-1 rounded font-semibold" : ""}>
                          <strong>45 min:</strong> Recommended for Senior Level positions
                        </li>
                        <li className={experience?.includes("Lead/Principal") ? "bg-blue-200 px-2 py-1 rounded font-semibold" : ""}>
                          <strong>60 min:</strong> Comprehensive for Lead/Principal roles
                        </li>
                      </ul>
                      {experience && (
                        <p className="mt-2 text-blue-700 font-medium text-xs">
                          ✨ We've automatically selected the recommended duration for your experience level!
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Resume Upload */}
              <div className="space-y-2">
                <Label className="text-base font-semibold">
                  Resume Upload
                  <span className="text-sm font-normal text-slate-500 ml-2">(Optional)</span>
                </Label>

                {/* Upload Area */}
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  {resumeUploaded ? (
                    <div className="space-y-4">
                      <CheckCircle className="w-8 h-8 text-green-500 mx-auto" />
                      <div className="space-y-2">
                        <p className="text-green-600 font-medium">{uploadedFileName}</p>
                        <p className="text-sm text-slate-500">
                          File size: {uploadedFile ? (uploadedFile.size / 1024 / 1024).toFixed(2) : '0'} MB
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 justify-center">
                        {filePreviewUrl && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowPreview(true)}
                            className="hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Preview
                          </Button>
                        )}

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            if (uploadedFile) {
                              const url = URL.createObjectURL(uploadedFile);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = uploadedFile.name;
                              a.click();
                              URL.revokeObjectURL(url);
                            }
                          }}
                          className="hover:bg-green-50 hover:text-green-600"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={removeUploadedFile}
                          className="hover:bg-red-50 hover:text-red-600"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                      <p className="text-slate-600">Upload your resume from your computer</p>
                      <p className="text-sm text-slate-500">PDF, DOC, DOCX up to 10MB</p>

                      {/* Hidden file input for local uploads */}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleLocalFileChange}
                        className="hidden"
                      />

                      <Button
                        variant="outline"
                        onClick={handleFileUpload}
                        className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Choose File
                      </Button>

                      <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-start gap-2">
                          <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5" />
                          <div className="text-xs text-blue-700">
                            <p className="font-medium mb-1">💡 Upload Tips:</p>
                            <ul className="space-y-1 text-blue-600">
                              <li>• <strong>PDF files:</strong> Best for preserving formatting and can be previewed</li>
                              <li>• <strong>DOC/DOCX files:</strong> Accepted but no preview available</li>
                              <li>• <strong>File size:</strong> Keep under 10MB for optimal performance</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Enhanced Preview Modal */}
                {showPreview && filePreviewUrl && (
                  <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[95vh] flex flex-col border border-slate-200 overflow-hidden">
                      {/* Enhanced Modal Header */}
                      <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-slate-900">Resume Preview</h3>
                            <p className="text-sm text-slate-600">Preview your uploaded document</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowPreview(false)}
                          className="hover:bg-white hover:shadow-md transition-all duration-200 rounded-lg p-2"
                        >
                          <X className="w-5 h-5" />
                        </Button>
                      </div>

                      {/* Enhanced Modal Content */}
                      <div className="flex-1 p-6 bg-slate-50">
                        <div className="bg-white rounded-lg shadow-inner border border-slate-200 h-full overflow-hidden">
                          <iframe
                            src={filePreviewUrl}
                            className="w-full h-full min-h-[700px] rounded-lg"
                            title="Resume Preview"
                            style={{
                              border: 'none',
                              background: 'white'
                            }}
                          />
                        </div>
                      </div>

                      {/* Enhanced Modal Footer */}
                      <div className="flex items-center justify-between p-6 border-t border-slate-200 bg-white">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">{uploadedFileName}</p>
                            <p className="text-xs text-slate-500">
                              Size: {uploadedFile ? (uploadedFile.size / 1024 / 1024).toFixed(2) : '0'} MB •
                              Type: {uploadedFile?.type || 'PDF Document'}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <Button
                            variant="outline"
                            onClick={() => {
                              if (uploadedFile) {
                                const url = URL.createObjectURL(uploadedFile);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = uploadedFile.name;
                                a.click();
                                URL.revokeObjectURL(url);
                              }
                            }}
                            className="hover:bg-green-50 hover:text-green-700 hover:border-green-300 transition-all duration-200"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>

                          <Button
                            variant="default"
                            onClick={() => setShowPreview(false)}
                            className="bg-blue-600 hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Close Preview
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Click outside to close */}
                    <div
                      className="absolute inset-0 -z-10"
                      onClick={() => setShowPreview(false)}
                    />
                  </div>
                )}
              </div>

              {/* AI Generation Info */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-1">AI-Powered Question Generation</h4>
                    <p className="text-sm text-blue-700">
                      Our Gemini AI will analyze your profile and generate {duration ?
                        duration === "15" ? "3-5" :
                        duration === "30" ? "5-7" :
                        duration === "45" ? "7-10" :
                        duration === "60" ? "10-15" :
                        "5-10"
                      : "5-10"} personalized interview questions
                      tailored to your role, experience level, skills{duration ? ` and ${duration}-minute duration` : ""}.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8">
            <Button variant="outline" asChild className="flex-1">
              <Link to="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
            
            {canStartInterview ? (
              <Button
                onClick={handleStartInterview}
                className={`flex-1 ${currentTheme.colors.gradient} ${currentTheme.colors.gradientHover} transform hover:scale-105 transition-all duration-300`}
              >
                <Play className="w-4 h-4 mr-2" />
                Start Voice Interview
              </Button>
            ) : (
              <Button disabled className="flex-1">
                <Mic className="w-4 h-4 mr-2" />
                Complete Required Fields
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
