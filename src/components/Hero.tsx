import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80"
        alt="African safari landscape at golden hour"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <p className="animate-fade-up mb-4 text-sm font-medium uppercase tracking-[0.3em] text-accent">
          Premium African Adventures
        </p>
        <h1 className="animate-fade-up animation-delay-200 font-serif text-5xl font-light leading-tight text-white sm:text-6xl lg:text-7xl">
          Discover Africa&apos;s
          <br />
          <span className="font-semibold italic">Hidden Wonders</span>
        </h1>
        <p className="animate-fade-up animation-delay-400 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
          Curated journeys through breathtaking landscapes, vibrant cultures,
          and unforgettable wildlife encounters — crafted exclusively for you.
        </p>
        <div className="animate-fade-up animation-delay-600 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/book"
            className="group flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-primary transition-all hover:bg-accent-light hover:shadow-xl hover:shadow-accent/30"
          >
            Start Your Journey
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#tours"
            className="flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/10"
          >
            <Play className="h-4 w-4 fill-white" />
            Explore Tours
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <div className="h-10 w-6 rounded-full border-2 border-white/40 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  );
}
