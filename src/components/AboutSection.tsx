import {
  ABOUT_PARAGRAPHS,
  LANGUAGES,
  PERSONAL_INTERESTS,
  SOFT_SKILLS,
} from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative Introduction */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-blue-600">About Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
              Engineering foundation with a focus on Java and practical software
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 max-w-2xl">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Structured Strengths, Languages & Personal Interests */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 divide-y divide-slate-100">
              <div className="pb-5">
                <h3 className="font-display text-sm font-semibold text-slate-950">
                  Soft Skills
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {SOFT_SKILLS.map((skill, idx) => (
                    <span key={skill}>
                      <span className="font-medium text-slate-800">{skill}</span>
                      {idx < SOFT_SKILLS.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-slate-300">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>

              <div className="py-5">
                <h3 className="font-display text-sm font-semibold text-slate-950">
                  Languages
                </h3>
                <dl className="mt-3 grid grid-cols-2 gap-4">
                  {LANGUAGES.map((lang) => (
                    <div key={lang.name}>
                      <dt className="text-sm font-medium text-slate-900">{lang.name}</dt>
                      <dd className="text-xs text-slate-500 mt-0.5">{lang.level}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-5">
                <h3 className="font-display text-sm font-semibold text-slate-950">
                  Personal Interests
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {PERSONAL_INTERESTS.map((interest, idx) => (
                    <span key={interest}>
                      <span className="font-medium text-slate-800">{interest}</span>
                      {idx < PERSONAL_INTERESTS.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-slate-300">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
