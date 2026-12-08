import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  ABOUT_PARAGRAPHS,
  CERTIFICATIONS,
  EDUCATION_LIST,
  INTERNSHIP,
  LANGUAGES,
  PERSONAL_INTERESTS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  SOFT_SKILLS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-md">
          <div>
            <h2 id="resume-modal-title" className="font-display text-lg font-bold text-slate-950">
              Resume Preview — {PROFILE.name}
            </h2>
            <p className="text-xs text-slate-500">
              {PROFILE.careerGoal} · {PROFILE.college}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="D_Sanjay_Resume.docx"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download .docx</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-950"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean Document Body */}
        <div className="space-y-6 p-6 sm:p-8 text-sm text-slate-700">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="font-display text-2xl font-bold text-slate-950">{PROFILE.name}</h3>
            <p className="mt-1 font-medium text-blue-600">
              Aspiring {PROFILE.careerGoal} · {PROFILE.year} B.E. {PROFILE.department}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {PROFILE.location} · {PROFILE.email} · github.com/sanjay19122007 · linkedin.com/in/sanjay-91ab8636b
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Profile Summary
            </h4>
            <p className="mt-2 leading-relaxed">{ABOUT_PARAGRAPHS.join(' ')}</p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Education
            </h4>
            <div className="mt-2 space-y-2.5">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-semibold text-slate-900">{edu.institution}</span>
                    <span className="text-slate-600"> — {edu.program}</span>
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-slate-700">
                    {edu.period} · {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Technical Skills
            </h4>
            <div className="mt-2 space-y-1.5">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold text-slate-900">{cat.title}:</span>{' '}
                  <span>{cat.items.join(', ')}</span>
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Internship Experience
            </h4>
            <p className="mt-2">
              <span className="font-semibold text-slate-900">{INTERNSHIP.company}</span> —{' '}
              {INTERNSHIP.role} ({INTERNSHIP.domain})
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Projects
            </h4>
            <div className="mt-2 space-y-2.5">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <p className="font-semibold text-slate-900">
                    {proj.title}
                    {proj.status ? ` (${proj.status})` : ''}
                  </p>
                  <p className="text-slate-600">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Certifications
              </h4>
              <ul className="mt-2 space-y-1">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    {c.title}
                    {c.id === 'cert-infosys' ? ` — ${c.note}` : ''}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Soft Skills &amp; Languages
              </h4>
              <p className="mt-2">{SOFT_SKILLS.join(', ')}</p>
              <p className="mt-1">
                Languages: {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(', ')}
              </p>
              <p className="mt-1">Interests: {PERSONAL_INTERESTS.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
