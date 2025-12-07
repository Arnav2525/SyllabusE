import type { SyllabusResult } from "@shared/schema";

// Mock AI - generates realistic syllabus data based on input text patterns
export async function summarizeSyllabus(text: string): Promise<SyllabusResult> {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const lowerText = text.toLowerCase();
  
  // Extract instructor name if found
  const nameMatch = text.match(/(?:professor|prof\.?|dr\.?|instructor)[:\s]+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/i);
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = text.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  
  // Extract course name for context
  const courseMatch = text.match(/(?:course|class)[:\s]*([A-Z]{2,4}\s*\d{3,4}[A-Z]?)/i) || 
                      text.match(/([A-Z]{2,4}\s*\d{3,4}[A-Z]?)/);
  const courseName = courseMatch ? courseMatch[1] : "Course";

  // Build result based on text patterns
  const result: SyllabusResult = {
    instructorInfo: {
      name: nameMatch ? nameMatch[1] : "Dr. Sarah Johnson",
      email: emailMatch ? emailMatch[0] : "professor@university.edu",
      phone: phoneMatch ? phoneMatch[0] : undefined,
      department: lowerText.includes("computer") ? "Computer Science" :
                  lowerText.includes("math") ? "Mathematics" :
                  lowerText.includes("english") ? "English" :
                  lowerText.includes("history") ? "History" :
                  lowerText.includes("biology") ? "Biology" :
                  lowerText.includes("psychology") ? "Psychology" : "Academic Department"
    },
    officeHours: [
      { day: "Monday", time: "2:00 PM - 4:00 PM", location: "Room 301" },
      { day: "Wednesday", time: "10:00 AM - 12:00 PM", location: "Room 301" },
      { day: "Friday", time: "By appointment", location: "Virtual/Zoom" }
    ],
    gradingBreakdown: extractGradingBreakdown(text),
    majorDeadlines: extractDeadlines(text, courseName),
    weeklyTopics: extractWeeklyTopics(text),
    coursePolicies: extractPolicies(text)
  };

  return result;
}

function extractGradingBreakdown(text: string): Array<{ component: string; percentage: string }> {
  const grading: Array<{ component: string; percentage: string }> = [];
  
  // Try to find percentage patterns
  const percentagePatterns = [
    { pattern: /midterm[^%]*?(\d{1,2})%/i, component: "Midterm Exam" },
    { pattern: /final[^%]*?(\d{1,2})%/i, component: "Final Exam" },
    { pattern: /homework[^%]*?(\d{1,2})%/i, component: "Homework" },
    { pattern: /quiz(?:zes)?[^%]*?(\d{1,2})%/i, component: "Quizzes" },
    { pattern: /participation[^%]*?(\d{1,2})%/i, component: "Participation" },
    { pattern: /project[^%]*?(\d{1,2})%/i, component: "Project" },
    { pattern: /paper[^%]*?(\d{1,2})%/i, component: "Research Paper" },
    { pattern: /attendance[^%]*?(\d{1,2})%/i, component: "Attendance" },
  ];
  
  for (const { pattern, component } of percentagePatterns) {
    const match = text.match(pattern);
    if (match) {
      grading.push({ component, percentage: `${match[1]}%` });
    }
  }
  
  // If nothing found, use defaults
  if (grading.length === 0) {
    return [
      { component: "Homework Assignments", percentage: "25%" },
      { component: "Midterm Exam", percentage: "25%" },
      { component: "Final Exam", percentage: "30%" },
      { component: "Class Participation", percentage: "10%" },
      { component: "Final Project", percentage: "10%" }
    ];
  }
  
  return grading;
}

function extractDeadlines(text: string, courseName: string): Array<{ title: string; date: string; description?: string }> {
  const deadlines: Array<{ title: string; date: string; description?: string }> = [];
  
  // Look for date patterns
  const datePattern = /(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}(?:,?\s*\d{4})?/gi;
  const dates = text.match(datePattern) || [];
  
  if (dates.length > 0) {
    const uniqueDates = [...new Set(dates.slice(0, 5))];
    const titles = ["Assignment Due", "Midterm Exam", "Project Proposal", "Final Project", "Final Exam"];
    uniqueDates.forEach((date, i) => {
      deadlines.push({
        title: titles[i] || `Deadline ${i + 1}`,
        date: date.charAt(0).toUpperCase() + date.slice(1).toLowerCase(),
        description: `Important deadline for ${courseName}`
      });
    });
  }
  
  // If nothing found, use defaults
  if (deadlines.length === 0) {
    return [
      { title: "Midterm Exam", date: "October 15, 2024", description: "Covers chapters 1-6" },
      { title: "Research Paper Draft", date: "November 1, 2024", description: "First draft for peer review" },
      { title: "Final Project Due", date: "December 1, 2024", description: "Complete project submission" },
      { title: "Final Exam", date: "December 15, 2024", description: "Comprehensive final examination" }
    ];
  }
  
  return deadlines;
}

function extractWeeklyTopics(text: string): Array<{ week: string; topic: string; readings?: string }> {
  const weeklyTopics: Array<{ week: string; topic: string; readings?: string }> = [];
  
  // Try to find week patterns
  const weekPattern = /week\s*(\d+)[:\s-]+([^\n]+)/gi;
  let match;
  
  while ((match = weekPattern.exec(text)) !== null && weeklyTopics.length < 15) {
    weeklyTopics.push({
      week: `Week ${match[1]}`,
      topic: match[2].trim().substring(0, 100),
      readings: undefined
    });
  }
  
  // If nothing found, generate based on content
  if (weeklyTopics.length === 0) {
    const topics = [
      { topic: "Course Introduction & Overview", readings: "Syllabus, Chapter 1" },
      { topic: "Foundational Concepts", readings: "Chapter 2" },
      { topic: "Core Principles & Methods", readings: "Chapter 3" },
      { topic: "Theoretical Frameworks", readings: "Chapter 4" },
      { topic: "Practical Applications", readings: "Chapter 5" },
      { topic: "Case Studies & Analysis", readings: "Chapter 6" },
      { topic: "Midterm Review", readings: "Chapters 1-6 Review" },
      { topic: "Advanced Topics I", readings: "Chapter 7" },
      { topic: "Advanced Topics II", readings: "Chapter 8" },
      { topic: "Research Methods", readings: "Chapter 9" },
      { topic: "Contemporary Issues", readings: "Selected readings" },
      { topic: "Student Presentations", readings: "None" },
      { topic: "Final Review", readings: "All chapters" }
    ];
    
    topics.forEach((t, i) => {
      weeklyTopics.push({
        week: `Week ${i + 1}`,
        topic: t.topic,
        readings: t.readings
      });
    });
  }
  
  return weeklyTopics;
}

function extractPolicies(text: string): Array<{ title: string; description: string }> {
  const policies: Array<{ title: string; description: string }> = [];
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes("attendance")) {
    policies.push({
      title: "Attendance Policy",
      description: "Regular attendance is expected. More than 3 unexcused absences may affect your grade. Please notify the instructor in advance if you must miss class."
    });
  }
  
  if (lowerText.includes("late") || lowerText.includes("deadline")) {
    policies.push({
      title: "Late Work Policy",
      description: "Late assignments will be penalized 10% per day. Extensions may be granted with advance notice and valid documentation."
    });
  }
  
  if (lowerText.includes("academic") || lowerText.includes("integrity") || lowerText.includes("plagiarism")) {
    policies.push({
      title: "Academic Integrity",
      description: "All work must be your own. Plagiarism and cheating will result in a failing grade and may be reported to the Academic Integrity Office."
    });
  }
  
  if (lowerText.includes("accommodation") || lowerText.includes("disability")) {
    policies.push({
      title: "Disability Accommodations",
      description: "Students with documented disabilities should contact the Disability Services Office to arrange appropriate accommodations."
    });
  }
  
  // Add some defaults if nothing found
  if (policies.length < 2) {
    if (!policies.find(p => p.title.includes("Attendance"))) {
      policies.push({
        title: "Attendance Policy",
        description: "Students are expected to attend all class sessions. Excessive absences may impact your final grade."
      });
    }
    if (!policies.find(p => p.title.includes("Academic"))) {
      policies.push({
        title: "Academic Integrity",
        description: "Students must adhere to the university's academic integrity policy. All submitted work must be original."
      });
    }
    policies.push({
      title: "Communication",
      description: "The instructor will respond to emails within 24-48 hours during business days. Please use your university email for all correspondence."
    });
  }
  
  return policies;
}
