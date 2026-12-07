import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { getStudentProfile, saveStudentProfile } from '../../services/studentStore';
import { Button } from '../../components/ui/Button';
import { Student } from '../../types';
import { Edit3, Save, X, BookOpen, Award, AlertCircle, CheckCircle2 } from 'lucide-react';

const AcademicPage: React.FC = () => {
  const [student, setStudent] = useState<Student>(getStudentProfile);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    rollNumber: student.rollNumber,
    branch: student.branch,
    cgpa: String(student.cgpa),
    graduationYear: String(student.graduationYear),
    backlogs: String(student.backlogs),
    tenthPercent: '89.4',
    twelfthPercent: '91.2',
  });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const custom = e as CustomEvent<Student>;
      if (custom.detail) {
        setStudent(custom.detail);
      }
    };
    window.addEventListener('cspm_student_updated', handleUpdate);
    return () => window.removeEventListener('cspm_student_updated', handleUpdate);
  }, []);

  const handleSave = () => {
    const cgpaVal = parseFloat(form.cgpa);
    if (isNaN(cgpaVal) || cgpaVal < 0 || cgpaVal > 10) {
      setError('CGPA must be between 0.0 and 10.0');
      return;
    }

    const updated = saveStudentProfile({
      ...student,
      rollNumber: form.rollNumber.trim(),
      branch: form.branch.trim(),
      cgpa: cgpaVal,
      graduationYear: parseInt(form.graduationYear) || student.graduationYear,
      backlogs: parseInt(form.backlogs) || 0,
    });

    setStudent(updated);
    setError('');
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCancel = () => {
    setError('');
    setEditing(false);
    setForm({
      rollNumber: student.rollNumber,
      branch: student.branch,
      cgpa: String(student.cgpa),
      graduationYear: String(student.graduationYear),
      backlogs: String(student.backlogs),
      tenthPercent: '89.4',
      twelfthPercent: '91.2',
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">Academic Details</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Your official academic record used for automated eligibility checks.</p>
          </div>
          {!editing ? (
            <Button icon={<Edit3 className="w-4 h-4" />} onClick={() => setEditing(true)}>Edit Details</Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="secondary" icon={<X className="w-4 h-4" />} onClick={handleCancel}>Cancel</Button>
              <Button icon={<Save className="w-4 h-4" />} onClick={handleSave}>Save</Button>
            </div>
          )}
        </div>

        {saved && (
          <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 flex items-center gap-2 text-emerald-700 dark:text-emerald-300 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">Academic records successfully updated and persisted!</span>
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-center gap-2 text-red-700 dark:text-red-300 animate-fade-in">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        {!student.verified ? (
          <div className="bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 rounded-xl p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Academic Verification Pending</p>
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">Your college TPO has not verified your submitted marks. Some recruiter filters require verified credentials.</p>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Credentials Verified</p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">Your academic scores have been audited and verified by {student.institution}.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Current Academic */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-5 flex items-center gap-2 text-base pb-3 border-b border-gray-100 dark:border-slate-800">
              <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Current Academic Record
            </h3>
            <div className="space-y-4">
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
                  <div className="px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-sm text-gray-900 dark:text-slate-100 font-medium">
                    {student.rollNumber}
                  </div>
                )}
              </div>

              <div>
                <label className="form-label">Department / Branch</label>
                {editing ? (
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
                ) : (
                  <div className="px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-sm text-gray-900 dark:text-slate-100 font-medium">
                    {student.branch}
                  </div>
                )}
              </div>

              <div>
                <label className="form-label">CGPA (out of 10.0)</label>
                {editing ? (
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={form.cgpa}
                    onChange={e => setForm({ ...form, cgpa: e.target.value })}
                    className="form-input"
                  />
                ) : (
                  <div className="px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-sm text-blue-600 dark:text-blue-400 font-bold">
                    {student.cgpa}
                  </div>
                )}
              </div>

              <div>
                <label className="form-label">Expected Graduation Year</label>
                {editing ? (
                  <input
                    type="number"
                    value={form.graduationYear}
                    onChange={e => setForm({ ...form, graduationYear: e.target.value })}
                    className="form-input"
                  />
                ) : (
                  <div className="px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-sm text-gray-900 dark:text-slate-100 font-medium">
                    {student.graduationYear}
                  </div>
                )}
              </div>

              <div>
                <label className="form-label">Active Backlogs</label>
                {editing ? (
                  <input
                    type="number"
                    min="0"
                    value={form.backlogs}
                    onChange={e => setForm({ ...form, backlogs: e.target.value })}
                    className="form-input"
                  />
                ) : (
                  <div className={`px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-sm font-semibold ${student.backlogs === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {student.backlogs}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Previous Qualifications */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-5 flex items-center gap-2 text-base pb-3 border-b border-gray-100 dark:border-slate-800">
              <Award className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Secondary School Credentials
            </h3>
            <div className="space-y-4">
              <div>
                <label className="form-label">10th Grade (SSLC/Matriculation %)</label>
                {editing ? (
                  <input
                    type="number"
                    value={form.tenthPercent}
                    onChange={e => setForm({ ...form, tenthPercent: e.target.value })}
                    className="form-input"
                  />
                ) : (
                  <div className="px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-sm text-gray-900 dark:text-slate-100 font-medium">
                    {form.tenthPercent}%
                  </div>
                )}
              </div>

              <div>
                <label className="form-label">12th Grade (HSC/Intermediate %)</label>
                {editing ? (
                  <input
                    type="number"
                    value={form.twelfthPercent}
                    onChange={e => setForm({ ...form, twelfthPercent: e.target.value })}
                    className="form-input"
                  />
                ) : (
                  <div className="px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-sm text-gray-900 dark:text-slate-100 font-medium">
                    {form.twelfthPercent}%
                  </div>
                )}
              </div>
            </div>

            {/* Live Cutoff Eligibility Preview */}
            <div className="mt-8 p-4 bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 rounded-xl">
              <h4 className="text-xs font-bold text-blue-900 dark:text-blue-300 uppercase tracking-wider mb-2">
                Live Criteria Eligibility Preview
              </h4>
              <p className="text-xs text-blue-700 dark:text-blue-400 mb-3">
                Calculated dynamically based on your current CGPA of <span className="font-bold">{student.cgpa}</span> and <span className="font-bold">{student.backlogs}</span> backlogs:
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-slate-300">Tier 1 Product Companies (Min CGPA 8.0, 0 Backlogs)</span>
                  <span className={`font-semibold flex items-center gap-1 ${student.cgpa >= 8.0 && student.backlogs === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {student.cgpa >= 8.0 && student.backlogs === 0 ? <><CheckCircle2 className="w-3.5 h-3.5" /> Eligible</> : 'Not Eligible'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-slate-300">Tier 2 Enterprise Tech (Min CGPA 7.0, &le; 1 Backlogs)</span>
                  <span className={`font-semibold flex items-center gap-1 ${student.cgpa >= 7.0 && student.backlogs <= 1 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {student.cgpa >= 7.0 && student.backlogs <= 1 ? <><CheckCircle2 className="w-3.5 h-3.5" /> Eligible</> : 'Not Eligible'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AcademicPage;
