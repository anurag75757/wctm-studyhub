import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const geminiApiKey = process.env.GEMINI_API_KEY;

if (!supabaseUrl || !supabaseServiceKey || !geminiApiKey) {
  console.error('Missing required environment variables.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function run() {
  const prompt = `You are an academic monitor for MDU (Maharshi Dayanand University) Rohtak courses like BCA, BTech, and BBA.
Summarize the latest expected syllabus revision checkpoints or PYQ release pattern for the upcoming semester in strict JSON array format with keys:
"title" (string), "course" (string), "semester" (number), "update_type" ("Syllabus" or "PYQ"), "source_url" (string, use "https://mdu.ac.in"), "summary" (short 1-2 sentence string).
Return ONLY valid JSON array, no markdown backticks.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const json = await res.json();
  const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '[]';
  const cleanJson = rawText.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
  const updates = JSON.parse(cleanJson);

  for (const item of updates) {
    await supabase.from('pending_updates').insert({
      title: item.title,
      course: item.course || 'BCA',
      semester: item.semester || null,
      update_type: item.update_type || 'Syllabus',
      source_url: item.source_url || 'https://mdu.ac.in',
      summary: item.summary,
      status: 'pending',
    });
  }

  console.log(`Synced ${updates.length} AI draft update(s) into pending_updates.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});