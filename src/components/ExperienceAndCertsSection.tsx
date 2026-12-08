import { Award, Briefcase } from 'lucide-react';
import { CERTIFICATIONS, INTERNSHIP } from '../data/portfolioData';

export function ExperienceAndCertsSection() {
  return (
    <section id="experience" className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Internship Experience */}
        <div>
          <p className="text-sm font-medium text-blue-600">Experience</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
            Internship Experience
          </h2>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 transition-colors duration-200 hover:border-blue-300">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-950">
                    {INTERNSHIP.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {INTERNSHIP.company}
                    <span aria-hidden="true" className="mx-2 text-slate-300">
                      ·
                    </span>
                    <span className="text-blue-600">{INTERNSHIP.domain}</span>
                  </p>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
                    {INTERNSHIP.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-14">
          <p className="text-sm font-medium text-blue-600">Credentials</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Certifications &amp; Coursework
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-blue-300"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-blue-50/70 text-blue-600">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-950">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cert.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
