import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { extractTextFromPDF } from "./utils/pdfExtract";
import { summarizeSyllabus } from "./utils/summarize";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  }
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/extract", upload.any(), async (req, res) => {
    try {
      let syllabusText = "";
      const files = req.files as Express.Multer.File[] | undefined;
      const pdfFile = files?.find(f => f.fieldname === 'file');

      if (pdfFile) {
        syllabusText = await extractTextFromPDF(pdfFile.buffer);
      } else if (req.body && req.body.text && typeof req.body.text === 'string') {
        syllabusText = req.body.text;
      } else {
        return res.status(400).json({ 
          success: false, 
          error: "Please provide a PDF file or paste syllabus text" 
        });
      }

      if (!syllabusText.trim()) {
        return res.status(400).json({ 
          success: false, 
          error: "Could not extract text from the provided input" 
        });
      }

      const result = await summarizeSyllabus(syllabusText);
      
      return res.json({ 
        success: true, 
        data: result 
      });
    } catch (error: any) {
      console.error("Extraction error:", error);
      return res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to process syllabus" 
      });
    }
  });

  return httpServer;
}
