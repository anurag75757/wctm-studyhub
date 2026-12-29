import React, { useState, useMemo } from 'react';
import { Sparkles, CheckCircle2, XCircle, RotateCcw, AlertCircle, FileText } from 'lucide-react';

export default function UnitQuizTab({ user, resources = [] }) {
  const availablePdfs = useMemo(() => {
    return resources.filter((r) => {
      if (user.role === 'admin') return Boolean(r.fileUrl);
      return (
        r.course === user.course &&
        Number(r.semester) === Number(user.semester) &&
        Boolean(r.fileUrl)
      );
    });
  }, [resources, user]);

  const [selectedPdfId, setSelectedPdfId] = useState(availablePdfs[0]?.id || '');
  const [unit, setUnit] = useState('1');
  const [difficulty, setDifficulty] = useState('Medium');
  const [numQuestions, setNumQuestions] = useState(5);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const selectedPdf = availablePdfs.find((p) => String(p.id) === String(selectedPdfId)) || availablePdfs[0];

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!selectedPdf) {
      setError('No Syllabus PDF found. Upload one from Admin Console first.');
      return;
    }

    setLoading(true);
    setError('');
    setQuestions([]);
    setSelectedAnswers({});
    setSubmitted(false);

    try {
      const res = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          course: selectedPdf.course,
          semester: selectedPdf.semester,
          subject: selectedPdf.subject || selectedPdf.title,
          unit: selectedPdf.unit || Number(unit),
          pdfUrl: selectedPdf.fileUrl,
          difficulty,
          numQuestions: Number(numQuestions),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate quiz.');
      setQuestions(data.questions || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const score = questions.reduce(
    (acc, q, idx) => acc + (selectedAnswers[idx] === q.answerIndex ? 1 : 0),
    0
  );

  return (
    <div className="max-w-3xl space-y-6">
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 className="font-bold text-base flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-blue-500" /> AI Syllabus Quiz (Auto-reads PDF)
        </h3>

        {availablePdfs.length === 0 ? (
          <p className="text-sm text-slate-500 flex items-center gap-2">
            <FileText className="w-4 h-4" /> No PDFs uploaded for your semester yet.
          </p>
        ) : (
          <form onSubmit={handleGenerate} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              value={selectedPdf?.id || ''}
              onChange={(e) => setSelectedPdfId(e.target.value)}
              className="sm:col-span-2 lg:col-span-4 px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              {availablePdfs.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} {r.unit ? `(Unit ${r.unit})` : '(Full Sem)'} — {r.type}
                </option>
              ))}
            </select>

            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              {[1, 2, 3, 4, 5].map((u) => (
                <option key={u} value={u}>Focus: Unit {u}</option>
              ))}
            </select>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <select
              value={numQuestions}
              onChange={(e) => setNumQuestions(e.target.value)}
              className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <option value={5}>5 Questions</option>
              <option value={10}>10 Questions</option>
            </select>

            <button
              type="submit"
              disabled={loading}
              className="py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-50"
            >
              {loading ? 'Reading PDF...' : 'Start Quiz'}
            </button>
          </form>
        )}

        {error && (
          <p className="mt-3 text-xs text-red-500 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {error}
          </p>
        )}
      </div>

      {questions.length > 0 && (
        <div className="space-y-4">
          {submitted && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
              <span className="font-bold text-emerald-700 dark:text-emerald-300">
                Your Score: {score} / {questions.length}
              </span>
              <button
                onClick={() => { setSelectedAnswers({}); setSubmitted(false); }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retry
              </button>
            </div>
          )}

          {questions.map((q, qIdx) => (
            <div key={qIdx} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <p className="font-semibold text-sm">Q{qIdx + 1}. {q.question}</p>
              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = selectedAnswers[qIdx] === oIdx;
                  const isCorrect = q.answerIndex === oIdx;
                  let style = 'border-slate-200 dark:border-slate-700 hover:border-blue-400';
                  if (submitted) {
                    if (isCorrect) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
                    else if (isSelected && !isCorrect) style = 'border-red-500 bg-red-50 dark:bg-red-950/40';
                  } else if (isSelected) {
                    style = 'border-blue-600 bg-blue-50 dark:bg-blue-950/40';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [qIdx]: oIdx })}
                      className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm flex items-center justify-between transition ${style}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {submitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {submitted && q.explanation && (
                <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-3 rounded-lg">
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              )}
            </div>
          ))}

          {!submitted && (
            <button
              onClick={() => setSubmitted(true)}
              disabled={Object.keys(selectedAnswers).length < questions.length}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-50"
            >
              Submit Answers
            </button>
          )}
        </div>
      )}
    </div>
  );
}