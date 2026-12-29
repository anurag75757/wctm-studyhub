export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    course,
    semester,
    subject,
    unit,
    pdfUrl = '',
    difficulty = 'Medium',
    numQuestions = 5,
  } = req.body || {};

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is missing in Vercel Environment Variables.' });
  }

  if (!pdfUrl) {
    return res.status(400).json({ error: 'Please select a Syllabus PDF to generate the quiz from.' });
  }

  try {
    // 1. Download the PDF from Supabase Storage
    const pdfResponse = await fetch(pdfUrl);
    if (!pdfResponse.ok) {
      throw new Error('Could not download the Syllabus PDF from storage.');
    }
    const arrayBuffer = await pdfResponse.arrayBuffer();
    const base64Pdf = Buffer.from(arrayBuffer).toString('base64');

    // 2. Ask Gemini to read ONLY that PDF and generate the quiz
    const prompt = `You are a university exam professor for MDU Rohtak.
Read the attached Syllabus PDF carefully.
Generate a ${numQuestions}-question Multiple Choice Quiz strictly based on the topics inside this PDF${unit ? ` (focus on Unit ${unit})` : ''}.
- Course: ${course || 'UG'}
- Semester: ${semester || 1}
- Subject: ${subject || 'From PDF'}
- Difficulty: ${difficulty}

STRICT RULE: Every question MUST come from the attached PDF. Do NOT include any topic, term, or concept that is not in this PDF.

Return ONLY a valid JSON array with no markdown or extra text. Each item must have this exact shape:
[
  {
    "question": "Clear exam-style question?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "answerIndex": 0,
    "explanation": "Short 1-2 sentence explanation citing the topic from the PDF."
  }
]`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  inline_data: {
                    mime_type: 'application/pdf',
                    data: base64Pdf,
                  },
                },
                { text: prompt },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    if (!response.ok || data.error) {
      return res.status(response.status || 500).json({
        error: data?.error?.message || 'Failed to generate quiz from Gemini.',
      });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const match = rawText.match(/\[[\s\S]*\]/);
    const cleaned = match ? match[0] : rawText.replace(/```json|```/g, '').trim();
    const questions = JSON.parse(cleaned);

    return res.status(200).json({ questions });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error generating quiz.' });
  }
}