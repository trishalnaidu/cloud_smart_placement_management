import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { getStudentProfile } from '../../services/studentStore';
import { FileText, Upload, Eye, Download, Trash2, CheckCircle2, AlertCircle, FileCheck } from 'lucide-react';

const ResumePage: React.FC = () => {
  const student = getStudentProfile();
  const [hasResume, setHasResume] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setHasResume(true);
      setStatusMessage('Resume uploaded and parsed successfully!');
      setTimeout(() => setStatusMessage(''), 3500);
    }, 1200);
  };

  const handleDownload = () => {
    // Generate text blob for mock resume download
    const content = `CLOUD SMART PLACEMENT RESUME\n\nName: ${student.name}\nEmail: ${student.email}\nPhone: ${student.phone}\nInstitution: ${student.institution}\nBranch: ${student.branch}\nCGPA: ${student.cgpa}\nSkills: ${student.skills.join(', ')}\nLinkedIn: ${student.linkedin}\nGitHub: ${student.github}\n`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${student.name.replace(/\s+/g, '_')}_Resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">Resume Management</h1>
          <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Upload, preview, and configure your placement curriculum vitae.</p>
        </div>

        {statusMessage && (
          <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 flex items-center gap-2 text-emerald-700 dark:text-emerald-300 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">{statusMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-base mb-4 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Primary Document
            </h3>

            {hasResume ? (
              <div>
                <div className="border-2 border-dashed border-emerald-300 dark:border-emerald-800 rounded-xl p-6 bg-emerald-50/50 dark:bg-emerald-950/30 text-center mb-5">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 dark:text-emerald-400 mx-auto mb-3" />
                  <p className="font-semibold text-emerald-800 dark:text-emerald-300">Resume Active & ATS-Verified</p>
                  <p className="text-sm text-emerald-700 dark:text-emerald-400 mt-1 font-mono">{student.name.replace(/\s+/g, '_')}_Resume.pdf • 245 KB</p>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-1.5">Last synced: Today, 10:45 AM</p>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    icon={<Eye className="w-4 h-4" />}
                    className="flex-1 justify-center"
                    onClick={() => setPreviewOpen(true)}
                  >
                    Preview
                  </Button>
                  <Button
                    variant="secondary"
                    icon={<Download className="w-4 h-4" />}
                    className="flex-1 justify-center"
                    onClick={handleDownload}
                  >
                    Download
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    icon={<Trash2 className="w-4 h-4" />}
                    onClick={() => {
                      setHasResume(false);
                      setStatusMessage('Resume removed. Please upload an updated PDF.');
                      setTimeout(() => setStatusMessage(''), 3000);
                    }}
                    title="Delete resume"
                  />
                </div>
              </div>
            ) : (
              <div>
                <div
                  className="border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-xl p-8 text-center hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50/30 dark:hover:bg-slate-800/40 transition-all cursor-pointer"
                  onClick={handleUpload}
                >
                  <Upload className="w-12 h-12 text-gray-400 dark:text-slate-500 mx-auto mb-3" />
                  <p className="font-semibold text-gray-800 dark:text-slate-200">Click to upload or drag & drop</p>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">PDF, DOC, DOCX up to 10MB</p>
                </div>
                <Button
                  className="w-full mt-4 justify-center"
                  isLoading={uploading}
                  icon={<Upload className="w-4 h-4" />}
                  onClick={handleUpload}
                >
                  {uploading ? 'Processing Resume...' : 'Upload New Resume'}
                </Button>
              </div>
            )}
          </div>

          {/* Resume Guidelines */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-base mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Recruiter ATS Compliance Tips
            </h3>
            <div className="space-y-3">
              {[
                { text: 'Keep your resume concise (1 page for undergrads, max 2)', ok: true },
                { text: 'Highlight technical competencies matched to job requirements', ok: true },
                { text: 'Quantify impact (e.g. "improved latency by 25%")', ok: true },
                { text: 'Ensure valid contact phone number & institution email', ok: true },
                { text: 'Include LinkedIn & GitHub links in header', ok: true },
              ].map((tip, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                  <span className="text-xs text-gray-700 dark:text-slate-300 leading-relaxed">{tip.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 rounded-xl">
              <h4 className="text-xs font-semibold text-blue-900 dark:text-blue-300 mb-2">Parsed Skills Detected on Profile</h4>
              <div className="flex flex-wrap gap-1.5">
                {student.skills.map(s => (
                  <span key={s} className="text-xs bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-md font-medium">
                    {s}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-2">These tags are matched automatically against recruiter position requirements.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <Modal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Resume Document Preview"
        size="lg"
        footer={<Button onClick={() => setPreviewOpen(false)}>Close Preview</Button>}
      >
        <div className="p-6 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-200 dark:border-slate-800 font-sans space-y-4 text-gray-800 dark:text-slate-200">
          <div className="border-b border-gray-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{student.name}</h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">{student.email} • {student.phone} • {student.institution}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">Education</h3>
            <p className="text-sm font-semibold">{student.institution}</p>
            <p className="text-xs text-gray-500 dark:text-slate-400">{student.branch} • CGPA: {student.cgpa} / 10.0 • Batch of {student.graduationYear}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">Technical Skills</h3>
            <p className="text-xs text-gray-700 dark:text-slate-300">{student.skills.join(', ')}</p>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default ResumePage;
