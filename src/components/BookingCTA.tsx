import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function BookingCTA() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 sm:px-16 sm:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-accent/10" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-4xl font-light text-white sm:text-5xl">
                Ready for Your Next{" "}
                <span className="font-semibold italic">Adventure?</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                Let us craft your perfect African journey. Book online or speak
                with our travel specialists for a personalized itinerary.
              </p>
              <Link
                href="/book"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-primary transition-all hover:bg-accent-light hover:shadow-xl hover:shadow-accent/30"
              >
                Book Your Tour
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-1">
              <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-white/60">Call us</p>
                  <p className="font-semibold text-white">+254 700 123 456</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-white/60">Email us</p>
                  <p className="font-semibold text-white">
                    hello@okorotours.com
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                  <MapPin className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-white/60">Visit us</p>
                  <p className="font-semibold text-white">
                    Nairobi, Kenya
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
