import React, { useState, useEffect, useMemo } from 'react';
import { Analytics } from '@vercel/analytics/react';
import {
  Search, Compass, Trophy, BrainCircuit, Award, Briefcase, Cpu, Calendar,
  GraduationCap, ShieldCheck, Clock, MapPin, ExternalLink, Bookmark,
  Share2, Flag, CheckCircle2, AlertTriangle, XCircle, Filter, ChevronRight,
  User, LayoutDashboard, PlusCircle, Shield, Menu, X, ArrowRight,
  Sparkles, Globe, Users, Info, Trash2, Check
} from 'lucide-react';
import { supabase } from './supabaseClient';

// --- DEMO DATASET (Clearly marked as Demo Data) ---
const INITIAL_OPPORTUNITIES = [
  {
    id: 'opp-1',
    title: 'Google Summer of Code (GSoC) — Demo Listing',
    organization: 'Google Open Source',
    logoText: 'G',
    logoBg: 'from-blue-500 to-indigo-600',
    category: 'Internships & Jobs',
    fee: 'Free',
    mode: 'Online',
    region: 'International',
    education: ['College', 'Graduate'],
    academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
    skillLevel: 'Intermediate',
    status: 'Open',
    verificationStatus: 'Needs verification',
    certificate: true,
    prizeOrStipend: true,
    stipendDetails: 'Varies by project size and country (Demo)',
    deadline: '2027-04-02',
    openingDate: '2027-03-16',
    location: 'Remote / Worldwide',
    officialUrl: 'https://summerofcode.withgoogle.com/',
    sourceUrl: 'https://summerofcode.withgoogle.com/',
    lastVerified: '2026-12-20',
    featured: true,
    trending: true,
    description: 'A global, online program focused on bringing new contributors into open source software development. Contributors work with an open source organization on a programming project under the guidance of mentors.',
    eligibility: 'Must be at least 18 years old and eligible to work in the country you reside in during the program.',
    fields: ['Computer Science', 'Software Engineering', 'BCA', 'B.Tech', 'All Tech Fields'],
    isDemo: true
  },
  {
    id: 'opp-2',
    title: 'Smart India Hackathon (SIH) — Demo Listing',
    organization: 'Ministry of Education Innovation Cell',
    logoText: 'SIH',
    logoBg: 'from-orange-500 to-amber-600',
    category: 'Hackathons & Competitions',
    fee: 'Free',
    mode: 'Hybrid',
    region: 'India',
    education: ['College'],
    academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
    skillLevel: 'Beginner',
    status: 'Closing Soon',
    verificationStatus: 'Needs verification',
    certificate: true,
    prizeOrStipend: true,
    stipendDetails: '₹1,00,000 per winning team (Demo)',
    deadline: '2027-01-15',
    openingDate: '2026-11-01',
    location: 'Pan India Nodal Centers',
    officialUrl: 'https://www.sih.gov.in/',
    sourceUrl: 'https://www.sih.gov.in/',
    lastVerified: '2026-12-18',
    featured: true,
    trending: true,
    description: 'Nationwide initiative to provide students a platform to solve some of the pressing problems we face in our daily lives, fostering a culture of product innovation and problem-solving.',
    eligibility: 'Teams of 6 students from the same college with at least one female team member.',
    fields: ['All Engineering', 'BCA', 'MCA', 'Science', 'Management'],
    isDemo: true
  },
  {
    id: 'opp-3',
    title: 'Microsoft Learn Student Ambassadors — Demo',
    organization: 'Microsoft',
    logoText: 'MS',
    logoBg: 'from-cyan-500 to-blue-600',
    category: 'Student Ambassador Programs',
    fee: 'Free',
    mode: 'Online',
    region: 'International',
    education: ['College'],
    academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
    skillLevel: 'Beginner',
    status: 'Open',
    verificationStatus: 'Verified',
    certificate: true,
    prizeOrStipend: false,
    stipendDetails: 'Azure credits, mentorship, swag & certifications (Demo)',
    deadline: '2027-03-31',
    openingDate: '2026-09-01',
    location: 'Global / Remote',
    officialUrl: 'https://mvp.microsoft.com/studentambassadors',
    sourceUrl: 'https://mvp.microsoft.com/studentambassadors',
    lastVerified: '2026-12-22',
    featured: true,
    trending: false,
    description: 'A global group of campus leaders eager to help fellow students, create robust tech communities, and develop technical and career skills for the future.',
    eligibility: 'At least 16 years old, enrolled full-time in an accredited academic institution.',
    fields: ['All Fields', 'Computer Science', 'BCA', 'B.Tech'],
    isDemo: true
  },
  {
    id: 'opp-4',
    title: 'CS50’s Introduction to AI with Python — Demo',
    organization: 'HarvardX (edX)',
    logoText: 'H',
    logoBg: 'from-rose-500 to-red-700',
    category: 'Free AI Learning',
    fee: 'Free',
    mode: 'Online',
    region: 'International',
    education: ['School', 'College', 'Graduate'],
    academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
    skillLevel: 'Beginner',
    status: 'Open',
    verificationStatus: 'Verified',
    certificate: true,
    prizeOrStipend: false,
    stipendDetails: 'Free course + free HarvardX-style CS50 certificate (Verified paid cert optional on edX)',
    deadline: '2027-12-31',
    openingDate: '2026-01-01',
    location: 'Self-paced Online',
    officialUrl: 'https://cs50.harvard.edu/ai/',
    sourceUrl: 'https://cs50.harvard.edu/ai/',
    lastVerified: '2026-12-15',
    featured: true,
    trending: true,
    description: 'Learn to use machine learning in Python in this introductory course on artificial intelligence. Covers graph search, optimization, reinforcement learning, and neural networks.',
    eligibility: 'Open to all learners. Basic familiarity with Python is recommended.',
    fields: ['Computer Science', 'AI', 'Data Science', 'All Fields'],
    isDemo: true
  },
  {
    id: 'opp-5',
    title: 'GitHub Student Developer Pack — Demo',
    organization: 'GitHub Education',
    logoText: 'GH',
    logoBg: 'from-slate-600 to-slate-800',
    category: 'Free AI Tools & Credits',
    fee: 'Free',
    mode: 'Online',
    region: 'International',
    education: ['School', 'College'],
    academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
    skillLevel: 'Beginner',
    status: 'Open',
    verificationStatus: 'Verified',
    certificate: false,
    prizeOrStipend: false,
    stipendDetails: 'Free Copilot, cloud credits, domain & dev tools (Demo)',
    deadline: '2027-12-31',
    openingDate: '2026-01-01',
    location: 'Online',
    officialUrl: 'https://education.github.com/pack',
    sourceUrl: 'https://education.github.com/pack',
    lastVerified: '2026-12-24',
    featured: false,
    trending: true,
    description: 'Get free access to the best developer tools in one place so you can learn by doing—including GitHub Copilot, cloud hosting credits, IDEs, and design software.',
    eligibility: 'Currently enrolled in a degree or diploma granting course of study and at least 13 years old.',
    fields: ['All Fields', 'Computer Science', 'BCA', 'B.Tech'],
    isDemo: true
  },
  {
    id: 'opp-6',
    title: 'National Scholarship Portal (NSP) — Demo',
    organization: 'Government of India',
    logoText: 'IN',
    logoBg: 'from-emerald-500 to-teal-700',
    category: 'Scholarships & Grants',
    fee: 'Free',
    mode: 'Online',
    region: 'India',
    education: ['School', 'College', 'Graduate'],
    academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
    skillLevel: 'Beginner',
    status: 'Closing Soon',
    verificationStatus: 'Needs verification',
    certificate: false,
    prizeOrStipend: true,
    stipendDetails: 'Varies by scheme (Demo)',
    deadline: '2027-01-10',
    openingDate: '2026-08-15',
    location: 'India',
    officialUrl: 'https://scholarships.gov.in/',
    sourceUrl: 'https://scholarships.gov.in/',
    lastVerified: '2026-12-10',
    featured: false,
    trending: false,
    description: 'One-stop solution through which various services starting from student application, application receipt, processing, sanction and disbursal of various scholarships are enabled.',
    eligibility: 'Depends on individual Central/State scholarship scheme guidelines.',
    fields: ['All Fields'],
    isDemo: true
  },
  {
    id: 'opp-7',
    title: 'Generative AI Fundamentals Badge — Demo',
    organization: 'Google Cloud Skills Boost',
    logoText: 'GC',
    logoBg: 'from-purple-500 to-indigo-600',
    category: 'Free Certificates',
    fee: 'Free',
    mode: 'Online',
    region: 'International',
    education: ['School', 'College', 'Graduate'],
    academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
    skillLevel: 'Beginner',
    status: 'Open',
    verificationStatus: 'Verified',
    certificate: true,
    prizeOrStipend: false,
    stipendDetails: 'Free course + free digital skill badge (Demo)',
    deadline: '2027-12-31',
    openingDate: '2026-01-01',
    location: 'Online',
    officialUrl: 'https://www.cloudskillsboost.google/',
    sourceUrl: 'https://www.cloudskillsboost.google/',
    lastVerified: '2026-12-21',
    featured: false,
    trending: false,
    description: 'Introductory learning path explaining what Generative AI is, how it is used, and how it differs from traditional machine learning methods.',
    eligibility: 'Open to everyone.',
    fields: ['All Fields', 'AI', 'Cloud Computing'],
    isDemo: true
  },
  {
    id: 'opp-8',
    title: 'GDG Campus Tech Communities & DevFest — Demo',
    organization: 'Google Developer Groups',
    logoText: 'GDG',
    logoBg: 'from-indigo-500 to-blue-600',
    category: 'Events & Communities',
    fee: 'Free',
    mode: 'Offline',
    region: 'India',
    education: ['College', 'Graduate'],
    academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
    skillLevel: 'Beginner',
    status: 'Open',
    verificationStatus: 'Needs verification',
    certificate: true,
    prizeOrStipend: false,
    stipendDetails: 'Networking, workshops & community swag (Demo)',
    deadline: '2027-02-28',
    openingDate: '2026-12-01',
    location: 'Major Indian Cities',
    officialUrl: 'https://gdg.community.dev/',
    sourceUrl: 'https://gdg.community.dev/',
    lastVerified: '2026-12-19',
    featured: false,
    trending: false,
    description: 'Community-led developer events hosted by GDG chapters across India featuring talks, hands-on workshops, and networking on Web, AI, Cloud, and Android.',
    eligibility: 'Open to students and developers.',
    fields: ['All Fields', 'Computer Science', 'Design'],
    isDemo: true
  }
];

const CATEGORIES = [
  { name: 'Student Ambassador Programs', icon: Users, desc: 'Campus leader, tech & AI ambassador roles', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
  { name: 'Hackathons & Competitions', icon: Trophy, desc: 'AI, web dev, national & global hackathons', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  { name: 'Free AI Learning', icon: BrainCircuit, desc: 'AI, ML, Python, prompt engineering courses', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
  { name: 'Free Certificates', icon: Award, desc: 'Verified free courses & skill badges', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  { name: 'Internships & Jobs', icon: Briefcase, desc: 'Paid, remote & fresher career roles', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  { name: 'Free AI Tools & Credits', icon: Cpu, desc: 'API credits, student packs & free software', color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20' },
  { name: 'Events & Communities', icon: Calendar, desc: 'DevFests, workshops & tech meetups', color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' },
  { name: 'Scholarships & Grants', icon: GraduationCap, desc: 'Govt, private scholarships & research grants', color: 'text-teal-400', bg: 'bg-teal-500/10 border-teal-500/20' }
];

const DEFAULT_PROFILE = {
  name: 'Guest Student',
  email: 'student@example.com',
  education: 'College',
  college: '',
  academicYear: 'First Year',
  fieldOfStudy: 'BCA',
  interests: ['Hackathons & Competitions', 'Free AI Learning', 'Internships & Jobs'],
  notificationsEnabled: false
};

export default function App() {
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMessage, setAuthMessage] = useState('');
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [resetError, setResetError] = useState('');

  const [opportunities, setOpportunities] = useState(() => {
    try {
      const saved = localStorage.getItem('oh_opportunities');
      return saved ? JSON.parse(saved) : INITIAL_OPPORTUNITIES;
    } catch { return INITIAL_OPPORTUNITIES; }
  });
  const [dbLoading, setDbLoading] = useState(true);

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('oh_saved');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('oh_profile');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch { return DEFAULT_PROFILE; }
  });
  const [submissions, setSubmissions] = useState(() => {
    try {
      const saved = localStorage.getItem('oh_submissions');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [reports, setReports] = useState(() => {
    try {
      const saved = localStorage.getItem('oh_reports');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [page, setPage] = useState('home');
  const [selectedOppId, setSelectedOppId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportText, setReportText] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterFee, setFilterFee] = useState('All');
  const [filterMode, setFilterMode] = useState('All');
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterEducation, setFilterEducation] = useState('All');
  const [filterYear, setFilterYear] = useState('All');
  const [filterSkill, setFilterSkill] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCertOnly, setFilterCertOnly] = useState(false);
  const [filterPrizeOnly, setFilterPrizeOnly] = useState(false);
  const [sortBy, setSortBy] = useState('deadline');

  // Navigation helper with browser history support for phone Back button
  const navigateTo = (targetPage, oppId = null) => {
    setPage(targetPage);
    if (oppId !== null) setSelectedOppId(oppId);
    setMobileMenuOpen(false);
    window.history.pushState({ page: targetPage, oppId, modal: null }, '', `#${targetPage}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuthModal = (msg = '') => {
    if (msg) setAuthMessage(msg);
    setShowAuthModal(true);
    window.history.pushState({ page, oppId: selectedOppId, modal: 'auth' }, '', `#${page}`);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
    if (window.history.state?.modal === 'auth') {
      window.history.back();
    }
  };

  const openReportModal = () => {
    setShowReportModal(true);
    window.history.pushState({ page, oppId: selectedOppId, modal: 'report' }, '', `#${page}`);
  };

  const closeReportModal = () => {
    setShowReportModal(false);
    if (window.history.state?.modal === 'report') {
      window.history.back();
    }
  };

  // Listen for phone/browser Back button
  useEffect(() => {
    const initialHash = window.location.hash.replace('#', '');
    const validPages = ['home', 'explore', 'detail', 'dashboard', 'suggest', 'admin'];
    if (validPages.includes(initialHash)) {
      setPage(initialHash);
    }
    window.history.replaceState(
      { page: validPages.includes(initialHash) ? initialHash : 'home', oppId: null, modal: null },
      '',
      `#${validPages.includes(initialHash) ? initialHash : 'home'}`
    );

    const handlePopState = (event) => {
      if (event.state) {
        if (event.state.modal !== 'auth') setShowAuthModal(false);
        if (event.state.modal !== 'report') setShowReportModal(false);
        if (event.state.modal !== 'reset') setShowResetModal(false);
        if (event.state.oppId !== undefined) setSelectedOppId(event.state.oppId);
        if (event.state.page) setPage(event.state.page);
      } else {
        setShowAuthModal(false);
        setShowReportModal(false);
        setShowResetModal(false);
        setPage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    // Check current session on load
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (!currentUser) {
        setAuthMessage('Log in to save opportunities and sync them across devices.');
        setShowAuthModal(true);
      }
    });

    // Listen for login / logout events
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setShowResetModal(true);
        setShowAuthModal(false);
        window.history.pushState({ page, oppId: selectedOppId, modal: 'reset' }, '', `#${page}`);
      }
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        setShowAuthModal(false);
        setAuthError('');
        // Mobile-first redirect: on phone, go directly to dashboard after sign in
        if (event === 'SIGNED_IN' && window.innerWidth < 768) {
          setPage('dashboard');
          window.history.replaceState({ page: 'dashboard', oppId: null, modal: null }, '', '#dashboard');
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setSavedIds([]);
      return;
    }
    supabase
      .from('saved_opportunities')
      .select('opportunity_id')
      .eq('user_id', user.id)
      .then(({ data, error }) => {
        if (!error && data) {
          setSavedIds(data.map((row) => row.opportunity_id));
        }
      });
  }, [user]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('profiles')
      .select('full_name, education, academic_year, field_of_study')
      .eq('id', user.id)
      .single()
      .then(({ data, error }) => {
        if (!error && data) {
          setProfile({
            name: data.full_name || '',
            education: data.education || 'College',
            academicYear: data.academic_year || 'First Year',
            fieldOfStudy: data.field_of_study || '',
          });
        }
      });
  }, [user]);

  const handleForgotPassword = async () => {
    if (!authEmail) {
      setAuthError('Enter your email address first, then click Forgot password.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    const { error } = await supabase.auth.resetPasswordForEmail(authEmail, {
      redirectTo: window.location.origin,
    });
    setAuthLoading(false);
    if (error) {
      setAuthError(error.message);
    } else {
      notify('Password reset link sent! Check your email.');
      closeAuthModal();
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setResetError('Password must be at least 6 characters.');
      return;
    }
    setResetError('');
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      setResetError(error.message);
    } else {
      notify('Password updated successfully!');
      setNewPassword('');
      setShowResetModal(false);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    const { error } =
      authMode === 'login'
        ? await supabase.auth.signInWithPassword({ email: authEmail, password: authPassword })
        : await supabase.auth.signUp({ email: authEmail, password: authPassword });

    setAuthLoading(false);
    if (error) {
      setAuthError(error.message);
    } else {
      setAuthEmail('');
      setAuthPassword('');
      setShowAuthModal(false);
    }
  };

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const { data, error } = await supabase
          .from('opportunities')
          .select('*')
          .eq('status', 'approved')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Supabase fetch error:', error);
        } else if (data && data.length > 0) {
          setOpportunities(data);
        }
      } catch (err) {
        console.error('Unexpected error:', err);
      } finally {
        setDbLoading(false);
      }
    };

    fetchOpportunities();
  }, []);

  useEffect(() => { try { localStorage.setItem('oh_opportunities', JSON.stringify(opportunities)); } catch {} }, [opportunities]);
  useEffect(() => { try { localStorage.setItem('oh_saved', JSON.stringify(savedIds)); } catch {} }, [savedIds]);
  useEffect(() => { try { localStorage.setItem('oh_profile', JSON.stringify(profile)); } catch {} }, [profile]);
  useEffect(() => { try { localStorage.setItem('oh_submissions', JSON.stringify(submissions)); } catch {} }, [submissions]);
  useEffect(() => { try { localStorage.setItem('oh_reports', JSON.stringify(reports)); } catch {} }, [reports]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const toggleSave = async (id) => {
    if (!user) {
      openAuthModal('Please log in to bookmark opportunities.');
      return;
    }

    const isSaved = savedIds.includes(id);
    if (isSaved) {
      setSavedIds((prev) => prev.filter((x) => x !== id));
      notify('Removed from saved opportunities');
      await supabase
        .from('saved_opportunities')
        .delete()
        .eq('user_id', user.id)
        .eq('opportunity_id', id);
    } else {
      setSavedIds((prev) => [...prev, id]);
      notify('Saved to your opportunities');
      await supabase
        .from('saved_opportunities')
        .insert({ user_id: user.id, opportunity_id: id });
    }
  };

  const handleSaveProfile = async () => {
    if (!user) {
      openAuthModal('Please log in to save your profile.');
      return;
    }

    const { error } = await supabase.from('profiles').upsert({
      id: user.id,
      full_name: profile.name,
      education: profile.education,
      academic_year: profile.academicYear,
      field_of_study: profile.fieldOfStudy,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      notify('Failed to save profile');
    } else {
      notify('Profile saved to your account!');
    }
  };

  const openDetail = (id) => {
    navigateTo('detail', id);
  };

  const goToCategory = (catName) => {
    setFilterCategory(catName);
    navigateTo('explore');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterCategory('All');
    setFilterFee('All');
    setFilterMode('All');
    setFilterRegion('All');
    setFilterEducation('All');
    setFilterYear('All');
    setFilterSkill('All');
    setFilterStatus('All');
    setFilterCertOnly(false);
    setFilterPrizeOnly(false);
  };

  const stats = useMemo(() => ({
    total: opportunities.length,
    open: opportunities.filter((o) => o.status === 'approved' || o.status === 'Open').length,
    freeResources: opportunities.filter((o) => o.fee === 'Free').length,
    closingSoon: opportunities.filter((o) => o.status === 'Closing Soon').length
  }), [opportunities]);

  const filteredOpps = useMemo(() => {
    return opportunities
      .filter((o) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const endDateStr = o.deadline || (o.description?.includes(' - ') ? o.description.split(' - ')[1] : null);
        if (endDateStr) {
          const endDate = new Date(endDateStr);
          if (!isNaN(endDate) && endDate < today) return false;
        }
        const q = (searchQuery || '').toLowerCase().trim();
        const matchesSearch =
          !q ||
          (o.title || '').toLowerCase().includes(q) ||
          (o.organization || '').toLowerCase().includes(q) ||
          (o.category || '').toLowerCase().includes(q) ||
          (o.description || '').toLowerCase().includes(q);
        const matchesCat = filterCategory === 'All' || o.category === filterCategory;
        const matchesFee = filterFee === 'All' || o.fee === filterFee;
        const matchesMode = filterMode === 'All' || o.mode === filterMode;
        const matchesRegion = filterRegion === 'All' || o.region === filterRegion;
        const matchesEdu = filterEducation === 'All' || o.education?.includes(filterEducation);
        const matchesYear = filterYear === 'All' || o.academicYears?.includes(filterYear);
        const matchesSkill = filterSkill === 'All' || o.skillLevel === filterSkill;
        const matchesStatus = filterStatus === 'All' || o.status === filterStatus;
        const matchesCert = !filterCertOnly || o.certificate;
        const matchesPrize = !filterPrizeOnly || o.prizeOrStipend;
        return matchesSearch && matchesCat && matchesFee && matchesMode && matchesRegion && matchesEdu && matchesYear && matchesSkill && matchesStatus && matchesCert && matchesPrize;
      })
      .sort((a, b) => {
        if (sortBy === 'deadline') return new Date(a.deadline) - new Date(b.deadline);
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        return 0;
      });
  }, [opportunities, searchQuery, filterCategory, filterFee, filterMode, filterRegion, filterEducation, filterYear, filterSkill, filterStatus, filterCertOnly, filterPrizeOnly, sortBy]);

  const checkEligibility = (opp) => {
    const eduText = (opp.education_level || '').toLowerCase();
    const userEdu = (profile.education || '').toLowerCase();
    const eduMatch = !opp.education_level || eduText.includes(userEdu) || eduText.includes('college') || eduText.includes('any') || eduText.includes('all');
    const yearMatch = opp.academicYears ? opp.academicYears.includes(profile.academicYear) : true;
    if (eduMatch && yearMatch) return { label: 'Likely eligible', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', icon: CheckCircle2 };
    if (eduMatch || yearMatch) return { label: 'Check eligibility', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30', icon: AlertTriangle };
    return { label: 'Not eligible based on provided criteria', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30', icon: XCircle };
  };

  const [subForm, setSubForm] = useState({
    title: '', organization: '', category: 'Hackathons & Competitions',
    description: '', officialUrl: '', deadline: '', contactEmail: ''
  });

  const handleSubmission = async (e) => {
    e.preventDefault();
    if (!subForm.title || !subForm.organization || !subForm.officialUrl) {
      notify('Please fill in required fields.');
      return;
    }

    const { error } = await supabase.from('opportunities').insert([
      {
        title: subForm.title,
        organization: subForm.organization,
        category: subForm.category,
        official_url: subForm.officialUrl,
        deadline: subForm.deadline || null,
        description: subForm.description || null,
        status: 'pending',
      },
    ]);

    if (error) {
      console.error('Supabase insert error:', error);
      notify('Could not submit right now. Please try again.');
      return;
    }

    // Send email notification via Web3Forms
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '4dc08ed2-1c79-4131-bfa5-f329490e4417',
          subject: `New Opportunity Hub Suggestion: ${subForm.title}`,
          from_name: 'Opportunity Hub',
          message: `
Title: ${subForm.title}
Organization: ${subForm.organization}
Category: ${subForm.category}
URL: ${subForm.officialUrl}
Deadline: ${subForm.deadline || 'Not specified'}
Description: ${subForm.description || 'None'}
          `.trim(),
        }),
      });
    } catch (emailErr) {
      console.error('Email notification failed:', emailErr);
    }

    setSubForm({
      title: '',
      organization: '',
      category: 'Hackathons & Competitions',
      description: '',
      officialUrl: '',
      deadline: '',
      contactEmail: '',
    });
    notify('Submitted for admin review! It will appear publicly once approved.');
  };

  const approveSubmission = (sub) => {
    const newOpp = {
      id: `opp-${Date.now()}`,
      title: sub.title,
      organization: sub.organization,
      logoText: sub.organization.slice(0, 2).toUpperCase(),
      logoBg: 'from-blue-600 to-purple-600',
      category: sub.category,
      fee: 'Free',
      mode: 'Online',
      region: 'India',
      education: ['College'],
      academicYears: ['First Year', 'Second Year', 'Third Year', 'Final Year'],
      skillLevel: 'Beginner',
      status: 'Open',
      verificationStatus: 'Needs verification',
      certificate: true,
      prizeOrStipend: false,
      stipendDetails: 'Check official website',
      deadline: sub.deadline || '2027-06-30',
      openingDate: new Date().toISOString().split('T')[0],
      location: 'Online / Check official site',
      officialUrl: sub.officialUrl,
      sourceUrl: sub.officialUrl,
      lastVerified: new Date().toISOString().split('T')[0],
      featured: false,
      trending: false,
      description: sub.description || 'Community submitted opportunity.',
      eligibility: 'Check official organizer website.',
      fields: ['All Fields'],
      isDemo: false
    };
    setOpportunities((prev) => [newOpp, ...prev]);
    setSubmissions((prev) => prev.filter((s) => s.id !== sub.id));
    notify('Submission approved & published!');
  };

  const deleteOpportunity = (id) => {
    setOpportunities((prev) => prev.filter((o) => o.id !== id));
    notify('Opportunity removed.');
  };

  const toggleVerified = (id) => {
    setOpportunities((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, verificationStatus: o.verificationStatus === 'Verified' ? 'Needs verification' : 'Verified', lastVerified: new Date().toISOString().split('T')[0] }
          : o
      )
    );
    notify('Verification status updated.');
  };

  const selectedOpp = opportunities.find((o) => o.id === selectedOppId);

  const OpportunityCard = ({ opp }) => {
    const isSaved = savedIds?.includes(opp.id);
    return (
      <div className="group bg-slate-900/70 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between shadow-lg shadow-slate-950/50">
        <div>
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${opp.logoBg} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md`}>
              {opp.logoText}
            </div>
            <div className="flex items-center gap-2">
              {opp.status === 'approved' || opp.verificationStatus === 'Verified' ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="w-3 h-3" /> Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Needs Verification
                </span>
              )}
              <button onClick={(e) => { e.stopPropagation(); toggleSave(opp.id); }} className={`p-1.5 rounded-lg border transition-colors ${isSaved ? 'bg-blue-500/20 border-blue-500/40 text-blue-400' : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white'}`} title="Save Opportunity">
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <h3 className="text-white font-semibold text-lg leading-snug mb-1 group-hover:text-blue-400 transition-colors cursor-pointer" onClick={() => openDetail(opp.id)}>
            {opp.title}
          </h3>
          <p className="text-slate-400 text-sm mb-3">{opp.organization}</p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">{opp.category}</span>
            <span className={`text-xs px-2.5 py-0.5 rounded-full border ${opp.fee === 'Free' ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20' : 'bg-slate-800 text-slate-300 border-slate-700'}`}>{opp.fee}</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">{opp.mode}</span>
          </div>

          <div className="space-y-1.5 text-xs text-slate-400 mb-5">
            <div className="flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5 text-slate-500" /> <span>{opp.education || 'Open to all students'}</span></div>
            <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-slate-500" /> <span>Deadline: <strong className="text-slate-200">{opp.deadline || (opp.description?.includes(' - ') ? opp.description.split(' - ')[1] : 'Check official site')}</strong></span></div>
          </div>
        </div>

        <button onClick={() => openDetail(opp.id)} className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 text-white text-sm font-medium transition-all flex items-center justify-center gap-2">
          View Details <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 font-sans selection:bg-blue-500/30 selection:text-blue-200 flex flex-col">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white px-5 py-3 rounded-xl shadow-2xl shadow-blue-900/50 border border-blue-400/30 flex items-center gap-2 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#060B18]/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">OPPORTUNITY HUB</span>
          </button>

          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-300">
            <button onClick={() => navigateTo('home')} className={`px-3 py-2 rounded-lg hover:text-white transition ${page === 'home' ? 'text-white bg-slate-800/80' : ''}`}>Home</button>
            <button onClick={() => { resetFilters(); navigateTo('explore'); }} className={`px-3 py-2 rounded-lg hover:text-white transition ${page === 'explore' && filterCategory === 'All' ? 'text-white bg-slate-800/80' : ''}`}>Explore</button>
            <button onClick={() => goToCategory('Hackathons & Competitions')} className={`px-3 py-2 rounded-lg hover:text-white transition ${page === 'explore' && filterCategory === 'Hackathons & Competitions' ? 'text-white bg-slate-800/80' : ''}`}>Hackathons</button>
            <button onClick={() => goToCategory('Free AI Learning')} className={`px-3 py-2 rounded-lg hover:text-white transition ${page === 'explore' && filterCategory === 'Free AI Learning' ? 'text-white bg-slate-800/80' : ''}`}>Free Courses</button>
            <button onClick={() => goToCategory('Student Ambassador Programs')} className={`px-3 py-2 rounded-lg hover:text-white transition ${page === 'explore' && filterCategory === 'Student Ambassador Programs' ? 'text-white bg-slate-800/80' : ''}`}>Ambassadors</button>
            <button onClick={() => goToCategory('Internships & Jobs')} className={`px-3 py-2 rounded-lg hover:text-white transition ${page === 'explore' && filterCategory === 'Internships & Jobs' ? 'text-white bg-slate-800/80' : ''}`}>Internships</button>
            <button onClick={() => navigateTo('suggest')} className={`px-3 py-2 rounded-lg hover:text-white transition ${page === 'suggest' ? 'text-white bg-slate-800/80' : ''}`}>Suggest</button>
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <button onClick={() => navigateTo('dashboard')} className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-medium shadow-lg shadow-blue-600/20 transition flex items-center gap-1.5">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </button>
          </div>

          <button className="lg:hidden p-2 text-slate-300 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-[#080F21] px-4 py-4 space-y-2">
            {[
              { label: 'Home', action: () => navigateTo('home') },
              { label: 'Explore Opportunities', action: () => { resetFilters(); navigateTo('explore'); } },
              { label: 'Hackathons', action: () => goToCategory('Hackathons & Competitions') },
              { label: 'Free AI Courses', action: () => goToCategory('Free AI Learning') },
              { label: 'Internships', action: () => goToCategory('Internships & Jobs') },
              { label: 'Suggest Opportunity', action: () => navigateTo('suggest') },
              { label: 'Student Dashboard', action: () => navigateTo('dashboard') },
            ].map((item) => (
              <button key={item.label} onClick={() => { item.action(); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium">
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* --- HOMEPAGE --- */}
        {page === 'home' && (
          <div>
            <section className="relative overflow-hidden py-20 sm:py-28 border-b border-slate-800/60">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-[#060B18] to-[#060B18]" />
              <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-medium mb-6">
                  <Sparkles className="w-3.5 h-3.5" /> Never Miss an Opportunity • Discover. Participate. Learn. Grow.
                </div>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                  Your Next Big Opportunity <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Starts Here.</span>
                </h1>
                <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
                  Discover student ambassador programs, hackathons, free AI courses, certifications, internships, scholarships and opportunities that can shape your future.
                </p>

                <form onSubmit={(e) => { e.preventDefault(); navigateTo('explore'); }} className="max-w-2xl mx-auto mb-8">
                  <div className="flex flex-col sm:flex-row gap-2 p-2 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl shadow-blue-950/50">
                    <div className="flex items-center flex-1 px-3 gap-2">
                      <Search className="w-5 h-5 text-slate-400 shrink-0" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search hackathons, internships, courses, certificates..."
                        className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none py-2 text-sm sm:text-base"
                      />
                    </div>
                    <button type="submit" className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm transition shrink-0">
                      Search
                    </button>
                  </div>
                </form>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button onClick={() => { resetFilters(); navigateTo('explore'); }} className="px-6 py-3 rounded-xl bg-white text-slate-950 font-semibold text-sm hover:bg-slate-200 transition">
                    Explore Opportunities
                  </button>
                  <button onClick={() => navigateTo('suggest')} className="px-6 py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white font-semibold text-sm hover:bg-slate-700 transition">
                    Suggest an Opportunity
                  </button>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Opportunities (Demo)', value: stats.total, color: 'text-blue-400' },
                  { label: 'Open Opportunities', value: stats.open, color: 'text-emerald-400' },
                  { label: 'Free Learning & Tools', value: stats.freeResources, color: 'text-purple-400' },
                  { label: 'Closing Soon', value: stats.closingSoon, color: 'text-amber-400' }
                ].map((stat) => (
                  <div key={stat.label} className="bg-slate-900/90 backdrop-blur border border-slate-800 rounded-2xl p-5 text-center shadow-xl">
                    <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                    <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
              <p className="text-center text-[11px] text-slate-500 mt-3">* Statistics are dynamically calculated from the current dataset (currently populated with demo records).</p>
            </section>

            {/* Featured */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">Featured Opportunities</h2>
                  <p className="text-slate-400 text-sm mt-1">Handpicked programs, hackathons, and learning paths (Demo dataset)</p>
                </div>
                <button onClick={() => { resetFilters(); navigateTo('explore'); }} className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1">
                  View all <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {opportunities.filter((o) => o.featured).slice(0, 4).map((opp) => (
                  <OpportunityCard key={opp.id} opp={opp} />
                ))}
              </div>
            </section>

            {/* Categories */}
            <section className="bg-slate-900/30 border-y border-slate-800/60 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Browse by Category</h2>
                  <p className="text-slate-400 text-sm">Explore tailored pathways for 1st-year learners through final-year graduates.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button key={cat.name} onClick={() => goToCategory(cat.name)} className={`text-left p-5 rounded-2xl border transition-all hover:-translate-y-1 bg-slate-900/70 ${cat.bg} hover:border-blue-500/40`}>
                        <Icon className={`w-7 h-7 ${cat.color} mb-3`} />
                        <h3 className="text-white font-semibold text-base mb-1">{cat.name}</h3>
                        <p className="text-slate-400 text-xs">{cat.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">How It Works</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { step: '01', title: 'Discover Opportunities', desc: 'Browse verified hackathons, free AI courses, internships, and scholarships.' },
                  { step: '02', title: 'Check Your Eligibility', desc: 'Set your academic profile to see which opportunities match your criteria.' },
                  { step: '03', title: 'Apply Officially', desc: 'Every button takes you straight to the official organizer website.' },
                  { step: '04', title: 'Participate & Grow', desc: 'Build skills, earn certificates, and grow your student portfolio.' }
                ].map((item) => (
                  <div key={item.step} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                    <div className="text-blue-400 font-bold text-sm mb-2">{item.step}</div>
                    <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* --- EXPLORE / CATEGORY PAGE --- */}
        {page === 'explore' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white">{filterCategory === 'All' ? 'Explore Opportunities' : filterCategory}</h1>
                <p className="text-slate-400 text-sm mt-1">Showing {filteredOpps.length} matching opportunities</p>
              </div>
              <div className="flex items-center gap-3">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white">
                  <option value="deadline">Sort: Soonest Deadline</option>
                  <option value="title">Sort: Alphabetical</option>
                </select>
                <button onClick={resetFilters} className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm text-slate-200 transition">Reset Filters</button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 mb-8 space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by keyword, organization, or skill..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-sm">
                <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200">
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                <select value={filterFee} onChange={(e) => setFilterFee(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200">
                  <option value="All">Free / Paid</option>
                  <option value="Free">Free</option>
                  <option value="Paid">Paid</option>
                </select>
                <select value={filterMode} onChange={(e) => setFilterMode(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200">
                  <option value="All">All Modes</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
                <select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200">
                  <option value="All">India & International</option>
                  <option value="India">India</option>
                  <option value="International">International</option>
                </select>
                <select value={filterEducation} onChange={(e) => setFilterEducation(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200">
                  <option value="All">All Education Levels</option>
                  <option value="School">School</option>
                  <option value="College">College</option>
                  <option value="Graduate">Graduate</option>
                </select>
                <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200">
                  <option value="All">All Academic Years</option>
                  <option value="First Year">First Year</option>
                  <option value="Second Year">Second Year</option>
                  <option value="Third Year">Third Year</option>
                  <option value="Final Year">Final Year</option>
                </select>
                <select value={filterSkill} onChange={(e) => setFilterSkill(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200">
                  <option value="All">All Skill Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200">
                  <option value="All">All Statuses</option>
                  <option value="Open">Open</option>
                  <option value="Closing Soon">Closing Soon</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={filterCertOnly} onChange={(e) => setFilterCertOnly(e.target.checked)} className="rounded accent-blue-500" /> Certificate Available
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={filterPrizeOnly} onChange={(e) => setFilterPrizeOnly(e.target.checked)} className="rounded accent-blue-500" /> Prize / Stipend Available
                </label>
              </div>
            </div>

            {dbLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 animate-pulse space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="h-10 w-10 rounded-xl bg-slate-800" />
                      <div className="h-6 w-20 rounded-full bg-slate-800" />
                    </div>
                    <div className="h-5 w-3/4 rounded bg-slate-800" />
                    <div className="h-4 w-1/2 rounded bg-slate-800" />
                    <div className="flex gap-2 pt-2">
                      <div className="h-6 w-24 rounded-full bg-slate-800" />
                      <div className="h-6 w-16 rounded-full bg-slate-800" />
                    </div>
                    <div className="h-10 w-full rounded-xl bg-slate-800 mt-4" />
                  </div>
                ))}
              </div>
            ) : filteredOpps.length === 0 ? (
              <div className="text-center py-20 bg-slate-900/40 border border-slate-800 rounded-2xl">
                <Search className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-white mb-1">No matching opportunities found</h3>
                <p className="text-slate-400 text-sm mb-4">Try clearing some filters or searching a different keyword.</p>
                <button onClick={resetFilters} className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium">Reset Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredOpps.map((opp) => <OpportunityCard key={opp.id} opp={opp} />)}
              </div>
            )}
          </div>
        )}

        {/* --- DETAIL PAGE --- */}
        {page === 'detail' && selectedOpp && (() => {
          const elig = checkEligibility(selectedOpp);
          const EligIcon = elig.icon;
          const isSaved = savedIds?.includes(selectedOpp.id);
          return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
              <button onClick={() => navigateTo('explore')} className="text-slate-400 hover:text-white text-sm mb-6 inline-flex items-center gap-1">← Back to Opportunities</button>
              <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedOpp.logoBg} flex items-center justify-center text-white font-bold text-xl shrink-0`}>
                      {selectedOpp.logoText}
                    </div>
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{selectedOpp.title}</h1>
                      <p className="text-slate-400 text-base">{selectedOpp.organization}</p>
                    </div>
                  </div>
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border self-start ${elig.color}`}>
                    <EligIcon className="w-4 h-4" /> {elig.label}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">{selectedOpp.category}</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">{selectedOpp.fee}</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">{selectedOpp.mode}</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">{selectedOpp.region || 'Global'}</span>
                </div>

                <div className="flex flex-wrap gap-3 mb-8 pb-8 border-b border-slate-800">
                  <a href={selectedOpp.official_url || selectedOpp.url || '#'} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm inline-flex items-center gap-2 transition">
                    Apply Now (Official Site) <ExternalLink className="w-4 h-4" />
                  </a>
                  <button onClick={() => toggleSave(selectedOpp.id)} className={`px-5 py-3 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition ${isSaved ? 'bg-blue-500/20 border-blue-500/40 text-blue-300' : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'}`}>
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} /> {isSaved ? 'Saved' : 'Save Opportunity'}
                  </button>
                  <button onClick={() => { navigator.clipboard?.writeText(selectedOpp.official_url); notify('Official link copied to clipboard!'); }} className="px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 text-sm inline-flex items-center gap-2">
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                  <button onClick={openReportModal} className="px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20 text-sm inline-flex items-center gap-2">
                    <Flag className="w-4 h-4" /> Report Issue
                  </button>
                </div>

                <div className="space-y-6 text-sm text-slate-300">
                  <div>
                    <h2 className="text-white font-semibold text-lg mb-2">About This Opportunity</h2>
                    <p className="leading-relaxed">{selectedOpp.description}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 border border-slate-800 rounded-2xl p-5">
                    <div><span className="text-slate-500 block text-xs">Application Deadline</span><strong className="text-white">{selectedOpp.deadline || 'Check official site'}</strong></div>
                    <div><span className="text-slate-500 block text-xs">Category</span><strong className="text-white">{selectedOpp.category || 'Hackathon'}</strong></div>
                    <div><span className="text-slate-500 block text-xs">Location / Mode</span><strong className="text-white">{selectedOpp.mode || 'Online'}</strong></div>
                    <div><span className="text-slate-500 block text-xs">Fee / Cost</span><strong className="text-white">{selectedOpp.fee || 'Free'}</strong></div>
                    <div><span className="text-slate-500 block text-xs">Education Level</span><strong className="text-white">{selectedOpp.education_level || 'Open to all students'}</strong></div>
                    <div><span className="text-slate-500 block text-xs">Last Verified</span><strong className="text-white">{selectedOpp.created_at ? new Date(selectedOpp.created_at).toLocaleDateString() : 'Verified'}</strong></div>
                  </div>
                  <div>
                    <h2 className="text-white font-semibold text-lg mb-2">Eligibility Criteria</h2>
                    <p className="mb-2">{selectedOpp.eligibility || selectedOpp.education_level || 'Open to all students. Check the official site for full rules.'}</p>
                    <p className="text-xs text-slate-500">Note: Final eligibility is always determined by the official organizer.</p>
                  </div>
                </div>
              </div>

              {showReportModal && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full">
                    <h3 className="text-white font-bold text-lg mb-2">Report Incorrect Information</h3>
                    <p className="text-slate-400 text-xs mb-4">Let our moderators know if a link, deadline, or eligibility detail is outdated.</p>
                    <textarea value={reportText} onChange={(e) => setReportText(e.target.value)} rows={4} placeholder="Describe what needs to be updated..." className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white mb-4 focus:outline-none focus:border-blue-500" />
                    <div className="flex justify-end gap-2">
                      <button onClick={closeReportModal} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm">Cancel</button>
                      <button onClick={() => {
                        if (!reportText.trim()) return;
                        setReports((prev) => [{ id: `rep-${Date.now()}`, oppTitle: selectedOpp.title, message: reportText, date: new Date().toISOString().split('T')[0] }, ...prev]);
                        setReportText('');
                        closeReportModal();
                        notify('Report submitted for review!');
                      }} className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium">Submit Report</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* --- STUDENT DASHBOARD --- */}
        {page === 'dashboard' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
            <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-500/20 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">
                  Welcome back, {user ? (profile.name || user.email.split('@')[0]) : 'Guest'}
                </h1>
                <p className="text-slate-300 text-sm mt-1">
                  {profile.education} • {profile.academicYear} • {profile.fieldOfStudy}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 self-start sm:self-center">
                <span className="text-xs px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700 text-slate-300">
                  {user ? user.email : 'Not Logged In'}
                </span>
                {user ? (
                  <button
                    onClick={() => supabase.auth.signOut()}
                    className="text-xs px-3 py-1.5 rounded-full font-medium bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition"
                  >
                    Log Out
                  </button>
                ) : (
                  <button
                    onClick={() => openAuthModal('Log in to access your profile and saved opportunities.')}
                    className="text-xs px-3 py-1.5 rounded-full font-medium bg-blue-600 hover:bg-blue-500 text-white transition"
                  >
                    Log In
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">Your Profile (Eligibility Matcher)</h2>
                <div className="space-y-3 text-sm">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Full Name</label>
                    <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Education Level</label>
                    <select value={profile.education} onChange={(e) => setProfile({ ...profile, education: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
                      <option value="School">School</option>
                      <option value="College">College</option>
                      <option value="Graduate">Graduate</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Academic Year</label>
                    <select value={profile.academicYear} onChange={(e) => setProfile({ ...profile, academicYear: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
                      <option value="First Year">First Year</option>
                      <option value="Second Year">Second Year</option>
                      <option value="Third Year">Third Year</option>
                      <option value="Final Year">Final Year</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Field of Study</label>
                    <input value={profile.fieldOfStudy} onChange={(e) => setProfile({ ...profile, fieldOfStudy: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white" />
                  </div>
                  <button
                    onClick={handleSaveProfile}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-xl transition"
                  >
                    Save Profile
                  </button>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Saved Opportunities ({savedIds.length})</h2>
                  {savedIds.length === 0 ? (
                    <p className="text-slate-400 text-sm">You haven't saved any opportunities yet. Click the bookmark icon on any card to save it here.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {opportunities.filter((o) => savedIds?.includes(o.id)).map((opp) => <OpportunityCard key={opp.id} opp={opp} />)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- SUGGEST AN OPPORTUNITY --- */}
        {page === 'suggest' && (
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Suggest an Opportunity</h1>
              <p className="text-slate-400 text-sm mb-6">All community submissions enter a pending-review queue and are published only after admin verification.</p>
              <form onSubmit={handleSubmission} className="space-y-4 text-sm">
                <div>
                  <label className="text-slate-300 block mb-1">Opportunity Title *</label>
                  <input required value={subForm.title} onChange={(e) => setSubForm({ ...subForm, title: e.target.value })} placeholder="e.g., AI Innovation Hackathon 2027" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-300 block mb-1">Organization *</label>
                    <input required value={subForm.organization} onChange={(e) => setSubForm({ ...subForm, organization: e.target.value })} placeholder="Organization name" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                  </div>
                  <div>
                    <label className="text-slate-300 block mb-1">Category</label>
                    <select value={subForm.category} onChange={(e) => setSubForm({ ...subForm, category: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white">
                      {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-300 block mb-1">Official Application URL *</label>
                    <input required type="url" value={subForm.officialUrl} onChange={(e) => setSubForm({ ...subForm, officialUrl: e.target.value })} placeholder="https://..." className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                  </div>
                  <div>
                    <label className="text-slate-300 block mb-1">Deadline</label>
                    <input type="date" value={subForm.deadline} onChange={(e) => setSubForm({ ...subForm, deadline: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                  </div>
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">Description</label>
                  <textarea rows={4} value={subForm.description} onChange={(e) => setSubForm({ ...subForm, description: e.target.value })} placeholder="Brief overview, eligibility, and prizes..." className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                </div>
                <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold transition">
                  Submit for Review
                </button>
              </form>
            </div>
          </div>
        )}

        {/* --- DEMO ADMIN PANEL --- */}
        {page === 'admin' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 text-amber-200 text-xs flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span><strong>Demo Admin Mode:</strong> In production, this panel must be gated behind Supabase Authentication and server-side Row Level Security (<code>admin_roles</code>). Currently changes persist locally in your browser.</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Pending Submissions ({submissions.length})</h2>
                {submissions.length === 0 ? <p className="text-slate-400 text-sm">No pending submissions.</p> : (
                  <div className="space-y-3">
                    {submissions.map((sub) => (
                      <div key={sub.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-3">
                        <div>
                          <div className="font-semibold text-white text-sm">{sub.title}</div>
                          <div className="text-xs text-slate-400">{sub.organization} • {sub.category}</div>
                        </div>
                        <button onClick={() => approveSubmission(sub)} className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Incorrect Info Reports ({reports.length})</h2>
                {reports.length === 0 ? <p className="text-slate-400 text-sm">No active reports.</p> : (
                  <div className="space-y-3">
                    {reports.map((rep) => (
                      <div key={rep.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                        <div className="font-semibold text-rose-300 text-sm">{rep.oppTitle}</div>
                        <div className="text-xs text-slate-300 mt-1">{rep.message}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
              <h2 className="text-lg font-bold text-white mb-4">Manage All Opportunities ({opportunities.length})</h2>
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="pb-3 pr-4">Title</th>
                    <th className="pb-3 pr-4">Category</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3 pr-4">Verification</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {opportunities.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 pr-4 font-medium text-white">{o.title}</td>
                      <td className="py-3 pr-4 text-slate-400">{o.category}</td>
                      <td className="py-3 pr-4 text-slate-300">{o.status}</td>
                      <td className="py-3 pr-4">
                        <button onClick={() => toggleVerified(o.id)} className={`text-xs px-2.5 py-1 rounded-full border ${o.verificationStatus === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                          {o.verificationStatus}
                        </button>
                      </td>
                      <td className="py-3 text-right">
                        <button onClick={() => deleteOpportunity(o.id)} className="text-rose-400 hover:text-rose-300 p-1"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#040812] py-10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-blue-400" />
            <span className="font-semibold text-slate-300">OPPORTUNITY HUB</span> — Discover. Participate. Learn. Grow.
          </div>
          <div className="text-slate-400">
            Designed &amp; Built by{' '}
            <a
              href="https://github.com/anurag75757"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 font-medium transition"
            >
              Anurag
            </a>
          </div>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => navigateTo('explore')} className="hover:text-slate-300">Explore</button>
            <button onClick={() => navigateTo('suggest')} className="hover:text-slate-300">Suggest an Opportunity</button>
            <button onClick={() => navigateTo('dashboard')} className="hover:text-slate-300">Dashboard</button>
          </div>
        </div>
      </footer>
      <Analytics />

      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-2xl">
            <button
              onClick={closeAuthModal}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Close login popup"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-1">
              {authMode === 'login' ? 'Welcome Back' : 'Create an Account'}
            </h2>
            <p className="text-sm text-slate-400 mb-5">
              {authMessage || 'Log in to bookmark opportunities and access them anytime.'}
            </p>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {authError && (
                <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 py-2.5 text-sm font-semibold text-white transition disabled:opacity-60"
              >
                {authLoading ? 'Please wait...' : authMode === 'login' ? 'Log In' : 'Sign Up'}
              </button>
            </form>
            {authMode === 'login' && (
              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs text-blue-400 hover:text-blue-300 transition"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <p className="mt-4 text-center text-xs text-slate-400">
              {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'signup' : 'login');
                  setAuthError('');
                }}
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                {authMode === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
        </div>
      )}

      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">Set New Password</h2>
            <p className="mt-1 text-sm text-slate-400">
              Enter a new password for your account.
            </p>
            <form onSubmit={handleUpdatePassword} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
              {resetError && (
                <p className="text-xs text-red-400">{resetError}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 py-2.5 text-sm font-semibold text-white transition"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}