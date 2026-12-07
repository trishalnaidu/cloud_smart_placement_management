import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Cloud, Menu, X, ChevronRight, ArrowRight, Users, Building2, Briefcase,
  ShieldCheck, Bell, BarChart3, GraduationCap, Star, CheckCircle2,
  Zap, Globe, Award, FileText, Search, Settings
} from 'lucide-react';
import { ThemeToggle } from '../components/ui/ThemeToggle';

const features = [
  { icon: <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />, title: 'Smart Job Matching', desc: 'AI-powered eligibility matching based on branch, CGPA, backlogs, and skills.' },
  { icon: <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />, title: 'Academic Verification', desc: 'Institutions verify student credentials ensuring authentic placements.' },
  { icon: <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />, title: 'Real-time Analytics', desc: 'Live dashboards with placement trends, company-wise hires, and package analysis.' },
  { icon: <Bell className="w-6 h-6 text-blue-600 dark:text-blue-400" />, title: 'Instant Notifications', desc: 'Role-based alerts for shortlists, interviews, drives, and deadlines.' },
  { icon: <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />, title: 'Multi-Portal Access', desc: 'Dedicated portals for students, institutions, companies, and admins.' },
  { icon: <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />, title: 'Resume Management', desc: 'Upload, preview and share your resume directly within the platform.' },
  { icon: <Search className="w-6 h-6 text-blue-600 dark:text-blue-400" />, title: 'Advanced Filtering', desc: 'Filter candidates and jobs by branch, CGPA, location, package and skills.' },
  { icon: <Settings className="w-6 h-6 text-blue-600 dark:text-blue-400" />, title: 'Consent Management', desc: 'Students control their data sharing with privacy-first consent mechanisms.' },
];

const stats = [
  { label: 'Students Placed', value: '50,000+' },
  { label: 'Partner Companies', value: '1,200+' },
  { label: 'Institutions', value: '180+' },
  { label: 'Avg Package', value: '₹12 LPA' },
];

const testimonials = [
  { name: 'Arjun Sharma', role: 'SDE at Google', college: 'IIT Delhi', text: 'CloudSmart matched me with Google in just 2 days. The eligibility filter saved hours of manual searching.' },
  { name: 'Dr. P. Krishnan', role: 'TPO, NIT Trichy', college: 'NIT Trichy', text: 'Managing 6000+ students for placements is now seamless. The verification system is a game-changer.' },
  { name: 'Meera Singh', role: 'Talent Acquisition, Amazon', college: 'Amazon India', text: 'We reduced campus hiring time by 60%. The candidate matching and analytics are incredibly powerful.' },
];

const NavBar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="bg-blue-600 p-2 rounded-xl">
              <Cloud className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-gray-900 dark:text-slate-100">CloudSmart</span>
              <p className="text-xs text-gray-500 dark:text-slate-400 leading-none">Placement Management</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Features</a>
            <a href="#about" className="text-sm text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">About</a>
            <a href="#testimonials" className="text-sm text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Testimonials</a>
            <Link to="/login" className="text-sm text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Login</Link>
            <ThemeToggle />
            <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors shadow-sm">
              Get Started
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button className="p-2 text-gray-700 dark:text-slate-300" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden py-3 border-t border-gray-100 dark:border-slate-800 space-y-1">
            <a href="#features" className="block px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#about" className="block px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#testimonials" className="block px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg" onClick={() => setMenuOpen(false)}>Testimonials</a>
            <Link to="/login" className="block px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/register" className="block px-3 py-2 text-sm bg-blue-600 text-white rounded-lg text-center" onClick={() => setMenuOpen(false)}>Get Started</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-gray-900 dark:text-slate-100 transition-colors">
      <NavBar />

      {/* Hero Section */}
      <section className="pt-16 pb-20 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-500/30">
              <Zap className="w-4 h-4" />
              AI-Powered Campus Placement Platform
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
              Smart Placement<br />
              <span className="text-blue-400">Management System</span>
            </h1>
            <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              A unified platform connecting students, institutions, and companies for seamless,
              transparent, and intelligent campus placements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/register')}
                className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 border border-white/20 backdrop-blur-sm"
              >
                Sign In to Portal
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-5 text-center border border-white/20">
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portal Cards */}
      <section className="py-16 bg-gray-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-3">One Platform, Four Portals</h2>
            <p className="text-gray-500 dark:text-slate-400 max-w-xl mx-auto">Dedicated dashboards tailored for each role in the placement ecosystem.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <GraduationCap className="w-8 h-8" />, title: 'Student Portal', desc: 'Browse jobs, track applications, manage profile and resume.', color: 'from-blue-500 to-blue-600', route: '/login?role=student' },
              { icon: <Building2 className="w-8 h-8" />, title: 'Institution Portal', desc: 'Manage students, verify credentials, coordinate drives.', color: 'from-indigo-500 to-indigo-600', route: '/login?role=institution' },
              { icon: <Briefcase className="w-8 h-8" />, title: 'Company Portal', desc: 'Post jobs, match candidates, track recruitment analytics.', color: 'from-violet-500 to-violet-600', route: '/login?role=company' },
              { icon: <ShieldCheck className="w-8 h-8" />, title: 'Admin Portal', desc: 'Oversee the platform, users, audit logs, and analytics.', color: 'from-slate-600 to-slate-700', route: '/login?role=admin' },
            ].map((portal) => (
              <div
                key={portal.title}
                onClick={() => navigate(portal.route)}
                className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 p-6 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${portal.color} flex items-center justify-center text-white mb-4 shadow-sm`}>
                  {portal.icon}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-2">{portal.title}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed">{portal.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:gap-2 transition-all">
                  Access Portal <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-3">Everything You Need</h2>
            <p className="text-gray-500 dark:text-slate-400 max-w-xl mx-auto">Powerful features built for modern campus placements.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="p-6 rounded-xl border border-gray-100 dark:border-slate-800 hover:border-blue-100 dark:hover:border-blue-900 hover:bg-blue-50/30 dark:hover:bg-slate-900/60 transition-all duration-200">
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-1.5">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm">About CloudSmart</span>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mt-2 mb-6">
                Transforming Campus Placements for India
              </h2>
              <p className="text-gray-600 dark:text-slate-300 leading-relaxed mb-6">
                CloudSmart Placement Management System is a next-generation enterprise platform built to digitize and
                streamline the entire campus recruitment cycle — from student registration to final placement confirmation.
              </p>
              <p className="text-gray-600 dark:text-slate-300 leading-relaxed mb-8">
                Built with Java Spring Boot backend and React frontend, it integrates AI-based job matching, real-time
                analytics, academic verification, and consent management in one unified platform.
              </p>
              <div className="space-y-3">
                {['GDPR-compliant consent management', 'REST API ready for Spring Boot integration', 'Scalable to 100,000+ students', 'Role-based access control (RBAC)', 'Real-time notifications and alerts'].map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-green-500 dark:text-emerald-400 flex-shrink-0" />
                    <span className="text-sm text-gray-700 dark:text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Students Registered', value: '50K+', icon: <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" /> },
                { label: 'Companies Onboarded', value: '1,200+', icon: <Building2 className="w-5 h-5 text-violet-600 dark:text-violet-400" /> },
                { label: 'Institutions', value: '180+', icon: <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> },
                { label: 'Placements Done', value: '95%', icon: <Award className="w-5 h-5 text-green-600 dark:text-emerald-400" /> },
              ].map(stat => (
                <div key={stat.label} className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-slate-800">
                  <div className="mb-2">{stat.icon}</div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">{stat.value}</p>
                  <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-3">Trusted by Thousands</h2>
            <p className="text-gray-500 dark:text-slate-400">What our users say about CloudSmart.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-50 dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-slate-800">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{t.name}</p>
                    <p className="text-xs text-gray-500 dark:text-slate-400">{t.role} · {t.college}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Placement Process?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">Join 180+ institutions and 1,200+ companies already using CloudSmart.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="bg-white text-blue-600 font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
            >
              Get Started Free
            </button>
            <button
              onClick={() => navigate('/login')}
              className="bg-blue-500/30 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-500/50 transition-colors border border-white/30"
            >
              Sign In to Portal
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 py-10 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Cloud className="w-5 h-5 text-blue-500" />
              <span className="font-semibold text-white">CloudSmart</span>
              <span className="text-gray-500">· Placement Management System</span>
            </div>
            <p className="text-sm text-gray-500">© 2024-2025 CloudSmart. Built with React, TypeScript & Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;