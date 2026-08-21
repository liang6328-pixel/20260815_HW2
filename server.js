import 'dotenv/config.js';
import express from 'express';
import multer from 'multer';
import cors from 'cors';
import * as fs from 'fs';
import * as path from 'path';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// DeepSeek API configuration
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

// Multer setup for file uploads
const upload = multer({ storage: multer.memoryStorage() });

// Helper: Extract text from PDF
async function extractTextFromPDF(buffer) {
  try {
    const data = await pdfParse(buffer);
    return data.text;
  } catch (error) {
    throw new Error(`PDF parsing failed: ${error.message}`);
  }
}

// Helper: Extract text from DOCX
async function extractTextFromDOCX(buffer) {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    throw new Error(`DOCX parsing failed: ${error.message}`);
  }
}

// Helper: Extract text from TXT
function extractTextFromTXT(buffer) {
  try {
    return buffer.toString('utf-8');
  } catch (error) {
    throw new Error(`TXT parsing failed: ${error.message}`);
  }
}

// Helper: Extract text from any resume file
async function extractResumeText(file) {
  const ext = path.extname(file.originalname).toLowerCase();

  if (ext === '.pdf') {
    return await extractTextFromPDF(file.buffer);
  } else if (ext === '.docx') {
    return await extractTextFromDOCX(file.buffer);
  } else if (ext === '.txt') {
    return extractTextFromTXT(file.buffer);
  } else {
    throw new Error(`Unsupported file type: ${ext}`);
  }
}

// Helper: Evaluate resume with DeepSeek
async function evaluateResume(resumeText, criteria) {
  const filterPrompt = buildFilterPrompt(criteria);

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: [
          {
            role: 'user',
            content: `${filterPrompt}\n\nResume:\n${resumeText}`,
          },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`DeepSeek API error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const responseText = data.choices?.[0]?.message?.content || '';

    // Parse the response to extract match status and reasoning
    const isMatch =
      responseText.toLowerCase().includes('match: yes') ||
      responseText.toLowerCase().includes('verdict: match');
    const explanation = extractExplanation(responseText);

    return {
      match: isMatch,
      explanation,
    };
  } catch (error) {
    throw new Error(`Resume evaluation failed: ${error.message}`);
  }
}

// Helper: Build the evaluation prompt based on selected criteria
function buildFilterPrompt(criteria) {
  let prompt = `You are a resume evaluation expert. Evaluate the following resume against these criteria:

Criteria to match:
`;

  if (criteria.industry && criteria.industry !== 'Any') {
    prompt += `- Industry: ${criteria.industry}\n`;
  }

  if (criteria.role && criteria.role !== 'Any') {
    prompt += `- Role/Position Level: ${criteria.role}\n`;
  }

  if (criteria.companyBackground && criteria.companyBackground !== 'Any') {
    prompt += `- Company Background: Experience at ${criteria.companyBackground}\n`;
  }

  if (criteria.yearsOfExperience && criteria.yearsOfExperience !== 'Any') {
    prompt += `- Years of Experience: ${criteria.yearsOfExperience}\n`;
  }

  prompt += `

For each selected criterion (ignore any marked as "Any"), determine if the resume matches.
If NO criteria are selected (all "Any"), consider it a match.

Respond in this exact format:
MATCH: [YES/NO]
EXPLANATION: [1-2 sentence explanation of why the candidate matches or doesn't match the criteria]`;

  return prompt;
}

// Helper: Extract explanation from Claude's response
function extractExplanation(response) {
  const explanationMatch = response.match(
    /EXPLANATION:\s*(.+?)(?=\n|$)/i
  );
  if (explanationMatch) {
    return explanationMatch[1].trim();
  }
  return 'No explanation provided.';
}

// Endpoint: Process resumes
app.post('/api/evaluate', upload.array('resumes'), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No resume files provided' });
    }

    const criteria = JSON.parse(req.body.criteria || '{}');
    const results = [];
    const errors = [];

    for (const file of req.files) {
      try {
        const resumeText = await extractResumeText(file);
        const evaluation = await evaluateResume(resumeText, criteria);

        results.push({
          filename: file.originalname,
          ...evaluation,
        });
      } catch (error) {
        errors.push({
          filename: file.originalname,
          error: error.message,
        });
      }
    }

    res.json({
      results,
      errors,
      summary: {
        total: req.files.length,
        matched: results.filter((r) => r.match).length,
        notMatched: results.filter((r) => !r.match).length,
        failed: errors.length,
      },
    });
  } catch (error) {
    console.error('Error processing resumes:', error);
    res
      .status(500)
      .json({ error: `Server error: ${error.message}` });
  }
});

// Endpoint: Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Resume filter app running at http://localhost:${PORT}`);
  console.log(
    'Make sure DEEPSEEK_API_KEY environment variable is set'
  );
});
