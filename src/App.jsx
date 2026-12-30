import UnitQuizTab from './components/UnitQuizTab';
import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, Compass, Calendar, LayoutDashboard, LogOut, Sun, Moon,
  FileText, Download, Eye, ShieldCheck, Lock, ExternalLink, Plus,
  Trash2, CheckCircle2, Sparkles, GraduationCap, Settings, Database,
  Search, X, AlertCircle, Copy, Check, ArrowUpRight, Menu, Pencil, User
} from 'lucide-react';
import { supabase } from './supabaseClient';
import PendingUpdatesTab from './components/PendingUpdatesTab';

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

const ACCESS_CODES = [
  // BCA (6 Semesters)
  { code: 'WCTM-BCA1-2026', course: 'BCA', branch: 'General', semester: 1 },
  { code: 'WCTM-BCA2-2026', course: 'BCA', branch: 'General', semester: 2 },
  { code: 'WCTM-BCA3-2026', course: 'BCA', branch: 'General', semester: 3 },
  { code: 'WCTM-BCA4-2026', course: 'BCA', branch: 'General', semester: 4 },
  { code: 'WCTM-BCA5-2026', course: 'BCA', branch: 'General', semester: 5 },
  { code: 'WCTM-BCA6-2026', course: 'BCA', branch: 'General', semester: 6 },

  // BTech CSE (8 Semesters)
  { code: 'WCTM-CSE1-2026', course: 'BTech', branch: 'CSE', semester: 1 },
  { code: 'WCTM-CSE2-2026', course: 'BTech', branch: 'CSE', semester: 2 },
  { code: 'WCTM-CSE3-2026', course: 'BTech', branch: 'CSE', semester: 3 },
  { code: 'WCTM-CSE4-2026', course: 'BTech', branch: 'CSE', semester: 4 },
  { code: 'WCTM-CSE5-2026', course: 'BTech', branch: 'CSE', semester: 5 },
  { code: 'WCTM-CSE6-2026', course: 'BTech', branch: 'CSE', semester: 6 },
  { code: 'WCTM-CSE7-2026', course: 'BTech', branch: 'CSE', semester: 7 },
  { code: 'WCTM-CSE8-2026', course: 'BTech', branch: 'CSE', semester: 8 },

  // BBA (6 Semesters)
  { code: 'WCTM-BBA1-2026', course: 'BBA', branch: 'General', semester: 1 },
  { code: 'WCTM-BBA2-2026', course: 'BBA', branch: 'General', semester: 2 },
  { code: 'WCTM-BBA3-2026', course: 'BBA', branch: 'General', semester: 3 },
  { code: 'WCTM-BBA4-2026', course: 'BBA', branch: 'General', semester: 4 },
  { code: 'WCTM-BBA5-2026', course: 'BBA', branch: 'General', semester: 5 },
  { code: 'WCTM-BBA6-2026', course: 'BBA', branch: 'General', semester: 6 },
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

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

-- Allow all verified students to view ALL StudyHub resources
CREATE POLICY "Verified users can view all resources"
ON resources FOR SELECT
USING (auth.role() = 'authenticated');`;

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // View All Content Toggle (false = only student's course/sem, true = entire StudyHub)
  const [showAllResources, setShowAllResources] = useState(false);

  // Complete Profile Edit Modal State
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: '',
    studentCode: '',
    course: 'BCA',
    branch: 'General',
    semester: 1,
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');

  // App State
  const [hubUrl, setHubUrl] = useState('https://opportunity-hub-woad.vercel.app');
  const [resources, setResources] = useState([]);
  const [loadingResources, setLoadingResources] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [copiedSql, setCopiedSql] = useState(false);

  // Filters
  const [resFilter, setResFilter] = useState('All');
  const [unitFilter, setUnitFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Study Planner
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('wctm_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState('');

  // Auth State
  const [authMode, setAuthMode] = useState('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [regForm, setRegForm] = useState({ name: '', studentCode: '', email: '', password: '', accessCode: '' });
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Admin Add Resource Form
  const [newRes, setNewRes] = useState({ course: 'BCA', branch: 'General', semester: 1, type: 'Syllabus', subject: '', code: '', title: '', unit: '' });
  const [pdfFile, setPdfFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Navigate helper with browser history support
  const navigateTo = (tab) => {
    if (tab === activeTab) {
      setSidebarOpen(false);
      return;
    }
    setActiveTab(tab);
    setSidebarOpen(false);
    window.history.pushState({ tab, modal: null }, '', `#${tab}`);
  };

  // Open PDF preview AND push to browser history so phone Back closes modal
  const openPreview = (doc) => {
    setPreviewDoc(doc);
    window.history.pushState({ tab: activeTab, modal: 'preview' }, '', `#${activeTab}`);
  };

  const closePreview = () => {
    setPreviewDoc(null);
    if (window.history.state?.modal === 'preview') {
      window.history.back();
    }
  };

  // Open Edit Profile modal
  const openProfileModal = () => {
    setProfileForm({
      name: user.name || '',
      studentCode: user.studentCode || '',
      course: user.course || 'BCA',
      branch: user.branch || 'General',
      semester: user.semester || 1,
    });
    setProfileMsg('');
    setShowProfileModal(true);
    window.history.pushState({ tab: activeTab, modal: 'profile' }, '', `#${activeTab}`);
  };

  const closeProfileModal = () => {
    setShowProfileModal(false);
    if (window.history.state?.modal === 'profile') {
      window.history.back();
    }
  };

  // Listen for phone/browser Back button (popstate)
  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state) {
        if (event.state.modal !== 'preview') setPreviewDoc(null);
        if (event.state.modal !== 'profile') setShowProfileModal(false);
        if (event.state.tab) setActiveTab(event.state.tab);
      } else {
        setPreviewDoc(null);
        setShowProfileModal(false);
        setActiveTab(user?.role === 'admin' ? 'admin' : 'dashboard');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [user]);

  // Restore existing session on refresh
  useEffect(() => {
    async function restoreSession() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await loadProfile(session.user);
      }
      setCheckingSession(false);
    }
    restoreSession();
  }, []);

  const loadProfile = async (authUser) => {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .single();

    if (!error && profile) {
      const isMobile = window.innerWidth < 768;

      setUser({
        id: authUser.id,
        email: authUser.email,
        name: profile.full_name,
        role: profile.role,
        course: profile.course,
        branch: profile.branch,
        semester: profile.semester,
        studentCode: profile.student_code,
      });

      let initialTab;
      if (profile.role === 'admin') {
        initialTab = 'admin';
      } else if (isMobile) {
        initialTab = 'dashboard';
      } else {
        const hashTab = window.location.hash.replace('#', '');
        initialTab = hashTab || 'resources';
      }

      setActiveTab(initialTab);
      window.history.replaceState({ tab: initialTab, modal: null }, '', `#${initialTab}`);
    }
  };

  const fetchAllResources = async () => {
    setLoadingResources(true);
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setResources(data.map(r => ({
        id: r.id,
        course: r.course,
        branch: r.branch,
        semester: r.semester,
        unit: r.unit,
        type: r.resource_type,
        subject: r.subject,
        code: r.subject_code,
        session: r.session,
        title: r.title,
        fileUrl: r.file_url,
        pages: 'PDF',
        size: 'Verified'
      })));
    }
    setLoadingResources(false);
  };

  // Save complete profile changes to Supabase
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    setProfileMsg('');

    const updatedData = {
      full_name: profileForm.name.trim(),
      student_code: profileForm.studentCode.trim(),
      course: profileForm.course,
      branch: profileForm.course === 'BTech' ? (profileForm.branch || 'CSE') : 'General',
      semester: Number(profileForm.semester),
    };

    const { error } = await supabase
      .from('profiles')
      .update(updatedData)
      .eq('id', user.id);

    if (error) {
      setProfileMsg('Error: ' + error.message);
      setSavingProfile(false);
      return;
    }

    setUser((prev) => ({
      ...prev,
      name: updatedData.full_name,
      studentCode: updatedData.student_code,
      course: updatedData.course,
      branch: updatedData.branch,
      semester: updatedData.semester,
    }));

    setSavingProfile(false);
    await fetchAllResources();
    closeProfileModal();
  };

  useEffect(() => {
    localStorage.setItem('wctm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (!user) return;
    fetchAllResources();
  }, [user]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  // Resources filtered by user's profile OR all StudyHub content if toggled on
  const studentResources = useMemo(() => {
    if (!user) return [];
    if (user.role === 'admin' || showAllResources) return resources;
    return resources.filter(r =>
      r.course === user.course &&
      r.branch === user.branch &&
      r.semester === user.semester
    );
  }, [user, resources, showAllResources]);

  const filteredResources = useMemo(() => {
    return studentResources.filter(r => {
      const matchesType = resFilter === 'All' || r.type === resFilter;
      const matchesUnit = unitFilter === 'All' || String(r.unit || '') === unitFilter;
      const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.course.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesUnit && matchesSearch;
    });
  }, [studentResources, resFilter, unitFilter, searchQuery]);

  const studentRoadmap = useMemo(() => {
    if (!user) return [];
    if (user.role === 'admin' || showAllResources) return INITIAL_ROADMAP;
    return INITIAL_ROADMAP.filter(op => op.course === user.course);
  }, [user, showAllResources]);

  const handleSupabaseLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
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

    await loadProfile(data.user);
    setAuthLoading(false);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const matchedCode = ACCESS_CODES.find(c => c.code.toUpperCase() === regForm.accessCode.trim().toUpperCase());
    if (!matchedCode) {
      setAuthError('Invalid WCTM access code. Contact your college admin.');
      return;
    }

    setAuthLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: regForm.email,
      password: regForm.password,
    });

    if (error) {
      setAuthError(error.message);
      setAuthLoading(false);
      return;
    }

    if (data.user) {
      const { error: profileError } = await supabase.from('profiles').insert([{
        id: data.user.id,
        full_name: regForm.name,
        student_code: regForm.studentCode,
        course: matchedCode.course,
        branch: matchedCode.branch,
        semester: matchedCode.semester,
        role: 'student',
        is_verified: true,
      }]);

      if (profileError) {
        setAuthError(profileError.message);
        setAuthLoading(false);
        return;
      }

      setAuthSuccess('Account created! Please check your email to verify (if required) and sign in.');
      setAuthMode('login');
      setAuthEmail(regForm.email);
    }
    setAuthLoading(false);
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
    setUploading(true);

    let fileUrl = '';
    if (pdfFile) {
      const safeName = pdfFile.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const filePath = `${newRes.course}/${newRes.semester}/${Date.now()}-${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from('academic-pdfs')
        .upload(filePath, pdfFile);
      if (uploadError) {
        alert('Upload failed: ' + uploadError.message);
        setUploading(false);
        return;
      }
      const { data: urlData } = supabase.storage
        .from('academic-pdfs')
        .getPublicUrl(filePath);
      fileUrl = urlData.publicUrl;
    }

    const { data: inserted, error: dbError } = await supabase.from('resources').insert([{
      course: newRes.course,
      branch: newRes.branch,
      semester: Number(newRes.semester),
      unit: newRes.unit ? Number(newRes.unit) : null,
      resource_type: newRes.type,
      subject: newRes.subject,
      subject_code: newRes.code,
      session: '2025-26',
      title: newRes.title,
      file_url: fileUrl,
      uploaded_by: user.id
    }]).select().single();

    if (dbError) {
      alert('Database save failed: ' + dbError.message);
      setUploading(false);
      return;
    }

    setResources([{
      id: inserted.id,
      ...newRes,
      semester: Number(newRes.semester),
      session: '2025-26',
      fileUrl,
      pages: 'PDF',
      size: 'Verified'
    }, ...resources]);
    setNewRes({ ...newRes, subject: '', code: '', title: '', unit: '' });
    setPdfFile(null);
    setUploading(false);
    alert('Published live to Supabase!');
  };

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_BLUEPRINT);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const getStatusStyle = (status) => {
    if (status === 'Available now') return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300';
    if (status === 'Deadline approaching') return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300';
    if (status === 'Prepare first') return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300';
    return 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
  };

  const maxSemestersForForm = profileForm.course === 'BTech' ? 8 : 6;

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-sm text-slate-500">
        Loading WCTM StudyHub...
      </div>
    );
  }

  // ==========================================
  // LOGIN / REGISTRATION SCREEN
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
          <div className="bg-slate-900 text-white p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-6">
                <GraduationCap className="w-4 h-4" /> WCTM Gurgaon • MDU Rohtak
              </div>
              <h1 className="text-3xl font-bold tracking-tight mb-3">
                WCTM <span className="text-blue-400">StudyHub</span>
              </h1>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Study Smarter. Build Skills. Discover Opportunities. Your personalized academic home seamlessly connected to Opportunity Hub.
              </p>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-center gap-2.5"><BookOpen className="w-4 h-4 text-emerald-400" /> Complete syllabus, PYQs & notes</div>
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

          <div className="p-8">
            <div className="flex gap-2 mb-6 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => { setAuthMode('login'); setAuthError(''); setAuthSuccess(''); }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${authMode === 'login' ? 'bg-white dark:bg-slate-900 shadow-sm' : 'text-slate-500'}`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setAuthMode('register'); setAuthError(''); setAuthSuccess(''); }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${authMode === 'register' ? 'bg-white dark:bg-slate-900 shadow-sm' : 'text-slate-500'}`}
              >
                Register with Code
              </button>
            </div>

            {authSuccess && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs border border-emerald-200 dark:border-emerald-800">
                {authSuccess}
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleSupabaseLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={e => setAuthEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={e => setAuthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                  />
                </div>
                {authError && (
                  <div className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {authError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-50 transition"
                >
                  {authLoading ? 'Signing in...' : 'Sign In'}
                </button>
                <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setAuthMode('register'); setAuthError(''); setAuthSuccess(''); }}
                    className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Register with Code
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3">
                <input required placeholder="Full Name" value={regForm.name} onChange={e => setRegForm({ ...regForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                <input required placeholder="College Roll / Student Code" value={regForm.studentCode} onChange={e => setRegForm({ ...regForm, studentCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                <input required type="email" placeholder="Email Address" value={regForm.email} onChange={e => setRegForm({ ...regForm, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                <input required type="password" minLength={6} placeholder="Create Password (min 6 chars)" value={regForm.password} onChange={e => setRegForm({ ...regForm, password: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                <input required placeholder="WCTM Access Code (e.g. WCTM-BCA1-2026)" value={regForm.accessCode} onChange={e => setRegForm({ ...regForm, accessCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent font-mono" />
                {authError && <div className="text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {authError}</div>}
                <button type="submit" disabled={authLoading} className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition disabled:opacity-50">
                  {authLoading ? 'Creating account...' : 'Verify & Create Account'}
                </button>
                <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setAuthMode('login'); setAuthError(''); setAuthSuccess(''); }}
                    className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Sign In
                  </button>
                </p>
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
        { id: 'pending', label: 'Pending AI Updates', icon: Sparkles },
        { id: 'resources', label: 'All Resources', icon: BookOpen },
        { id: 'quiz', label: 'Unit Quiz (AI)', icon: Sparkles },
        { id: 'roadmap', label: 'Career Roadmap', icon: Compass },
        { id: 'sql', label: 'Supabase SQL & RLS', icon: Database },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'resources', label: 'Academic Resources', icon: BookOpen },
        { id: 'quiz', label: 'Unit Quiz (AI)', icon: Sparkles },
        { id: 'planner', label: 'Study Planner', icon: Calendar },
        { id: 'roadmap', label: 'My Career Roadmap', icon: Compass },
        { id: 'insights', label: 'After This Semester', icon: Sparkles },
      ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform lg:translate-x-0 lg:static flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-lg">
            <GraduationCap className="w-6 h-6 text-blue-400" />
            <span>WCTM <span className="text-blue-400">StudyHub</span></span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400"><X className="w-5 h-5" /></button>
        </div>

        {/* Clickable Profile Card in Sidebar */}
        <button
          onClick={openProfileModal}
          className="text-left p-4 mx-3 mt-4 rounded-xl bg-slate-800/80 border border-slate-700/60 hover:border-blue-500/60 transition group"
          title="Click to edit profile"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-semibold truncate">{user.name}</div>
            <Pencil className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-400 shrink-0" />
          </div>
          <div className="text-xs text-blue-300 mt-0.5 flex items-center gap-1">
            {user.role === 'admin' ? 'Administrator Access' : `${user.course} • ${user.branch} • Sem ${user.semester}`}
          </div>
        </button>

        <nav className="flex-1 p-3 space-y-1 mt-2">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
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
          <button onClick={async () => { await supabase.auth.signOut(); setUser(null); window.history.replaceState(null, '', window.location.pathname); }} className="flex items-center gap-2 text-xs text-slate-400 hover:text-white">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="font-bold text-lg capitalize">{activeTab === 'pending' ? 'Pending AI Updates' : activeTab.replace('-', ' ')}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={openProfileModal}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition"
            >
              <User className="w-3.5 h-3.5" /> Edit Profile
            </button>
            <a href={hubUrl} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              Opportunity Hub Linked <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        <div className="p-4 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* STUDENT DASHBOARD */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500 font-medium">Assigned Academic Scope</div>
                    <button
                      onClick={openProfileModal}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline"
                    >
                      <Pencil className="w-3 h-3" /> Edit Profile
                    </button>
                  </div>
                  <div className="text-xl font-bold mt-1">{user.course} • Sem {user.semester}</div>
                  <button
                    onClick={() => setShowAllResources(!showAllResources)}
                    className={`mt-2 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition ${showAllResources ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 border-blue-200 dark:border-blue-800'}`}
                  >
                    {showAllResources ? 'Showing ALL StudyHub Content ✓' : 'Click to View ALL Content'}
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 font-medium">
                    {showAllResources ? 'Total StudyHub Resources' : 'Your Filtered Resources'}
                  </div>
                  <div className="text-xl font-bold mt-1">{studentResources.length} Documents</div>
                  <div className="text-xs text-slate-500 mt-2">Syllabus, PYQs & Practice Sets</div>
                </div>
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 font-medium">Study Tasks Completed</div>
                  <div className="text-xl font-bold mt-1">{tasks.filter(t => t.done).length} / {tasks.length}</div>
                  <div className="text-xs text-emerald-600 mt-2">Saved locally in browser</div>
                </div>
              </div>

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

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-base">
                    {showAllResources ? 'All Recent StudyHub Resources' : `Your Recent ${user.course} Sem ${user.semester} Resources`}
                  </h3>
                  <button onClick={() => navigateTo('resources')} className="text-xs text-blue-600 hover:underline font-medium">View all →</button>
                </div>
                {studentResources.length === 0 ? (
                  <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 space-y-2">
                    <p>No resources uploaded for {user.course} Sem {user.semester} yet.</p>
                    <button
                      onClick={() => setShowAllResources(true)}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      View all resources available on StudyHub →
                    </button>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-3">
                    {studentResources.slice(0, 4).map(doc => (
                      <div key={doc.id} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300">{doc.type}</span>
                            {showAllResources && (
                              <span className="text-[10px] text-slate-400">{doc.course} Sem {doc.semester}</span>
                            )}
                          </div>
                          <div className="font-semibold text-sm mt-1.5">{doc.title}</div>
                          <div className="text-xs text-slate-500">{doc.subject} ({doc.code}) • {doc.session}</div>
                        </div>
                        <button onClick={() => openPreview(doc)} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-900/40">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* PENDING AI UPDATES (ADMIN ONLY) */}
          {activeTab === 'pending' && user.role === 'admin' && (
            <PendingUpdatesTab />
          )}

          {/* ACADEMIC RESOURCES */}
          {activeTab === 'resources' && (
            <div className="space-y-4">
              {/* Toggle Bar: My Course/Sem vs All Content */}
              {user.role !== 'admin' && (
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500">
                    Showing: <strong className="text-slate-900 dark:text-white">{showAllResources ? 'All Courses & Semesters on StudyHub' : `${user.course} • Sem ${user.semester} Only`}</strong>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowAllResources(false)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${!showAllResources ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
                    >
                      My Sem ({user.course} {user.semester})
                    </button>
                    <button
                      onClick={() => setShowAllResources(true)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${showAllResources ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
                    >
                      All StudyHub Content ({resources.length})
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search subject, course, code, or title..."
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
              <div className="flex gap-1.5 flex-wrap items-center">
                <span className="text-xs text-slate-500 mr-1">Filter by Unit:</span>
                {['All', '1', '2', '3', '4', '5'].map(u => (
                  <button
                    key={u}
                    onClick={() => setUnitFilter(u)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${unitFilter === u ? 'bg-slate-900 dark:bg-blue-600 text-white border-transparent' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'}`}
                  >
                    {u === 'All' ? 'All Units' : `Unit ${u}`}
                  </button>
                ))}
              </div>

              {loadingResources ? (
                <div className="p-8 text-center text-sm text-slate-500">Loading resources from Supabase...</div>
              ) : filteredResources.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
                  No academic resources found matching your filter.
                </div>
              ) : (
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
                        <span className="text-xs text-slate-400">{doc.pages} • {doc.size}</span>
                        <div className="flex gap-2">
                          <button onClick={() => openPreview(doc)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">
                            <Eye className="w-3.5 h-3.5" /> View
                          </button>
                          {doc.fileUrl && (
                            <a
                              href={doc.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 text-white hover:bg-blue-700"
                            >
                              <Download className="w-3.5 h-3.5" /> PDF
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* AI UNIT QUIZ */}
          {activeTab === 'quiz' && <UnitQuizTab user={user} resources={resources} />}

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
              {tasks.length === 0 ? (
                <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
                  No study tasks yet. Add your first goal above!
                </div>
              ) : (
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
              )}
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

          {/* AFTER THIS SEMESTER */}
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
                  <div className="grid grid-cols-3 gap-2">
                    <select value={newRes.type} onChange={e => setNewRes({ ...newRes, type: e.target.value })} className="px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent">
                      <option value="Syllabus">Syllabus</option><option value="PYQ">PYQ</option><option value="Sample Paper">Sample Paper</option><option value="Important Questions">Important Questions</option>
                    </select>
                    <select value={newRes.unit} onChange={e => setNewRes({ ...newRes, unit: e.target.value })} className="px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent">
                      <option value="">All / Full Sem</option>
                      <option value="1">Unit 1</option>
                      <option value="2">Unit 2</option>
                      <option value="3">Unit 3</option>
                      <option value="4">Unit 4</option>
                      <option value="5">Unit 5</option>
                    </select>
                    <input value={newRes.code} onChange={e => setNewRes({ ...newRes, code: e.target.value })} placeholder="Code (e.g. BCA-101)" className="px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent" />
                  </div>
                  <input required value={newRes.subject} onChange={e => setNewRes({ ...newRes, subject: e.target.value })} placeholder="Subject Name" className="w-full px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent" />
                  <input required value={newRes.title} onChange={e => setNewRes({ ...newRes, title: e.target.value })} placeholder="Document Title" className="w-full px-3 py-2 text-xs rounded-lg border dark:border-slate-700 bg-transparent" />
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={e => setPdfFile(e.target.files[0])}
                    className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700"
                  />
                  <button type="submit" disabled={uploading} className="w-full py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 disabled:opacity-50">
                    {uploading ? 'Uploading to Supabase...' : 'Publish Resource'}
                  </button>
                </form>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="font-bold text-base flex items-center gap-2"><Settings className="w-4 h-4 text-emerald-500" /> Opportunity Hub Integration</h3>
                <div>
                  <label className="text-xs text-slate-500 block mb-1">Configurable External URL</label>
                  <input value={hubUrl} onChange={e => setHubUrl(e.target.value)} className="w-full px-3 py-2 text-xs font-mono rounded-lg border dark:border-slate-700 bg-transparent" />
                </div>
                <div className="pt-2">
                  <div className="text-xs font-semibold mb-2">Active Student Verification Codes ({ACCESS_CODES.length}):</div>
                  <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                    {ACCESS_CODES.map(c => (
                      <div key={c.code} className="text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-800 flex justify-between font-mono">
                        <span>{c.code}</span>
                        <span className="text-slate-500">{c.course} {c.branch !== 'General' ? `${c.branch} ` : ''}Sem {c.semester}</span>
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

      {/* COMPLETE EDIT PROFILE MODAL */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">Edit Your Profile</h3>
                <p className="text-xs text-slate-500">Update your course, branch, or semester anytime.</p>
              </div>
              <button onClick={closeProfileModal} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Full Name</label>
                <input
                  required
                  value={profileForm.name}
                  onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">College Roll / Student Code</label>
                <input
                  required
                  value={profileForm.studentCode}
                  onChange={e => setProfileForm({ ...profileForm, studentCode: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Course</label>
                  <select
                    value={profileForm.course}
                    onChange={e => {
                      const nextCourse = e.target.value;
                      setProfileForm({
                        ...profileForm,
                        course: nextCourse,
                        branch: nextCourse === 'BTech' ? 'CSE' : 'General',
                        semester: nextCourse !== 'BTech' && profileForm.semester > 6 ? 1 : profileForm.semester,
                      });
                    }}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                  >
                    <option value="BCA">BCA</option>
                    <option value="BTech">BTech</option>
                    <option value="BBA">BBA</option>
                    <option value="MBA">MBA</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Semester</label>
                  <select
                    value={profileForm.semester}
                    onChange={e => setProfileForm({ ...profileForm, semester: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                  >
                    {Array.from({ length: maxSemestersForForm }, (_, i) => i + 1).map(sem => (
                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                </div>
              </div>

              {profileForm.course === 'BTech' && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Branch</label>
                  <input
                    value={profileForm.branch}
                    onChange={e => setProfileForm({ ...profileForm, branch: e.target.value })}
                    placeholder="e.g. CSE, IT, ME"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                  />
                </div>
              )}

              {profileMsg && (
                <div className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {profileMsg}
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeProfileModal}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-50"
                >
                  {savingProfile ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-2xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-semibold text-blue-600">{previewDoc.type} • {previewDoc.code}</span>
                <h3 className="font-bold text-lg">{previewDoc.title}</h3>
              </div>
              <button onClick={closePreview} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-5 h-5" /></button>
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
                No PDF URL attached to this resource yet.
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