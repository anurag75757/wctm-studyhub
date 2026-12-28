import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

export default function PendingUpdatesTab() {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUpdates = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('pending_updates')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (!error && data) setUpdates(data);
    setLoading(false);
  };

  useEffect(() => {
    loadUpdates();
  }, []);

  const handleAction = async (id, newStatus) => {
    const { error } = await supabase
      .from('pending_updates')
      .update({ status: newStatus })
      .eq('id', id);

    if (!error) {
      setUpdates((prev) => prev.filter((item) => item.id !== id));
    }
  };

  if (loading) return <p className="text-sm text-slate-500">Loading AI updates...</p>;

  if (updates.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
        No pending AI updates right now. Next automatic sync runs Monday at 6:00 AM UTC.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {updates.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                {item.course} • Sem {item.semester || 'All'} • {item.update_type}
              </span>
              <h3 className="mt-1 text-base font-semibold text-slate-900">
                {item.title}
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleAction(item.id, 'approved')}
                className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
              >
                Approve
              </button>
              <button
                onClick={() => handleAction(item.id, 'rejected')}
                className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100"
              >
                Reject
              </button>
            </div>
          </div>
          <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
          {item.source_url && (
            <a
              href={item.source_url}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-xs font-medium text-blue-600 hover:underline"
            >
              View Source →
            </a>
          )}
        </div>
      ))}
    </div>
  );
}