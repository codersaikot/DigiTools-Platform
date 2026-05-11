import { FiClock, FiFileText, FiSmile, FiUsers } from 'react-icons/fi';
import { stats } from '../data/stats';

const iconMap = {
  users: FiUsers,
  templates: FiFileText,
  satisfaction: FiSmile,
  support: FiClock,
};

function StatsSection() {
  return (
    <section className="section-shell py-6 md:py-10">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = iconMap[stat.icon];
          return (
            <article
              key={stat.id}
              className="glass-card fade-section rounded-3xl p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-soft"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-2xl text-brand-700">
                <Icon />
              </div>
              <h3 className="mt-5 text-3xl font-extrabold text-ink">{stat.value}</h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                {stat.label}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default StatsSection;
