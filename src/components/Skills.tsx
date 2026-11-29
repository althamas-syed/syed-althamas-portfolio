import { SectionHeading } from './ui'
import { SKILL_CATS, SKILL_BARS } from '../data/resume'

const TOOLS = ['SQL', 'T-SQL', 'MySQL', 'Python', 'Pandas', 'NumPy', 'Power BI', 'DAX', 'Power Query', 'Tableau', 'Advanced Excel', 'XLOOKUP', 'PivotTables', 'Statistics', 'RFM', 'Cohort Analysis', 'Jupyter', 'Git']

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading index="04" eyebrow="Toolbox" title="Skills &" accent="stack" />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {SKILL_CATS.map((cat) => (
          <div key={cat.title} className="glass glass-hover rounded-2xl p-6" data-reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/40 to-fuchsia-600/30 text-lg text-fuchsia-200">
                {cat.icon}
              </span>
              <h3 className="font-display text-lg font-medium text-white">{cat.title}</h3>
            </div>
            <ul className="mt-5 space-y-2.5">
              {cat.items.map((it) => (
                <li key={it} className="flex gap-2.5 text-sm text-white/60">
                  <span className="mt-1.5 text-fuchsia-400/70">›</span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="glass mt-6 rounded-2xl p-6 md:p-8" data-reveal>
        <div className="eyebrow mb-5">Core strengths</div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_BARS.map((b) => (
            <div key={b.name} className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
              <span className="text-sm font-medium text-white">{b.name}</span>
              <span className="rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-fuchsia-300">{b.level}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <div className="marquee">
          <div className="marquee-track gap-3">
            {[...TOOLS, ...TOOLS].map((t, i) => (
              <span key={i} className="chip whitespace-nowrap" data-hover>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="marquee mt-3">
          <div className="marquee-track reverse gap-3">
            {[...TOOLS, ...TOOLS].map((t, i) => (
              <span key={i} className="chip whitespace-nowrap opacity-70" data-hover>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
