import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { getStudentProfile, saveStudentProfile } from '../../services/studentStore';
import { studentService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Student } from '../../types';
import {
  User, Mail, Phone, Globe, Code, GraduationCap, MapPin, Edit3, Save, X,
  CheckCircle2, AlertCircle, Plus, ShieldCheck, Sparkles, BookOpen
} from 'lucide-react';

const StudentProfile: React.FC = () => {
  const { updateUser } = useAuth();
  const [student, setStudent] = useState<Student>(getStudentProfile);
  const [editing, setEditing] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newSkillInput, setNewSkillInput] = useState('');

  // Form state
  const [form, setForm] = useState({
    name: student.name,
    email: student.email,
    phone: student.phone,
    rollNumber: student.rollNumber,
    branch: student.branch,
    cgpa: String(student.cgpa),
    graduationYear: String(student.graduationYear),
    backlogs: String(student.backlogs),
    institution: student.institution,
    skills: [...student.skills],
    linkedin: student.linkedin || '',
    github: student.github || '',
    bio: 'Passionate software developer with expertise in full-stack web development. Looking for opportunities to build impactful products.',
    shareWithRecruiters: true,
    shareResumeAuto: true,
    emailAlerts: true,
    allowVerification: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const handleStudentUpdated = (e: Event) => {
      const custom = e as CustomEvent<Student>;
      if (custom.detail) {
        setStudent(custom.detail);
      }
    };
    window.addEventListener('cspm_student_updated', handleStudentUpdated);
    return () => window.removeEventListener('cspm_student_updated', handleStudentUpdated);
  }, []);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      errs.name = 'Full name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }

    const cleanedPhone = form.phone.replace(/[^0-9]/g, '');
    if (!form.phone.trim() || cleanedPhone.length < 10) {
      errs.phone = 'Please provide a valid phone number (at least 10 digits).';
    }

    const cgpaNum = parseFloat(form.cgpa);
    if (isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
      errs.cgpa = 'CGPA must be a valid number between 0.0 and 10.0.';
    }

    const gradYearNum = parseInt(form.graduationYear);
    if (isNaN(gradYearNum) || gradYearNum < 2020 || gradYearNum > 2035) {
      errs.graduationYear = 'Graduation year must be between 2020 and 2035.';
    }

    const backlogsNum = parseInt(form.backlogs);
    if (isNaN(backlogsNum) || backlogsNum < 0) {
      errs.backlogs = 'Backlogs cannot be negative.';
    }

    if (!form.branch.trim()) {
      errs.branch = 'Branch is required.';
    }

    if (form.skills.length === 0) {
      errs.skills = 'Please add at least one technical skill.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleStartEditing = () => {
    setErrors({});
    setSavedMessage('');
    setErrorMessage('');
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      rollNumber: student.rollNumber,
      branch: student.branch,
      cgpa: String(student.cgpa),
      graduationYear: String(student.graduationYear),
      backlogs: String(student.backlogs),
      institution: student.institution,
      skills: [...student.skills],
      linkedin: student.linkedin || '',
      github: student.github || '',
      bio: form.bio,
      shareWithRecruiters: form.shareWithRecruiters,
      shareResumeAuto: form.shareResumeAuto,
      emailAlerts: form.emailAlerts,
      allowVerification: form.allowVerification,
    });
    setEditing(true);
  };

  const handleCancel = () => {
    setErrors({});
    setErrorMessage('');
    setEditing(false);
    // Restore form to current stored student
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      rollNumber: student.rollNumber,
      branch: student.branch,
      cgpa: String(student.cgpa),
      graduationYear: String(student.graduationYear),
      backlogs: String(student.backlogs),
      institution: student.institution,
      skills: [...student.skills],
      linkedin: student.linkedin || '',
      github: student.github || '',
      bio: form.bio,
      shareWithRecruiters: form.shareWithRecruiters,
      shareResumeAuto: form.shareResumeAuto,
      emailAlerts: form.emailAlerts,
      allowVerification: form.allowVerification,
    });
  };

  const handleAddSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newSkillInput.trim();
    if (trimmed && !form.skills.includes(trimmed)) {
      setForm(prev => ({
        ...prev,
        skills: [...prev.skills, trimmed],
      }));
      setNewSkillInput('');
      if (errors.skills) {
        setErrors(prev => {
          const next = { ...prev };
          delete next.skills;
          return next;
        });
      }
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    if (!editing) return;
    setForm(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMessage('');
    setErrorMessage('');

    if (!validate()) {
      setErrorMessage('Please fix the validation errors before saving.');
      return;
    }

    setIsSubmitting(true);

    try {
      const updatedStudent: Student = {
        ...student,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        rollNumber: form.rollNumber.trim(),
        branch: form.branch.trim(),
        cgpa: parseFloat(form.cgpa),
        graduationYear: parseInt(form.graduationYear),
        backlogs: parseInt(form.backlogs),
        institution: form.institution.trim(),
        skills: form.skills,
        linkedin: form.linkedin.trim(),
        github: form.github.trim(),
      };

      // 1. Save to persistent store
      const savedResult = saveStudentProfile(updatedStudent);
      setStudent(savedResult);

      // 2. Update AuthContext user session so header reflects instantly
      updateUser({
        name: savedResult.name,
        email: savedResult.email,
      });

      // 3. Simulated API service call for future Spring Boot backend
      try {
        await studentService.updateProfile(updatedStudent as any);
      } catch {
        // Fallback gracefully in demo mock mode
      }

      setEditing(false);
      setSavedMessage('Profile changes saved successfully! Data is persisted locally.');
      setTimeout(() => setSavedMessage(''), 4500);
    } catch (err) {
      console.error('Failed to update student profile', err);
      setErrorMessage('An unexpected error occurred while saving. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">My Profile</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">
              Manage your personal information, credentials, and recruitment visibility.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!editing ? (
              <Button
                icon={<Edit3 className="w-4 h-4" />}
                onClick={handleStartEditing}
              >
                Edit Profile
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  icon={<X className="w-4 h-4" />}
                  onClick={handleCancel}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  icon={<Save className="w-4 h-4" />}
                  onClick={handleSave}
                  isLoading={isSubmitting}
                >
                  Save Changes
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Success Alert */}
        {savedMessage && (
          <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 p-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <span className="text-sm font-medium">{savedMessage}</span>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-300 p-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-xs">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            <span className="text-sm font-medium">{errorMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Summary Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 text-center transition-colors">
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold mx-auto shadow-md">
                  {student.name.charAt(0) || 'S'}
                </div>
                {student.verified && (
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-1.5 shadow-sm border-2 border-white dark:border-slate-900" title="Verified by College TPO">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">{student.name}</h2>
              <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">{student.branch} • Batch of {student.graduationYear}</p>
              <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{student.institution}</p>

              <div className="mt-3">
                {student.verified ? (
                  <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3 py-1 rounded-full font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Candidate
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 px-3 py-1 rounded-full font-medium">
                    <AlertCircle className="w-3.5 h-3.5" /> Verification Pending
                  </span>
                )}
              </div>

              {/* Profile Completion Gauge */}
              <div className="mt-6 p-4 bg-gray-50 dark:bg-slate-800/60 rounded-xl text-left border border-gray-100 dark:border-slate-800/80">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-600 dark:text-slate-300 font-medium">Profile Completion</span>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{student.profileCompletion}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${student.profileCompletion}%` }}
                  />
                </div>
                <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-2">
                  Complete your skills, contact, and academic records to maximize job eligibility.
                </p>
              </div>

              {/* Quick Academic Indicators */}
              <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                <div className="bg-blue-50/70 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/40 rounded-xl p-3">
                  <p className="text-xl font-bold text-blue-700 dark:text-blue-400">{student.cgpa}</p>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">Cumulative CGPA</p>
                </div>
                <div className="bg-emerald-50/70 dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-900/40 rounded-xl p-3">
                  <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400">{student.backlogs}</p>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">Active Backlogs</p>
                </div>
              </div>
            </div>

            {/* Skills Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Technical Skills
                </h3>
                <span className="text-xs text-gray-400 dark:text-slate-500 font-medium">
                  {form.skills.length} skills
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {form.skills.map(skill => (
                  <span
                    key={skill}
                    className="text-xs bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/50 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-lg font-medium inline-flex items-center gap-1.5"
                  >
                    <span>{skill}</span>
                    {editing && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="hover:text-red-500 cursor-pointer p-0.5"
                        title="Remove skill"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {errors.skills && (
                <p className="text-xs text-red-500 mt-2">{errors.skills}</p>
              )}

              {editing && (
                <div className="mt-3.5 pt-3 border-t border-gray-100 dark:border-slate-800">
                  <label className="text-xs text-gray-500 dark:text-slate-400 font-medium block mb-1.5">Add Skill</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="form-input text-xs py-1.5"
                      placeholder="e.g. Docker, TypeScript"
                      value={newSkillInput}
                      onChange={e => setNewSkillInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSkill();
                        }
                      }}
                    />
                    <Button size="sm" type="button" onClick={() => handleAddSkill()} icon={<Plus className="w-3.5 h-3.5" />}>
                      Add
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Detailed Form Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
              <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 mb-5 pb-3 border-b border-gray-100 dark:border-slate-800 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Personal Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Full Name *</label>
                  {editing ? (
                    <div>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        className={`form-input ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm text-gray-800 dark:text-slate-200">
                      <User className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                      <span>{student.name}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Email Address *</label>
                  {editing ? (
                    <div>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        className={`form-input ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm text-gray-800 dark:text-slate-200">
                      <Mail className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                      <span>{student.email}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Phone Number *</label>
                  {editing ? (
                    <div>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        className={`form-input ${errors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm text-gray-800 dark:text-slate-200">
                      <Phone className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                      <span>{student.phone}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Institution / College</label>
                  {editing ? (
                    <input
                      type="text"
                      value={form.institution}
                      onChange={e => setForm({ ...form, institution: e.target.value })}
                      className="form-input"
                    />
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm text-gray-800 dark:text-slate-200">
                      <GraduationCap className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                      <span>{student.institution}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">LinkedIn URL</label>
                  {editing ? (
                    <input
                      type="text"
                      placeholder="linkedin.com/in/username"
                      value={form.linkedin}
                      onChange={e => setForm({ ...form, linkedin: e.target.value })}
                      className="form-input"
                    />
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm text-blue-600 dark:text-blue-400 truncate">
                      <Globe className="w-4 h-4 text-gray-400 dark:text-slate-500 flex-shrink-0" />
                      <span className="truncate">{student.linkedin || 'Not provided'}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">GitHub URL</label>
                  {editing ? (
                    <input
                      type="text"
                      placeholder="github.com/username"
                      value={form.github}
                      onChange={e => setForm({ ...form, github: e.target.value })}
                      className="form-input"
                    />
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm text-blue-600 dark:text-blue-400 truncate">
                      <Code className="w-4 h-4 text-gray-400 dark:text-slate-500 flex-shrink-0" />
                      <span className="truncate">{student.github || 'Not provided'}</span>
                    </div>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="form-label">Professional Summary & Bio</label>
                  {editing ? (
                    <textarea
                      rows={3}
                      value={form.bio}
                      onChange={e => setForm({ ...form, bio: e.target.value })}
                      className="form-input resize-none"
                    />
                  ) : (
                    <p className="px-3 py-2.5 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
                      {form.bio}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Academic Record */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
              <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 mb-5 pb-3 border-b border-gray-100 dark:border-slate-800 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Academic Information (Automated Matching Inputs)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="form-label">Roll Number</label>
                  {editing ? (
                    <input
                      type="text"
                      value={form.rollNumber}
                      onChange={e => setForm({ ...form, rollNumber: e.target.value })}
                      className="form-input"
                    />
                  ) : (
                    <div className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm font-semibold text-gray-900 dark:text-slate-200">
                      {student.rollNumber}
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Branch / Department *</label>
                  {editing ? (
                    <div>
                      <select
                        value={form.branch}
                        onChange={e => setForm({ ...form, branch: e.target.value })}
                        className="form-select"
                      >
                        <option value="Computer Science">Computer Science</option>
                        <option value="Information Technology">Information Technology</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Civil">Civil</option>
                        <option value="Electrical">Electrical</option>
                      </select>
                      {errors.branch && <p className="text-xs text-red-500 mt-1">{errors.branch}</p>}
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm font-semibold text-gray-900 dark:text-slate-200">
                      {student.branch}
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Cumulative CGPA (0-10) *</label>
                  {editing ? (
                    <div>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="10"
                        value={form.cgpa}
                        onChange={e => setForm({ ...form, cgpa: e.target.value })}
                        className={`form-input ${errors.cgpa ? 'border-red-500 focus:ring-red-500' : ''}`}
                      />
                      {errors.cgpa && <p className="text-xs text-red-500 mt-1">{errors.cgpa}</p>}
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {student.cgpa} / 10.0
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Graduation Year *</label>
                  {editing ? (
                    <div>
                      <input
                        type="number"
                        min="2020"
                        max="2035"
                        value={form.graduationYear}
                        onChange={e => setForm({ ...form, graduationYear: e.target.value })}
                        className={`form-input ${errors.graduationYear ? 'border-red-500 focus:ring-red-500' : ''}`}
                      />
                      {errors.graduationYear && <p className="text-xs text-red-500 mt-1">{errors.graduationYear}</p>}
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm font-semibold text-gray-900 dark:text-slate-200">
                      {student.graduationYear}
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Active Backlogs *</label>
                  {editing ? (
                    <div>
                      <input
                        type="number"
                        min="0"
                        value={form.backlogs}
                        onChange={e => setForm({ ...form, backlogs: e.target.value })}
                        className={`form-input ${errors.backlogs ? 'border-red-500 focus:ring-red-500' : ''}`}
                      />
                      {errors.backlogs && <p className="text-xs text-red-500 mt-1">{errors.backlogs}</p>}
                    </div>
                  ) : (
                    <div className={`p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm font-semibold ${student.backlogs === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                      {student.backlogs} Backlogs
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Placement Status</label>
                  <div className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg text-sm font-semibold text-gray-800 dark:text-slate-200 capitalize">
                    {student.status}
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy & Consent Controls */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
              <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 mb-4 pb-3 border-b border-gray-100 dark:border-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Consent & Privacy Guard
              </h3>

              <div className="space-y-3.5">
                {[
                  {
                    key: 'shareWithRecruiters' as const,
                    title: 'Share Candidate Profile with Verified Recruiters',
                    desc: 'Allow partnered corporate hiring teams to view your academic summary and contact details.',
                  },
                  {
                    key: 'shareResumeAuto' as const,
                    title: 'Auto-Forward Verified Resume upon Job Application',
                    desc: 'Attach the latest uploaded PDF resume automatically when submitting to eligible job drives.',
                  },
                  {
                    key: 'emailAlerts' as const,
                    title: 'Instant Job Match & Shortlist Notifications',
                    desc: 'Receive alerts when a newly posted drive satisfies your Branch and CGPA criteria.',
                  },
                  {
                    key: 'allowVerification' as const,
                    title: 'Allow College TPO Academic Record Audits',
                    desc: 'Authorize institution placement coordinators to inspect transcript accuracy.',
                  },
                ].map(item => (
                  <div key={item.key} className="flex items-start justify-between p-3.5 bg-gray-50 dark:bg-slate-800/50 rounded-xl gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{item.title}</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-0.5">
                      <input
                        type="checkbox"
                        checked={form[item.key]}
                        disabled={!editing}
                        onChange={e => setForm({ ...form, [item.key]: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentProfile;
