

import Background from "../components/Background";
import BackArrow from "../components/BackArrow";
import NavBar from "../components/NavBar";
import { useTranslation } from 'react-i18next';

const skills = [
  'about.skills.python',
  'about.skills.java',
  'about.skills.javascript',
  'about.skills.typescript',
  'about.skills.automation',
] as const;

const infrastructure = [
  'about.infrastructure.containers',
  'about.infrastructure.linux',
  'about.infrastructure.selfHosted',
  'about.infrastructure.network',
  'about.infrastructure.cicd',
] as const;

function SkillBadge({ label }: { label: string }) {
  return (
    <span className="badge badge-lg gap-2 border border-white/15 bg-slate-900/70 px-4 py-4 text-sm text-slate-100 shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-200/80" />
      {label}
    </span>
  );
}

function About() {
    const { t } = useTranslation();
  return (
    <div className="relative min-h-screen">
      <Background particlesInteractive={false} />
      <BackArrow />
      <NavBar placement="panel" />

      <div className="absolute inset-0">
      <main className="absolute inset-6 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/55 p-6 text-white shadow-2xl backdrop-blur-md sm:p-8">
        <div className="mx-auto max-w-5xl">
          <header className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold mb-2 text-4xl uppercase tracking-[0.13em] text-cyan-200/80">
              {t('about.title')}
            </p>
            <p className="mt-6 leading-relaxed text-slate-300">
              {t('about.intro')}
            </p>
          </header>

          <div className="mx-auto mb-12 grid max-w-4xl gap-6 lg:grid-cols-2">
            <section className="card rounded-3xl border border-white/10 bg-slate-900/45 shadow-[0_18px_50px_rgba(15,23,42,0.35)] backdrop-blur-xl">
              <div className="card-body p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-200/15 bg-cyan-300/10 text-cyan-100">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                      <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="card-title text-xl">{t('about.skillsTitle')}</h2>
                  </div>
                </div>

                <div className="divider my-2 before:bg-white/10 after:bg-white/10" />

                <div className="flex flex-col items-start gap-3">
                  {skills.map((skill) => (
                    <SkillBadge key={skill} label={t(skill)} />
                  ))}
                </div>
              </div>
            </section>

            <section className="card rounded-3xl border border-white/10 bg-slate-900/45 shadow-[0_18px_50px_rgba(15,23,42,0.35)] backdrop-blur-xl">
              <div className="card-body p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200/15 bg-emerald-300/10 text-emerald-100">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                      <rect x="3" y="4" width="18" height="6" rx="2" stroke="currentColor" strokeWidth="1.8" />
                      <rect x="3" y="14" width="18" height="6" rx="2" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M7 7h.01M7 17h.01M12 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div> 
                  <div>
                    <h2 className="card-title text-xl">{t('about.infrastructureTitle')}</h2>
                  </div>
                </div>

                <div className="divider my-2 before:bg-white/10 after:bg-white/10" />

                <div className="flex flex-col items-start gap-3">
                  {infrastructure.map((item) => (
                    <SkillBadge key={item} label={t(item)} />
                  ))}
                </div>
              </div>
            </section>
          </div>
            <section className="card rounded-3xl border border-white/10 bg-slate-900/45 shadow-[0_18px_50px_rgba(15,23,42,0.35)] backdrop-blur-xl">
              <div className="card-body items-start p-6 sm:p-8">
                <h2 className="-ml-2 -mt-2 text-xl font-semibold text-cyan-200/80">{t('about.hobbiesTitle')}</h2>
                <p className="mt-3 leading-relaxed text-slate-300">{t('about.hobbies.beforeLink')}<a href="https://github.com/vspaike" className="text-cyan-200/80"><strong>{t('about.hobbies.github')}</strong></a>{t('about.hobbies.afterLink')}</p>
                <p className="mt-3 leading-relaxed text-slate-300">{t('about.hobbies.life')}</p>
                <p className="mt-3 leading-relaxed text-slate-300">{t('about.hobbies.curiosity')}</p>
              </div>
            </section>
        </div>
      </main>
      </div>
    </div>
  );
}

export default About;