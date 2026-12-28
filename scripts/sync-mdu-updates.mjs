import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const geminiApiKey = process.env.GEMINI_API_KEY;

if (!supabaseUrl || !supabaseServiceKey || !geminiApiKey) {
  console.error('Missing required environment variables.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const TARGETS = [
  { course: 'BCA', branch: 'General', semester: 1 },
  { course: 'BCA', branch: 'General', semester: 2 },
  { course: 'BTech', branch: 'CSE', semester: 4 },
  { course: 'BBA', branch: 'General', semester: 2 },
];

async function searchWithGemini(target) {
  const prompt = `Search Google for official or reliable MDU Rohtak (Maharshi Dayanand University) ${target.course} ${target.branch !== 'General' ? target.branch : ''} Semester ${target.semester} Syllabus, PYQ (Previous Year Question Paper), Sample Paper, or Important Questions links/PDFs.

Return ONLY a valid JSON array of up to 4 items. Do not include markdown backticks or any extra text. Each item must have this exact shape:
[
  {
    "resource_type": "Syllabus" | "PYQ" | "Sample Paper" | "Important Questions",
    "subject": "Subject Name",
    "subject_code": "e.g. BCA-101",
    "session": "2025-26",
    "title": "Clear document title",
    "file_url": "https://direct-url-from-search-results"
  }
]`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${geminiApiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        tools: [{ google_search: {} }],
      }),
    }
  );

  const data = await response.json();

  if (!response.ok || data.error) {
    console.error(`Gemini API error (${response.status}):`, JSON.stringify(data.error || data));
    return [];
  }

  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  if (!rawText) {
    console.error(`Empty response from Gemini for ${target.course} Sem ${target.semester}:`, JSON.stringify(data));
    return [];
  }

  // Extract JSON array even if extra text or markdown wraps it
  const match = rawText.match(/\[[\s\S]*\]/);
  const cleaned = match ? match[0] : rawText.replace(/```json|```/g, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error(`Failed to parse JSON for ${target.course} Sem ${target.semester}:`, rawText);
    return [];
  }
}

async function main() {
  for (const target of TARGETS) {
    console.log(`Searching MDU resources for ${target.course} ${target.branch} Sem ${target.semester}...`);
    const items = await searchWithGemini(target);
    console.log(`Found ${items.length} items for ${target.course} Sem ${target.semester}`);

    for (const item of items) {
      if (!item.title || !item.file_url) continue;

      const { data: existing } = await supabase
        .from('resources')
        .select('id')
        .eq('course', target.course)
        .eq('semester', target.semester)
        .eq('file_url', item.file_url)
        .maybeSingle();

      if (existing) {
        console.log(`Skipping duplicate: ${item.title}`);
        continue;
      }

      const { error } = await supabase.from('resources').insert([{
        course: target.course,
        branch: target.branch,
        semester: target.semester,
        resource_type: item.resource_type || 'Syllabus',
        subject: item.subject || 'Core Subject',
        subject_code: item.subject_code || 'MDU',
        session: item.session || '2025-26',
        title: item.title,
        file_url: item.file_url,
      }]);

      if (error) {
        console.error('Insert error:', error.message);
      } else {
        console.log(`Auto-published: ${item.title}`);
      }
    }
  }
}

main();