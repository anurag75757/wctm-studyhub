import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, Compass, Calendar, LayoutDashboard, LogOut, Sun, Moon,
  FileText, Download, Eye, ShieldCheck, Lock, ExternalLink, Plus,
  Trash2, CheckCircle2, Clock, Sparkles, GraduationCap, Users,
  Settings, Database, Search, Filter, ChevronRight, X, Award,
  Briefcase, Code2, AlertCircle, Copy, Check, ArrowUpRight, Menu
} from 'lucide-react';
import { supabase } from './supabaseClient';

// ==========================================
// INITIAL MOCK DATA (Replace with Supabase later)
// ==========================================
const INITIAL_RESOURCES = [
  // BCA Semester 2
  { id: 'r1', course: 'BCA', branch: 'General', semester: 2, type: 'Syllabus', subject: 'Data Structures using C', code: 'BCA-201', session: '2025-26', title: 'MDU BCA Sem 2 Official Syllabus Template', pages: 12, size: '1.2 MB' },
  { id: 'r2', course: 'BCA', branch: 'General', semester: 2, type: 'PYQ', subject: 'Data Structures using C', code: 'BCA-201', session: '2024-25', title: 'End-Sem Question Paper (Placeholder)', pages: 4, size: '480 KB' },
  { id: 'r3', course: 'BCA', branch: 'General', semester: 2, type: 'Sample Paper', subject: 'Web Designing (HTML/CSS/JS)', code: 'BCA-202', session: '2025-26', title: 'Mid-Term Practice Set 1', pages: 5, size: '620 KB' },
  { id: 'r4', course: 'BCA', branch: 'General', semester: 2, type: 'Important Questions', subject: 'Logical Organization of Computers', code: 'BCA-203', session: '2025-26', title: 'Top 25 Unit-wise Questions', pages: 7, size: '840 KB' },
  // BTech CSE Semester 4
  { id: 'r5', course: 'BTech', branch: 'CSE', semester: 4, type: 'Syllabus', subject: 'Operating Systems', code: 'ESC-CSE-202', session: '2025-26', title: 'BTech CSE Sem 4 OS Syllabus', pages: 10, size: '950 KB' },
  { id: 'r6', course: 'BTech', branch: 'CSE', semester: 4, type: 'PYQ', subject: 'Design & Analysis of Algorithms', code: 'PCC-CSE-204', session: '2024-25', title: 'DAA Previous Year Paper (Placeholder)', pages: 3, size: '410 KB' },
  { id: 'r7', course: 'BTech', branch: 'CSE', semester: 4, type: 'Important Questions', subject: 'Database Management Systems', code: 'PCC-CSE-206', session: '2025-26', title: 'SQL & Normalization Question Bank', pages: 8, size: '1.1 MB' },
  // BBA Semester 2
  { id: 'r8', course: 'BBA', branch: 'General', semester: 2, type: 'Syllabus', subject: 'Financial Accounting', code: 'BBA-201', session: '2025-26', title: 'BBA Sem 2 Accounting Syllabus', pages: 9, size: '780 KB' },
  { id: 'r9', course: 'BBA', branch: 'General', semester: 2, type: 'PYQ', subject: 'Macro Economics', code: 'BBA-202', session: '2024-25', title: 'Macro Economics End-Sem PYQ (Placeholder)', pages: 3, size: '390 KB' },
];

const INITIAL_ROADMAP = [
  {
    id: 'op1', course: 'BCA', minSem: 2, title: 'Frontend Web Dev Internship (Remote)', org: 'Tech Startups / Internshala',
    category: 'Internships', status: 'Prepare first', paid: 'Paid / Stipend', deadline: 'Rolling',
    eligibility: 'Basic HTML, CSS, JavaScript + 2 mini projects',
    skills: ['HTML/CSS', 'JavaScript', 'Git'],
    why: 'Matches your BCA Sem 2 Web Designing syllabus directly.',
    prep: 'Build a responsive portfolio and upload it to GitHub before applying.',
    path: '/internships'
  },
  {
    id: 'op2', course: 'BCA', minSem: 1, title: 'Smart India Hackathon (SIH) Prep', org: 'Ministry of Education',
    category: 'Hackathons', status: 'Available now', paid: 'Free', deadline: 'Upcoming Cycle',
    eligibility: 'Enrolled undergraduate student team of 6',
    skills: ['Problem Solving', 'Teamwork', 'Prototyping'],
    why: 'Great exposure for BCA students to build real-world software solutions.',
    prep: 'Form a team with seniors or classmates and pick a software problem statement.',
    path: '/hackathons'
  },
  {
    id: 'op3', course: 'BTech', minSem: 4, title: 'Google Summer of Code (GSoC) / Open Source', org: 'Open Source Orgs',
    category: 'Competitions', status: 'Expected after next semester', paid: 'Stipend', deadline: 'Annual (March)',
    eligibility: 'Proficiency in one programming language & Git contribution history',
    skills: ['DSA', 'Git', 'C++/Python/JS'],
    why: 'Aligns strongly with BTech CSE Sem 4 Algorithms & OS fundamentals.',
    prep: 'Start fixing small bugs in beginner-friendly GitHub repositories today.',
    path: '/hackathons'
  },
  {
    id: 'op4', course: 'BTech', minSem: 3, title: 'Cloud & AI Free Learning Pathways', org: 'Google / Microsoft / AWS',
    category: 'AI Learning', status: 'Available now', paid: 'Free', deadline: 'Self-paced',
    eligibility: 'Open to all engineering students with college email',
    skills: ['Cloud Basics', 'Prompting', 'APIs'],
    why: 'Builds practical industry credentials alongside your degree.',
    prep: 'Verify your student status to unlock free cloud credits.',
    path: '/ai-tools'
  },
  {
    id: 'op5', course: 'BBA', minSem: 2, title: 'National Business Case Competition', org: 'Top B-Schools',
    category: 'Competitions', status: 'Available now', paid: 'Free', deadline: 'Deadline approaching',
    eligibility: 'Undergraduate management students (Team of 2-3)',
    skills: ['Market Research', 'Excel', 'Pitching'],
    why: 'Applies your Macro Economics and Accounting concepts to real companies.',
    prep: 'Practice creating clean 10-slide pitch decks with financial highlights.',
    path: '/competitions'
  }
];

const INITIAL_ACCESS_CODES = [
  { code: 'WCTM-BCA2-2026', course: 'BCA', branch: 'General', semester: 2, used: false },
  { code: 'WCTM-CSE4-2026', course: 'BTech', branch: 'CSE', semester: 4, used: false },
  { code: 'WCTM-BBA2-2026', course: 'BBA', branch: 'General', semester: 2, used: false },
];

const SUPABASE_SQL_BLUEPRINT = `-- WCTM StudyHub - Supabase Schema & RLS Blueprint
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  full_name TEXT NOT NULL,
  student_code TEXT UNIQUE NOT NULL,
  course TEXT NOT NULL,
  branch TEXT NOT NULL,
  semester INT NOT NULL,
  role TEXT DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course TEXT NOT NULL,
  branch TEXT NOT NULL,
  semester INT NOT NULL,
  resource_type TEXT NOT NULL,
  subject TEXT NOT NULL,
  subject_code TEXT NOT NULL,
  session TEXT NOT NULL,
  title TEXT NOT NULL,
  file_url TEXT NOT NULL,
  uploaded_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

-- Strict Student Isolation Policy: Students ONLY see their own course/branch/sem
CREATE POLICY "Students view own academic resources"
ON resources FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
      AND profiles.is_verified = true
      AND profiles.course = resources.course
      AND profiles.branch = resources.branch
      AND profiles.semester = resources.semester
  )
  OR EXISTS (
    SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
);`;

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // App State
  const [hubUrl, setHubUrl] = useState('https://opportunity-hub-woad.vercel.app');
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [accessCodes, setAccessCodes] = useState(INITIAL_ACCESS_CODES);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [copiedSql, setCopiedSql] = useState(false);

  // Filters
  const [resFilter, setResFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Study Planner (Saved in localStorage)
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('wctm_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Revise Unit 1 Syllabus & Key Definitions', tag: 'High', done: false },
      { id: 2, text: 'Solve 2024-25 End-Sem PYQ Paper', tag: 'Exam', done: true },
      { id: 3, text: 'Check 1 internship skill requirement on Opportunity Hub', tag: 'Career', done: false }
    ];
  });
  const [newTask, setNewTask] = useState('');

  // Auth Form State
  const [authMode, setAuthMode] = useState('login');
  const [regForm, setRegForm] = useState({ name: '', studentCode: '', email: '', accessCode: 'WCTM-BCA2-2026' });
  const [authError, setAuthError] = useState('');

  // Admin Add Resource Form
  const [newRes, setNewRes] = useState({ course: 'BCA', branch: 'General', semester: 2, type: 'Syllabus', subject: '', code: '', title: '' });
const [pdfFile, setPdfFile] = useState(null);
const [authEmail, setAuthEmail] = useState('');
const [authPassword, setAuthPassword] = useState('');

const [authLoading, setAuthLoading] = useState(false);
  useEffect(() => {
    localStorage.setItem('wctm_tasks', JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    if (!user) return; // <--- Add this line here
  async function loadResources() {
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      setResources(data.map(r => ({
        id: r.id,
        course: r.course,
        branch: r.branch,
        semester: r.semester,
        type: r.resource_type,
        subject: r.subject,
        code: r.subject_code,
        session: r.session,
        title: r.title,
        fileUrl: r.file_url,
        pages: 'PDF',
        size: 'Supabase'
      })));
    }
  }
  loadResources();
}, [user]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  // Strict Filtering for Logged-in Student
  const studentResources = useMemo(() => {
    if (!user) return [];
    if (user.role === 'admin') return resources;
    return resources.filter(r =>
      r.course === user.course &&
      r.branch === user.branch &&
      r.semester === user.semester
    );
  }, [user, resources]);

  const filteredResources = useMemo(() => {
    return studentResources.filter(r => {
      const matchesType = resFilter === 'All' || r.type === resFilter;
      const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [studentResources, resFilter, searchQuery]);

  const studentRoadmap = useMemo(() => {
    if (!user) return [];
    if (user.role === 'admin') return INITIAL_ROADMAP;
    return INITIAL_ROADMAP.filter(op => op.course === user.course);
  }, [user]);
const handleSupabaseLogin = async (e) => {
  e.preventDefault();
  setAuthError('');
  setAuthLoading(true);

  const { data, error } = await supabase.auth.signInWithPassword({
    email: authEmail,
    password: authPassword,
  });

  if (error) {
    setAuthError(error.message);
    setAuthLoading(false);
    return;
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', data.user.id)
    .single();

  if (profileError || !profile) {
    setAuthError('Profile not found. Contact Admin.');
    setAuthLoading(false);
    return;
  }

  setUser({
    id: data.user.id,
    email: data.user.email,
    name: profile.full_name,
    role: profile.role,
    course: profile.course,
    branch: profile.branch,
    semester: profile.semester,
    studentCode: profile.student_code,
  });
  setActiveTab(profile.role === 'admin' ? 'admin' : 'dashboard');
  setAuthLoading(false);
};
  const handleQuickLogin = (preset) => {
    setAuthError('');
    setUser(preset);
    setActiveTab(preset.role === 'admin' ? 'admin' : 'dashboard');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const matchedCode = accessCodes.find(c => c.code.toUpperCase() === regForm.accessCode.trim().toUpperCase());
    if (!matchedCode) {
      setAuthError('Invalid WCTM access code. Try WCTM-BCA2-2026 or WCTM-CSE4-2026.');
      return;
    }
    setUser({
      name: regForm.name || 'WCTM Student',
      studentCode: regForm.studentCode || 'WCTM-NEW',
      email: regForm.email,
      course: matchedCode.course,
      branch: matchedCode.branch,
      semester: matchedCode.semester,
      role: 'student',
      verified: true
    });
    setActiveTab('dashboard');
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([{ id: Date.now(), text: newTask, tag: 'Study', done: false }, ...tasks]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

 const handleAddResource = async (e) => {
  e.preventDefault();
  if (!newRes.title || !newRes.subject) return;

  let fileUrl = '';
  if (pdfFile) {
    const filePath = `${newRes.course}/${newRes.semester}/${Date.now()}-${pdfFile.name}`;
    const { error: uploadError } = await supabase.storage
      .from('academic-pdfs')
      .upload(filePath, pdfFile);
    if (uploadError) {
      alert('Upload failed: ' + uploadError.message);
      return;
    }
    const { data: urlData } = supabase.storage
      .from('academic-pdfs')
      .getPublicUrl(filePath);
    fileUrl = urlData.publicUrl;
  }

  const { error: dbError } = await supabase.from('resources').insert([{
    course: newRes.course,
    branch: newRes.branch,
    semester: Number(newRes.semester),
    resource_type: newRes.type,
    subject: newRes.subject,
    subject_code: newRes.code,
    session: '2025-26',
    title: newRes.title,
    file_url: fileUrl
  }]);

  if (dbError) {
    alert('Database save failed: ' + dbError.message);
    return;
  }

  setResources([{
    id: 'r' + Date.now(),
    ...newRes,
    semester: Number(newRes.semester),
    session: '2025-26',
    fileUrl,
    pages: 'PDF',
    size: 'Supabase'
  }, ...resources]);
  setNewRes({ ...newRes, subject: '', code: '', title: '' });
  setPdfFile(null);
  alert('Published to Supabase!');
};

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_BLUEPRINT);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  // Status Badge Helper
  const getStatusStyle = (status) => {
    if (status === 'Available now') return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300';
    if (status === 'Deadline approaching') return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300';
    if (status === 'Prepare first') return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300';
    return 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
  };

  // ==========================================
  // LOGIN / ONBOARDING SCREEN
  // ==========================================
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4 transition-colors">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="fixed top-4 right-4 p-2.5 rounded-full bg-white dark:bg-slate-800 shadow border border-slate-200 dark:border-slate-700"
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>

        <div className="w-full max-w-4xl grid md:grid-cols-2 bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-800">
          {/* Brand Panel */}
          <div className="bg-slate-900 text-white p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-6">
                <GraduationCap className="w-4 h-4" /> WCTM Gurgaon • MDU Rohtak
              </div>
              <h1 className="text-3xl font-bold tracking-tight mb-3">
                WCTM <span className="text-blue-400">StudyHub</span>
              </h1>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Study Smarter. Build Skills. Discover Opportunities. Your locked, personalized academic home seamlessly connected to Opportunity Hub.
              </p>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-center gap-2.5"><Lock className="w-4 h-4 text-emerald-400" /> Course & semester isolated resources</div>
                <div className="flex items-center gap-2.5"><Compass className="w-4 h-4 text-blue-400" /> Semester-to-Opportunity career roadmap</div>
                <div className="flex items-center gap-2.5"><ExternalLink className="w-4 h-4 text-amber-400" /> Live link to Opportunity Hub</div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
              Connected ecosystem with{' '}
              <a href={hubUrl} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                Opportunity Hub ↗
              </a>
            </div>
          </div>

          {/* Auth / Quick Demo Panel */}
          <div className="p-8">
            <div className="flex gap-2 mb-6 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${authMode === 'login' ? 'bg-white dark:bg-slate-900 shadow-sm' : 'text-slate-500'}`}
              >
                Quick Demo Login
              </button>
              <button
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${authMode === 'register' ? 'bg-white dark:bg-slate-900 shadow-sm' : 'text-slate-500'}`}
              >
                Register with Code
              </button>
            </div>

            {authMode === 'login' ? (
              <div className="space-y-3">
                <form onSubmit={handleSupabaseLogin} className="space-y-2.5 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Admin / Verified Student Login</p>
  <input
    type="email"
    required
    value={authEmail}
    onChange={e => setAuthEmail(e.target.value)}
    placeholder="Email address"
    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
  />
  <input
    type="password"
    required
    value={authPassword}
    onChange={e => setAuthPassword(e.target.value)}
    placeholder="Password"
    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
  />
  {authError && <p className="text-xs text-red-500">{authError}</p>}
  <button
    type="submit"
    disabled={authLoading}
    className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold disabled:opacity-50"
  >
    {authLoading ? 'Signing in...' : 'Sign In'}
  </button>
</form>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  Select a verified role to preview strict course & semester isolation:
                </p>
                {[
                  { name: 'Aarav Sharma', studentCode: 'WCTM-2025-101', email: 'aarav@wctm.edu', course: 'BCA', branch: 'General', semester: 2, role: 'student', verified: true },
                  { name: 'Priya Verma', studentCode: 'WCTM-2024-408', email: 'priya@wctm.edu', course: 'BTech', branch: 'CSE', semester: 4, role: 'student', verified: true },
                  { name: 'Rohan Mehta', studentCode: 'WCTM-2025-212', email: 'rohan@wctm.edu', course: 'BBA', branch: 'General', semester: 2, role: 'student', verified: true },
                  { name: 'Admin Console', studentCode: 'ADMIN-01', email: 'admin@wctm.edu', course: 'ALL', branch: 'ALL', semester: 0, role: 'admin', verified: true },
                ].map((preset) => (
                  <button
                    key={preset.studentCode}
                    onClick={() => handleQuickLogin(preset)}
                    className="w-full p-3.5 text-left rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 transition flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-sm">{preset.name}</div>
                      <div className="text-xs text-slate-500">
                        {preset.role === 'admin' ? 'Full System & RLS Management' : `${preset.course} • ${preset.branch} • Semester ${preset.semester}`}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3">
                <input required placeholder="Full Name" value={regForm.name} onChange={e => setRegForm({ ...regForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                <input required placeholder="College Student Code (e.g. WCTM-2026-01)" value={regForm.studentCode} onChange={e => setRegForm({ ...regForm, studentCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                <input required type="email" placeholder="Email Address" value={regForm.email} onChange={e => setRegForm({ ...regForm, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                <input required placeholder="Admin Access Code (e.g. WCTM-BCA2-2026)" value={regForm.accessCode} onChange={e => setRegForm({ ...regForm, accessCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent font-mono" />
                {authError && <div className="text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {authError}</div>}
                <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition">
                  Verify & Create Academic Account
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // AUTHENTICATED DASHBOARD SHELL
  // ==========================================
  const navItems = user.role === 'admin'
    ? [
        { id: 'admin', label: 'Admin Console', icon: ShieldCheck },
        { id: 'resources', label: 'All Resources', icon: BookOpen },
        { id: 'roadmap', label: 'Career Roadmap', icon: Compass },
        { id: 'sql', label: 'Supabase SQL & RLS', icon: Database },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'resources', label: 'Academic Resources', icon: BookOpen },
        { id: 'planner', label: 'Study Planner', icon: Calendar },
        { id: 'roadmap', label: 'My Career Roadmap', icon: Compass },
        { id: 'insights', label: 'After This Semester', icon: Sparkles },
      ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform lg:translate-x-0 lg:static flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-lg">
            <GraduationCap className="w-6 h-6 text-blue-400" />
            <span>WCTM <span className="text-blue-400">StudyHub</span></span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400"><X className="w-5 h-5" /></button>
        </div>

        {/* Locked Profile Pill */}
        <div className="p-4 mx-3 mt-4 rounded-xl bg-slate-800/80 border border-slate-700/60">
          <div className="text-sm font-semibold truncate">{user.name}</div>
          <div className="text-xs text-blue-300 mt-0.5 flex items-center gap-1">
            <Lock className="w-3 h-3" />
            {user.role === 'admin' ? 'Administrator Access' : `${user.course} • ${user.branch} • Sem ${user.semester}`}
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 mt-2">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${activeTab === item.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                <Icon className="w-4 h-4" /> {item.label}
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-slate-800">
            <a
              href={hubUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 transition"
            >
              <span className="flex items-center gap-2"><ExternalLink className="w-4 h-4" /> Explore Opportunities</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800 flex items-center justify-between">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300">
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
         <button onClick={async () => { await supabase.auth.signOut(); setUser(null); }} className="flex items-center gap-2 text-xs text-slate-400 hover:text-white">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="font-bold text-lg capitalize">{activeTab.replace('-', ' ')}</h2>
          </div>
          <a href={hubUrl} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Opportunity Hub Linked <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </header>

        <div className="p-4 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* STUDENT DASHBOARD */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 font-medium">Assigned Academic Scope</div>
                  <div className="text-xl font-bold mt-1">{user.course} • Sem {user.semester}</div>
                  <div className="text-xs text-blue-600 mt-2 flex items-center gap-1"><Lock className="w-3 h-3" /> Verified & Locked Profile</div>
                </div>
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 font-medium">Your Filtered Resources</div>
                  <div className="text-xl font-bold mt-1">{studentResources.length} Documents</div>
                  <div className="text-xs text-slate-500 mt-2">Syllabus, PYQs & Practice Sets</div>
                </div>
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 font-medium">Study Tasks Completed</div>
                  <div className="text-xl font-bold mt-1">{tasks.filter(t => t.done).length} / {tasks.length}</div>
                  <div className="text-xs text-emerald-600 mt-2">Saved locally in browser</div>
                </div>
              </div>

              {/* Opportunity Hub Banner Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-blue-900/50">
                <div>
                  <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">Connected Ecosystem</div>
                  <h3 className="text-xl font-bold">Ready to discover what's beyond your semester?</h3>
                  <p className="text-slate-300 text-sm mt-1">Explore verified internships, hackathons, scholarships, and free AI tools on Opportunity Hub.</p>
                </div>
                <a href={hubUrl} target="_blank" rel="noreferrer" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm transition">
                  Continue Exploring on Opportunity Hub <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Quick Preview of Resources */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-base">Your Recent {user.course} Sem {user.semester} Resources</h3>
                  <button onClick={() => setActiveTab('resources')} className="text-xs text-blue-600 hover:underline font-medium">View all →</button>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {studentResources.slice(0, 4).map(doc => (
                    <div key={doc.id} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300">{doc.type}</span>
                        <div className="font-semibold text-sm mt-1.5">{doc.title}</div>
                        <div className="text-xs text-slate-500">{doc.subject} ({doc.code}) • {doc.session}</div>
                      </div>
                      <button onClick={() => setPreviewDoc(doc)} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-900/40">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ACADEMIC RESOURCES */}
          {activeTab === 'resources' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search subject, code, or title..."
                    className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  {['All', 'Syllabus', 'PYQ', 'Sample Paper', 'Important Questions'].map(type => (
                    <button
                      key={type}
                      onClick={() => setResFilter(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${resFilter === type ? 'bg-blue-600 text-white border-blue-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {filteredResources.map(doc => (
                  <div key={doc.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300">{doc.type}</span>
                        <span className="text-xs text-slate-400 font-mono">{doc.code} • {doc.session}</span>
                      </div>
                      <h4 className="font-bold text-base mt-3">{doc.title}</h4>
                      <p className="text-xs text-slate-500 mt-1">{doc.course} ({doc.branch}) Sem {doc.semester} • {doc.subject}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs text-slate-400">{doc.pages} pages • {doc.size}</span>
                      <div className="flex gap-2">
                        <button onClick={() => setPreviewDoc(doc)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">
                          <Eye className="w-3.5 h-3.5" /> View
                        </button>
                        <button
  onClick={() => {
    if (doc.fileUrl) {
      window.open(doc.fileUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert('No PDF file is attached to this demo item yet.');
    }
  }}
  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 text-white hover:bg-blue-700"
>
  <Download className="w-3.5 h-3.5" /> PDF
</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STUDY PLANNER */}
          {activeTab === 'planner' && (
            <div className="max-w-2xl space-y-4">
              <form onSubmit={addTask} className="flex gap-2">
                <input
                  value={newTask}
                  onChange={e => setNewTask(e.target.value)}
                  placeholder="Add a study goal (e.g. Finish Unit 2 notes)..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
                <button type="submit" className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add
                </button>
              </form>
              <div className="space-y-2">
                {tasks.map(t => (
                  <div key={t.id} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <button onClick={() => toggleTask(t.id)} className="flex items-center gap-3 text-left flex-1">
                      <CheckCircle2 className={`w-5 h-5 shrink-0 ${t.done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'}`} />
                      <span className={`text-sm ${t.done ? 'line-through text-slate-400' : 'font-medium'}`}>{t.text}</span>
                    </button>
                    <button onClick={() => deleteTask(t.id)} className="text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CAREER ROADMAP */}
          {activeTab === 'roadmap' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 text-xs text-blue-800 dark:text-blue-200">
                Note: Completing a semester does not automatically guarantee eligibility. Always verify exact criteria on Opportunity Hub before applying.
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {studentRoadmap.map(op => (
                  <div key={op.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${getStatusStyle(op.status)}`}>{op.status}</span>
                        <span className="text-xs text-slate-400">{op.paid} • {op.deadline}</span>
                      </div>
                      <h4 className="font-bold text-base">{op.title}</h4>
                      <div className="text-xs text-slate-500 mb-3">{op.org} • {op.category}</div>
                      <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                        <p><strong>Eligibility:</strong> {op.eligibility}</p>
                        <p><strong>Why it fits:</strong> {op.why}</p>
                        <p><strong>Prepare first:</strong> {op.prep}</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {op.skills.map(s => (
                          <span key={s} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{s}</span>
                        ))}
                      </div>
                    </div>
                    <a
                      href={`${hubUrl}${op.path}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:opacity-90 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                    >
                      Explore on Opportunity Hub <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AFTER THIS SEMESTER TIMELINE */}
          {activeTab === 'insights' && (
            <div className="space-y-4">
              {[
                { stage: '1. During This Semester', color: 'border-blue-500', items: ['Master core subject syllabus & practicals', 'Complete 1 mini project on GitHub or Slide Deck', 'Use free AI tools to accelerate learning'] },
                { stage: '2. Right After Exams', color: 'border-emerald-500', items: ['Apply to beginner-friendly hackathons & competitions', 'Build a clean 1-page student resume', 'Verify student status for free cloud credits'] },
                { stage: '3. Next Semester Preparation', color: 'border-amber-500', items: ['Target paid remote internships & campus programs', 'Earn 1 verified industry certification', 'Track deadlines regularly on Opportunity Hub'] },
              ].map((step, i) => (
                <div key={i} className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border-l-4 ${step.color} border-y border-r border-slate-200 dark:border-slate-800`}>
                  <h4 className="font-bold text-base mb-2">{step.stage}</h4>
                  <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                    {step.items.map((item, idx) => <li key={idx}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* ADMIN CONSOLE */}
          {activeTab === 'admin' && user.role === 'admin' && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="font-bold text-base flex items-center gap-2"><Plus className="w-4 h-4 text-blue-500" /> Upload New Academic Resource</h3>
                <form onSubmit={handleAddResource} className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    <select value={newRes.course} onChange={e => setNewRes({ ...newRes, course: e.target.value })} className="px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent">
                      <option value="BCA">BCA</option><option value="BTech">BTech</option><option value="BBA">BBA</option><option value="MBA">MBA</option>
                    </select>
                    <input value={newRes.branch} onChange={e => setNewRes({ ...newRes, branch: e.target.value })} placeholder="Branch" className="px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent" />
                    <input type="number" min="1" max="8" value={newRes.semester} onChange={e => setNewRes({ ...newRes, semester: e.target.value })} className="px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <select value={newRes.type} onChange={e => setNewRes({ ...newRes, type: e.target.value })} className="px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent">
                      <option value="Syllabus">Syllabus</option><option value="PYQ">PYQ</option><option value="Sample Paper">Sample Paper</option><option value="Important Questions">Important Questions</option>
                    </select>
                    <input value={newRes.code} onChange={e => setNewRes({ ...newRes, code: e.target.value })} placeholder="Code (e.g. BCA-204)" className="px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent" />
                  </div>
                  <input required value={newRes.subject} onChange={e => setNewRes({ ...newRes, subject: e.target.value })} placeholder="Subject Name" className="w-full px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent" />
                  <input required value={newRes.title} onChange={e => setNewRes({ ...newRes, title: e.target.value })} placeholder="Document Title" className="w-full px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent" />
                  <input
  type="file"
  accept="application/pdf"
  onChange={e => setPdfFile(e.target.files[0])}
  className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700"
/>
                  <button type="submit" className="w-full py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700">Publish Resource</button>
                </form>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="font-bold text-base flex items-center gap-2"><Settings className="w-4 h-4 text-emerald-500" /> Opportunity Hub Integration</h3>
                <div>
                  <label className="text-xs text-slate-500 block mb-1">Configurable External URL</label>
                  <input value={hubUrl} onChange={e => setHubUrl(e.target.value)} className="w-full px-3 py-2 text-xs font-mono rounded-lg border dark:border-slate-700 bg-transparent" />
                </div>
                <div className="pt-2">
                  <div className="text-xs font-semibold mb-2">Active Student Verification Codes:</div>
                  <div className="space-y-1.5">
                    {accessCodes.map(c => (
                      <div key={c.code} className="text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-800 flex justify-between font-mono">
                        <span>{c.code}</span>
                        <span className="text-slate-500">{c.course} Sem {c.semester}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUPABASE SQL BLUEPRINT */}
          {activeTab === 'sql' && user.role === 'admin' && (
            <div className="p-5 rounded-2xl bg-slate-900 text-slate-100 border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-blue-400">PostgreSQL + RLS Migration Script</span>
                <button onClick={copySqlToClipboard} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">
                  {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedSql ? 'Copied!' : 'Copy SQL'}
                </button>
              </div>
              <pre className="text-xs font-mono overflow-x-auto leading-relaxed text-slate-300">{SUPABASE_SQL_BLUEPRINT}</pre>
            </div>
          )}
        </div>
      </main>

      
      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-2xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-semibold text-blue-600">{previewDoc.type} • {previewDoc.code}</span>
                <h3 className="font-bold text-lg">{previewDoc.title}</h3>
              </div>
              <button onClick={() => setPreviewDoc(null)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-5 h-5" /></button>
            </div>
           {previewDoc.fileUrl ? (
              <iframe
                src={previewDoc.fileUrl}
                title={previewDoc.title}
                className="w-full h-[65vh] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100"
              />
            ) : (
              <div className="h-48 rounded-xl bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center text-slate-500 text-sm p-4 text-center">
                <FileText className="w-10 h-10 mb-2 text-blue-500" />
                No real PDF URL attached to this demo item yet.<br />
                <span className="text-xs mt-1">Upload a PDF from the Admin Console to preview it here.</span>
              </div>
            )}
            <div className="mt-4 flex justify-end gap-2">
             {previewDoc.fileUrl && (
                <a
                  href={previewDoc.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="px-4 py-2 text-xs rounded-lg bg-blue-600 text-white font-semibold"
                >
                  Open / Download PDF
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}