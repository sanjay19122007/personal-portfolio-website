import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-600">Education</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
            Academic Background
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Building core analytical and engineering discipline from secondary school through my undergraduate degree.
          </p>
        </div>

        {/* Modern Vertical Timeline */}
        <div className="relative mt-10 pl-8 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-slate-200 sm:left-4"
          />

          <div className="space-y-6">
            {EDUCATION_LIST.map((item, idx) => (
              <article key={item.id} className="relative">
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-9 ${
                    idx === 0
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-500'
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>

                <div className="rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-blue-300">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-950">
                        {item.institution}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-700">{item.program}</p>
                      {item.details && (
                        <p className="mt-1 text-xs text-slate-500">{item.details}</p>
                      )}
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 shrink-0 pt-1 sm:pt-0">
                      <span className="font-mono-tabular text-xs font-medium text-slate-500">
                        {item.period}
                      </span>
                      <span className="font-mono-tabular text-sm font-semibold text-blue-600">
                        {item.scoreLabel}: {item.scoreValue}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
