import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  // Helper to lazily get GoogleGenAI client
  const getAI = () => {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn('GEMINI_API_KEY is not defined in process.env');
    }
    return new GoogleGenAI({
      apiKey: key || 'dummy_key',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // 1. API: Healthcheck
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'NoteVerse Backend' });
  });

  // 2. API: Generate Note Chapter with Gemini AI
  app.post('/api/generate-notes', async (req, res) => {
    try {
      const { subject, classLevel, board, chapterTitle, learningStyle, competitiveExam } = req.body;

      if (!chapterTitle || !subject) {
        return res.status(400).json({ error: 'Subject and Chapter Title are required.' });
      }

      const prompt = `You are an expert AI teacher specializing in ${board} and ${classLevel} syllabus (also supporting ${competitiveExam} level).
Generate highly detailed, exam-oriented structured study notes for:
Subject: ${subject}
Chapter: ${chapterTitle}
Learning Style: ${learningStyle}
Board: ${board}
Class: ${classLevel}

Return a valid JSON object matching this schema:
{
  "summary": "Brief chapter overview",
  "citations": [{"sourceName": "NCERT/Official Book reference", "verified": true, "edition": "2026 Edition"}],
  "sections": [
    {
      "title": "Section Title",
      "content": "Detailed markdown explanation with formulas in LaTeX $...$",
      "keyPoints": ["Key takeaway 1", "Key takeaway 2"]
    }
  ],
  "formulas": [
    {
      "name": "Formula Name",
      "expression": "Math expression",
      "explanation": "What it means",
      "level": "Basic",
      "variables": [{"symbol": "x", "meaning": "variable description"}]
    }
  ],
  "derivations": [
    {
      "title": "Derivation Title",
      "objective": "Objective",
      "finalResult": "Final expression",
      "steps": [{"stepNumber": 1, "description": "Step detail", "mathExpression": "LaTeX"}]
    }
  ],
  "numericals": [
    {
      "question": "Problem statement",
      "givenData": ["Data 1", "Data 2"],
      "formulaUsed": "Formula",
      "stepByStepSolution": ["Step 1", "Step 2"],
      "finalAnswer": "Answer",
      "difficulty": "Medium"
    }
  ],
  "comparisons": [
    {
      "topicA": "Topic A",
      "topicB": "Topic B",
      "comparisonPoints": [{"feature": "Feature name", "valA": "Val A", "valB": "Val B"}]
    }
  ],
  "mcqs": [
    {
      "question": "Question text",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correctAnswer": 0,
      "explanation": "Explanation",
      "pyqTag": "CBSE 2024 2-Mark"
    }
  ],
  "pyqs": [
    {
      "year": 2024,
      "board": "${board}",
      "marks": 3,
      "question": "Previous year question text",
      "solution": "Solution outline",
      "frequency": "Very High",
      "probabilityPercentage": 90
    }
  ],
  "mindMap": {
    "label": "${chapterTitle}",
    "color": "#3b82f6",
    "children": [
      {"label": "Subtopic 1", "children": [{"label": "Concept A"}]},
      {"label": "Subtopic 2", "children": [{"label": "Concept B"}]}
    ]
  }
}`;

      const ai = getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const jsonText = response.text || '{}';
      const parsedData = JSON.parse(jsonText);

      res.json({
        success: true,
        data: {
          id: `custom-${Date.now()}`,
          subject,
          classLevel,
          board,
          chapterNumber: Math.floor(Math.random() * 10) + 1,
          chapterTitle,
          summary: parsedData.summary || `Personalized notes for ${chapterTitle}`,
          learningStyle,
          progress: 0,
          completed: false,
          citations: parsedData.citations || [{ sourceName: `${board} ${subject} Textbook`, verified: true, edition: '2026' }],
          sections: parsedData.sections || [],
          formulas: parsedData.formulas || [],
          derivations: parsedData.derivations || [],
          numericals: parsedData.numericals || [],
          comparisons: parsedData.comparisons || [],
          mcqs: parsedData.mcqs || [],
          pyqs: parsedData.pyqs || [],
          mindMap: parsedData.mindMap || { label: chapterTitle, children: [] },
          model3DType: subject === 'Physics' ? 'circuit' : subject === 'Chemistry' ? 'molecule' : 'organ',
        },
      });
    } catch (err: any) {
      console.error('Error generating notes:', err);
      res.status(500).json({ error: 'Failed to generate AI notes', details: err?.message });
    }
  });

  // 3. API: Doubt Solver & Assignment Helper
  app.post('/api/solve-doubt', async (req, res) => {
    try {
      const { questionText, imageBase64, subject, classLevel, board } = req.body;

      const promptText = `You are a patient AI Homework & Assignment Helper for ${board} ${classLevel} ${subject || 'student'}.
Solve this doubt/question step by step. Do NOT just give the answer; explain the fundamental concepts so the student learns deeply.

Question: ${questionText}

Format response as JSON:
{
  "text": "Encouraging explanation summary",
  "stepByStepSolution": {
    "concept": "Underlying theory / principle",
    "formula": "Primary formula used if any",
    "steps": ["Step 1: ...", "Step 2: ...", "Step 3: ..."],
    "finalAnswer": "Final computed or concluding answer"
  }
}`;

      const ai = getAI();
      let contentsObj: any = promptText;

      if (imageBase64) {
        contentsObj = {
          parts: [
            { inlineData: { mimeType: 'image/jpeg', data: imageBase64.replace(/^data:image\/\w+;base64,/, '') } },
            { text: promptText },
          ],
        };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: contentsObj,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json({ success: true, answer: parsed });
    } catch (err: any) {
      console.error('Error solving doubt:', err);
      res.status(500).json({ error: 'Failed to solve doubt', details: err?.message });
    }
  });

  // 4. API: AI Study Companion Chatbot
  app.post('/api/ai-chat', async (req, res) => {
    try {
      const { messages, activeChapterTitle, activeChapterContent } = req.body;

      const systemInstruction = `You are NoteVerse AI Study Companion, an intelligent, friendly tutor.
You help students understand concepts from their current chapter: "${activeChapterTitle || 'General Studies'}".
Use the chapter context if available:
${activeChapterContent || 'N/A'}
Be clear, encouraging, use markdown formatting, and provide intuitive analogies.`;

      const ai = getAI();
      const lastUserMsg = messages[messages.length - 1]?.text || 'Hello';

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: lastUserMsg,
        config: {
          systemInstruction,
        },
      });

      res.json({ success: true, text: response.text });
    } catch (err: any) {
      console.error('Error in AI chat:', err);
      res.status(500).json({ error: 'AI Chat error', details: err?.message });
    }
  });

  // 5. API: AI Image / Textbook Scanner (Multimodal OCR)
  app.post('/api/scan-notes', async (req, res) => {
    try {
      const { imageBase64 } = req.body;
      if (!imageBase64) {
        return res.status(400).json({ error: 'imageBase64 required' });
      }

      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');

      const ai = getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: {
          parts: [
            { inlineData: { mimeType: 'image/jpeg', data: cleanBase64 } },
            {
              text: `Analyze this textbook page or handwritten study note.
Extract the text accurately, convert formulas into LaTeX, extract key definitions, and organize into structured Markdown notes.
Return JSON:
{
  "extractedTitle": "Main topic title",
  "markdownNotes": "Structured formatted notes with headers and bullets",
  "keyFormulas": ["Formula 1", "Formula 2"],
  "importantQuestions": ["Possible exam question 1", "Possible exam question 2"]
}`,
            },
          ],
        },
        config: { responseMimeType: 'application/json' },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json({ success: true, scannedData: parsed });
    } catch (err: any) {
      console.error('Error scanning notes:', err);
      res.status(500).json({ error: 'Failed to scan textbook page', details: err?.message });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
