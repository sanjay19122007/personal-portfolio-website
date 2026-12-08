import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-base font-bold text-slate-950">{PROFILE.name}</p>
          <p className="mt-1 text-sm text-slate-600">
            Aspiring {PROFILE.careerGoal} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
          <a href="#about" className="hover:text-slate-950 transition-colors">
            About
          </a>
          <a href="#education" className="hover:text-slate-950 transition-colors">
            Education
          </a>
          <a href="#skills" className="hover:text-slate-950 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-slate-950 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-slate-950 transition-colors">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email D. Sanjay"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-200/80 px-5 pt-6 sm:px-8">
        <p className="text-xs text-slate-500">
          &copy; {year} {PROFILE.name}. Built for software developer internship and placement applications.
        </p>
      </div>
    </footer>
  );
}
