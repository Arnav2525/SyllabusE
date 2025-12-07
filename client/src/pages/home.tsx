import { useState, useCallback, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Upload, FileText, ChevronDown, Download, AlertCircle, User, Clock, GraduationCap, Calendar, BookOpen, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/queryClient";
import type { SyllabusResult, ExtractResponse } from "@shared/schema";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"upload" | "paste">("upload");
  const [pastedText, setPastedText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [result, setResult] = useState<SyllabusResult | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const extractMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch("/api/extract", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to extract syllabus");
      }
      return response.json() as Promise<ExtractResponse>;
    },
    onSuccess: (data) => {
      if (data.success && data.data) {
        setResult(data.data);
        setExpandedSections(new Set(["instructorInfo", "officeHours", "gradingBreakdown", "majorDeadlines", "weeklyTopics", "coursePolicies"]));
      }
    },
  });

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === "application/pdf") {
      setSelectedFile(files[0]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setSelectedFile(files[0]);
    }
  }, []);

  const handleSubmit = useCallback(() => {
    const formData = new FormData();
    if (activeTab === "upload" && selectedFile) {
      formData.append("file", selectedFile);
    } else if (activeTab === "paste" && pastedText.trim()) {
      formData.append("text", pastedText);
    }
    extractMutation.mutate(formData);
  }, [activeTab, selectedFile, pastedText, extractMutation]);

  const toggleSection = useCallback((section: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  }, []);

  const handleDownloadJSON = useCallback(() => {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "syllabus-data.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [result]);

  const canSubmit = (activeTab === "upload" && selectedFile) || (activeTab === "paste" && pastedText.trim().length > 0);

  return (
    <div className="min-h-screen flex flex-col" data-testid="home-page">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0a0a0f]/80 border-b border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-center gap-3">
          <FileText className="w-7 h-7 text-purple-400" />
          <h1 className="text-xl sm:text-2xl font-bold tracking-wide">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Syllabus</span>
            <span className="text-white"> Extractor</span>
          </h1>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-purple-400 bg-clip-text text-transparent italic">Extract</span>
              <span className="text-white"> your syllabus</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-lg mx-auto">
              Upload a PDF and get a beautifully structured summary in seconds.
              <span className="text-purple-400"> Powered by AI.</span>
            </p>
          </div>

          <div className="bg-[#12121a] rounded-2xl border border-white/5 shadow-2xl shadow-purple-500/5 overflow-hidden">
            <div className="flex border-b border-white/5">
              <button
                onClick={() => setActiveTab("upload")}
                className={`flex-1 py-4 px-6 text-sm font-medium transition-all duration-300 ${
                  activeTab === "upload"
                    ? "bg-purple-500/10 text-purple-400 border-b-2 border-purple-500"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
                data-testid="tab-upload"
              >
                <Upload className="w-4 h-4 inline-block mr-2" />
                Upload PDF
              </button>
              <button
                onClick={() => setActiveTab("paste")}
                className={`flex-1 py-4 px-6 text-sm font-medium transition-all duration-300 ${
                  activeTab === "paste"
                    ? "bg-purple-500/10 text-purple-400 border-b-2 border-purple-500"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
                data-testid="tab-paste"
              >
                <FileText className="w-4 h-4 inline-block mr-2" />
                Paste Text
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {activeTab === "upload" ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative cursor-pointer border-2 border-dashed rounded-xl p-8 sm:p-12 transition-all duration-300 ${
                    isDragging
                      ? "border-purple-500 bg-purple-500/10"
                      : selectedFile
                      ? "border-green-500/50 bg-green-500/5"
                      : "border-slate-700 hover:border-blue-500/50 hover:bg-blue-500/5"
                  }`}
                  data-testid="dropzone"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                    data-testid="input-file"
                  />
                  <div className="flex flex-col items-center text-center">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                      selectedFile ? "bg-green-500/20" : "bg-slate-800"
                    }`}>
                      <Upload className={`w-8 h-8 ${selectedFile ? "text-green-400" : "text-purple-400"}`} />
                    </div>
                    {selectedFile ? (
                      <>
                        <p className="text-white font-medium mb-1">{selectedFile.name}</p>
                        <p className="text-slate-400 text-sm">Click to change file</p>
                      </>
                    ) : (
                      <>
                        <p className="text-white font-medium mb-1">Drop your syllabus here</p>
                        <p className="text-slate-500 text-sm">or click to browse · PDF files only</p>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <Textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste your syllabus text here..."
                  className="min-h-[240px] bg-[#0a0a0f] border-slate-700 text-white placeholder:text-slate-500 font-mono text-sm resize-none focus:border-blue-500/50 focus:ring-blue-500/20"
                  data-testid="textarea-paste"
                />
              )}

              <Button
                onClick={handleSubmit}
                disabled={!canSubmit || extractMutation.isPending}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-6 rounded-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                data-testid="button-submit"
              >
                {extractMutation.isPending ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Extracting...
                  </span>
                ) : (
                  "Generate Summary"
                )}
              </Button>

              {extractMutation.isError && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3" data-testid="error-message">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-400 text-sm">{extractMutation.error?.message || "An error occurred"}</p>
                </div>
              )}
            </div>
          </div>

          {result && (
            <div className="mt-8 space-y-3" data-testid="results-section">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Extracted Data</h3>
                <Button
                  onClick={handleDownloadJSON}
                  variant="outline"
                  className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10"
                  data-testid="button-download"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download JSON
                </Button>
              </div>

              <AccordionSection
                title="Instructor Information"
                icon={<User className="w-5 h-5" />}
                isExpanded={expandedSections.has("instructorInfo")}
                onToggle={() => toggleSection("instructorInfo")}
                testId="accordion-instructor"
              >
                {result.instructorInfo && (
                  <div className="space-y-2 text-sm">
                    {result.instructorInfo.name && <p><span className="text-slate-400">Name:</span> <span className="text-white">{result.instructorInfo.name}</span></p>}
                    {result.instructorInfo.email && <p><span className="text-slate-400">Email:</span> <span className="text-blue-400">{result.instructorInfo.email}</span></p>}
                    {result.instructorInfo.phone && <p><span className="text-slate-400">Phone:</span> <span className="text-white">{result.instructorInfo.phone}</span></p>}
                    {result.instructorInfo.department && <p><span className="text-slate-400">Department:</span> <span className="text-white">{result.instructorInfo.department}</span></p>}
                  </div>
                )}
              </AccordionSection>

              <AccordionSection
                title="Office Hours"
                icon={<Clock className="w-5 h-5" />}
                isExpanded={expandedSections.has("officeHours")}
                onToggle={() => toggleSection("officeHours")}
                testId="accordion-office-hours"
              >
                {result.officeHours && result.officeHours.length > 0 ? (
                  <div className="space-y-2">
                    {result.officeHours.map((oh, i) => (
                      <div key={i} className="text-sm bg-[#0a0a0f] rounded-lg p-3">
                        <p className="text-white font-medium">{oh.day} - {oh.time}</p>
                        {oh.location && <p className="text-slate-400">{oh.location}</p>}
                      </div>
                    ))}
                  </div>
                ) : <p className="text-slate-500 text-sm">No office hours found</p>}
              </AccordionSection>

              <AccordionSection
                title="Grading Breakdown"
                icon={<GraduationCap className="w-5 h-5" />}
                isExpanded={expandedSections.has("gradingBreakdown")}
                onToggle={() => toggleSection("gradingBreakdown")}
                testId="accordion-grading"
              >
                {result.gradingBreakdown && result.gradingBreakdown.length > 0 ? (
                  <div className="space-y-2">
                    {result.gradingBreakdown.map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-sm bg-[#0a0a0f] rounded-lg p-3">
                        <span className="text-white">{item.component}</span>
                        <span className="text-purple-400 font-semibold">{item.percentage}</span>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-slate-500 text-sm">No grading information found</p>}
              </AccordionSection>

              <AccordionSection
                title="Major Deadlines"
                icon={<Calendar className="w-5 h-5" />}
                isExpanded={expandedSections.has("majorDeadlines")}
                onToggle={() => toggleSection("majorDeadlines")}
                testId="accordion-deadlines"
              >
                {result.majorDeadlines && result.majorDeadlines.length > 0 ? (
                  <div className="space-y-2">
                    {result.majorDeadlines.map((dl, i) => (
                      <div key={i} className="text-sm bg-[#0a0a0f] rounded-lg p-3">
                        <div className="flex justify-between items-start">
                          <span className="text-white font-medium">{dl.title}</span>
                          <span className="text-blue-400 text-xs">{dl.date}</span>
                        </div>
                        {dl.description && <p className="text-slate-400 mt-1">{dl.description}</p>}
                      </div>
                    ))}
                  </div>
                ) : <p className="text-slate-500 text-sm">No deadlines found</p>}
              </AccordionSection>

              <AccordionSection
                title="Weekly Topics"
                icon={<BookOpen className="w-5 h-5" />}
                isExpanded={expandedSections.has("weeklyTopics")}
                onToggle={() => toggleSection("weeklyTopics")}
                testId="accordion-topics"
              >
                {result.weeklyTopics && result.weeklyTopics.length > 0 ? (
                  <div className="space-y-2">
                    {result.weeklyTopics.map((wt, i) => (
                      <div key={i} className="text-sm bg-[#0a0a0f] rounded-lg p-3">
                        <div className="flex gap-3">
                          <span className="text-purple-400 font-semibold min-w-[60px]">{wt.week}</span>
                          <div>
                            <p className="text-white">{wt.topic}</p>
                            {wt.readings && <p className="text-slate-400 text-xs mt-1">{wt.readings}</p>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-slate-500 text-sm">No weekly topics found</p>}
              </AccordionSection>

              <AccordionSection
                title="Course Policies"
                icon={<Shield className="w-5 h-5" />}
                isExpanded={expandedSections.has("coursePolicies")}
                onToggle={() => toggleSection("coursePolicies")}
                testId="accordion-policies"
              >
                {result.coursePolicies && result.coursePolicies.length > 0 ? (
                  <div className="space-y-2">
                    {result.coursePolicies.map((cp, i) => (
                      <div key={i} className="text-sm bg-[#0a0a0f] rounded-lg p-3">
                        <p className="text-white font-medium">{cp.title}</p>
                        <p className="text-slate-400 mt-1">{cp.description}</p>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-slate-500 text-sm">No course policies found</p>}
              </AccordionSection>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-white/5 bg-[#0a0a0f]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <FileText className="w-4 h-4" />
              <span>Syllabus Extractor</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-blue-400 transition-colors">About</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
              <a href="#" className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                GitHub
              </a>
            </div>
            <div className="text-sm text-slate-500">
              Made with <span className="text-red-400">❤</span>
            </div>
          </div>
        </div>
      </footer>

      {extractMutation.isPending && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50" data-testid="loading-overlay">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-purple-500/30 border-t-purple-500 animate-spin" />
            <p className="text-slate-400 text-sm">Extracting syllabus data...</p>
          </div>
        </div>
      )}
    </div>
  );
}

interface AccordionSectionProps {
  title: string;
  icon: React.ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  testId: string;
}

function AccordionSection({ title, icon, isExpanded, onToggle, children, testId }: AccordionSectionProps) {
  return (
    <div className="bg-[#12121a] rounded-xl border border-white/5 overflow-hidden" data-testid={testId}>
      <button
        onClick={onToggle}
        className="w-full px-4 sm:px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
        data-testid={`${testId}-toggle`}
      >
        <div className="flex items-center gap-3">
          <span className="text-purple-400">{icon}</span>
          <span className="text-white font-medium">{title}</span>
        </div>
        <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 sm:px-6 pb-4">{children}</div>
      </div>
    </div>
  );
}
