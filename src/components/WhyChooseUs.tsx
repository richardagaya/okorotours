import Image from "next/image";
import { Shield, Heart, Users, Leaf } from "lucide-react";
import { features } from "@/lib/data";

const icons = [Users, Heart, Shield, Leaf];

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-primary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Why Okoro Tours
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-white sm:text-5xl">
              Crafted for the{" "}
              <span className="font-semibold italic">Discerning</span> Traveler
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              For over 15 years, Okoro Tours has been the trusted name in
              premium African travel. We don&apos;t just show you Africa — we
              help you feel it, understand it, and carry it with you forever.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {features.map((feature, i) => {
                const Icon = icons[i];
                return (
                  <div key={feature.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/60">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1523805009345-74488410c4e7?w=800&q=80"
                alt="Travelers enjoying an African cultural experience"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-accent p-6 shadow-xl sm:-bottom-8 sm:-left-8">
              <p className="font-serif text-3xl font-semibold text-primary">
                15+
              </p>
              <p className="text-sm font-medium text-primary/80">
                Years of Excellence
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
