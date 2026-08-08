import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="relative z-20 -mt-16 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border shadow-2xl shadow-primary/10 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center bg-card px-6 py-8 text-center"
          >
            <span className="font-serif text-3xl font-semibold text-primary sm:text-4xl">
              {stat.value}
            </span>
            <span className="mt-1 text-sm text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
