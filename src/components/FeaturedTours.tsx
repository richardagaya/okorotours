import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, ArrowRight } from "lucide-react";
import { tours } from "@/lib/data";

export default function FeaturedTours() {
  return (
    <section id="tours" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Our Collection
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light text-foreground sm:text-5xl">
            Featured <span className="font-semibold italic">Tours</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Handpicked adventures designed to immerse you in the beauty,
            culture, and wonder of Africa.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <article
              key={tour.id}
              className="group overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
                    {tour.duration}
                  </span>
                  <div className="flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 backdrop-blur-sm">
                    <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                    <span className="text-xs font-semibold text-foreground">
                      {tour.rating}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="h-3.5 w-3.5" />
                  {tour.location}
                </div>
                <h3 className="mt-2 font-serif text-xl font-semibold text-foreground">
                  {tour.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {tour.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {tour.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full bg-background px-3 py-1 text-xs font-medium text-primary"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                  <div>
                    <span className="text-xs text-muted">From</span>
                    <p className="font-serif text-2xl font-semibold text-primary">
                      ${tour.price.toLocaleString()}
                    </p>
                  </div>
                  <Link
                    href={`/book?tour=${tour.id}`}
                    className="group/btn flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
                  >
                    Book Tour
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
