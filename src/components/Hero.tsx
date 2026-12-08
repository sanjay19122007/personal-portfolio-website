import { ArrowRight, Download, FileText, Github, Linkedin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResumePreview: () => void;
}

export function Hero({ onOpenResumePreview }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(PROFILE.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayText(PROFILE.typingRoles[0]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && displayText === '') {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
      }, 280);
    } else {
      const nextLength = isDeleting ? displayText.length - 1 : displayText.length + 1;
      const delay = isDeleting ? 45 : 85;
      timeoutId = window.setTimeout(() => {
        setDisplayText(currentRole.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Core Identity & Primary Actions */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-slate-500">
              <span>{PROFILE.department}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span>{PROFILE.location}</span>
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Hi, I&apos;m {PROFILE.name}
            </h1>

            <div className="mt-4 flex min-h-[2.25rem] items-center text-xl font-semibold text-slate-900 sm:text-2xl">
              <span className="text-slate-600 font-medium mr-2">Aspiring</span>
              <span className="text-blue-600" aria-live="polite">
                {displayText}
                <span aria-hidden="true" className="typing-cursor" />
              </span>
            </div>

            <p className="mt-5 font-display text-lg font-medium text-slate-900 sm:text-xl">
              {PROFILE.tagline}
            </p>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              {PROFILE.intro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="D_Sanjay_Resume.docx"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Preview</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="D. Sanjay on GitHub"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="D. Sanjay on LinkedIn"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Framed Portrait with Professional Blue Background */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[320px] sm:max-w-[340px]">
              <div className="aspect-[5/6] overflow-hidden rounded-2xl border-4 border-white bg-blue-700 ring-1 ring-blue-200 shadow-[0_22px_50px_rgba(15,23,42,0.12)]">
                {!imgError ? (
                  <img
                    src={PROFILE.profileImage}
                    alt="Portrait of D. Sanjay, aspiring Java Developer and ECE engineering student"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-700 to-blue-900 p-8 text-center text-white">
                    <span className="font-display text-5xl font-bold tracking-tight">DS</span>
                    <span className="mt-2 text-sm font-medium text-blue-100">{PROFILE.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Academic & Career Overview Strip */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Institution</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900">
              {PROFILE.college}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Current Standing</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900">
              {PROFILE.year} · {PROFILE.semester}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Primary Career Goal</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900">
              {PROFILE.careerGoal}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Aspiration</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900">
              Software Engineer at {PROFILE.dreamCompany}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
