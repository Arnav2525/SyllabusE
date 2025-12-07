import OpenAI from "openai";
import type { SyllabusResult } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user

let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OpenAI API key is not configured. Please add your OPENAI_API_KEY secret.");
    }
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openaiClient;
}

const SYSTEM_PROMPT = `You are an expert at analyzing academic syllabi. Extract the following information from the provided syllabus text and return it as structured JSON.

Return a JSON object with these fields:
- instructorInfo: { name, email, phone, department } - Information about the instructor
- officeHours: [{ day, time, location }] - Office hours schedule
- gradingBreakdown: [{ component, percentage }] - How the grade is calculated
- majorDeadlines: [{ title, date, description }] - Important dates and deadlines
- weeklyTopics: [{ week, topic, readings }] - Week-by-week course schedule
- coursePolicies: [{ title, description }] - Attendance, academic integrity, late work policies, etc.

Guidelines:
- Extract as much information as available
- For missing information, use empty arrays or omit optional fields
- Keep descriptions concise but informative
- Format dates consistently (e.g., "January 15, 2024")
- For grading, include percentages where available
- Respond ONLY with valid JSON, no markdown or explanations`;

export async function summarizeSyllabus(text: string): Promise<SyllabusResult> {
  try {
    const openai = getOpenAIClient();
    
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Please analyze this syllabus and extract the structured information:\n\n${text}` }
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 4096,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from AI model");
    }

    const parsed = JSON.parse(content) as SyllabusResult;
    return parsed;
  } catch (error: any) {
    console.error("AI summarization error:", error);
    if (error.message?.includes("API key")) {
      throw new Error("OpenAI API key is not configured. Please add your OPENAI_API_KEY secret.");
    }
    throw new Error("Failed to analyze syllabus: " + error.message);
  }
}
