"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  ArrowLeft,
  Calendar,
  Users,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { tours } from "@/lib/data";

function BookingForm() {
  const searchParams = useSearchParams();
  const preselectedTour = searchParams.get("tour") || "";

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    tour: preselectedTour,
    date: "",
    guests: "2",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const selectedTour = tours.find((t) => t.id === form.tour);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        <h2 className="mt-6 font-serif text-3xl font-semibold text-foreground">
          Booking Request Received!
        </h2>
        <p className="mt-3 max-w-md text-muted">
          Thank you, {form.firstName}! Our travel specialists will contact you
          within 24 hours to confirm your{" "}
          {selectedTour ? selectedTour.title : "tour"} booking.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Select Tour
            </label>
            <select
              required
              value={form.tour}
              onChange={(e) => updateField("tour", e.target.value)}
              className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="">Choose a tour...</option>
              {tours.map((tour) => (
                <option key={tour.id} value={tour.id}>
                  {tour.title} — ${tour.price.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Preferred Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => updateField("date", e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Number of Guests
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <select
                  required
                  value={form.guests}
                  onChange={(e) => updateField("guests", e.target.value)}
                  className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                First Name
              </label>
              <input
                type="text"
                required
                value={form.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="John"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Last Name
              </label>
              <input
                type="text"
                required
                value={form.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Phone
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Special Requests
            </label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Dietary requirements, accessibility needs, or anything else we should know..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 text-base font-semibold text-primary transition-all hover:bg-accent-light hover:shadow-lg disabled:opacity-70 sm:w-auto sm:px-12"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit Booking Request"
            )}
          </button>
        </form>
      </div>

      <div className="lg:col-span-2">
        <div className="sticky top-24 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-border">
          <h3 className="font-serif text-xl font-semibold text-foreground">
            Booking Summary
          </h3>

          {selectedTour ? (
            <>
              <div className="relative mt-4 aspect-video overflow-hidden rounded-xl">
                <Image
                  src={selectedTour.image}
                  alt={selectedTour.title}
                  fill
                  className="object-cover"
                  sizes="400px"
                />
              </div>
              <h4 className="mt-4 font-semibold text-foreground">
                {selectedTour.title}
              </h4>
              <p className="mt-1 text-sm text-muted">{selectedTour.location}</p>
              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Duration</span>
                  <span className="font-medium">{selectedTour.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Price per person</span>
                  <span className="font-medium">
                    ${selectedTour.price.toLocaleString()}
                  </span>
                </div>
                {form.guests && (
                  <div className="flex justify-between">
                    <span className="text-muted">Guests</span>
                    <span className="font-medium">{form.guests}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-border pt-2">
                  <span className="font-semibold text-foreground">
                    Estimated Total
                  </span>
                  <span className="font-serif text-xl font-semibold text-primary">
                    $
                    {(
                      selectedTour.price * parseInt(form.guests || "1")
                    ).toLocaleString()}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-muted">
              Select a tour to see pricing details and a summary of your
              booking.
            </p>
          )}

          <div className="mt-6 rounded-xl bg-background p-4">
            <p className="text-xs leading-relaxed text-muted">
              No payment required now. Our team will contact you to finalize
              details and arrange payment securely.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <Compass className="h-5 w-5 text-accent" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-semibold tracking-wide text-primary">
                Okoro
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                Tours
              </span>
            </div>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Reserve Your Spot
          </p>
          <h1 className="mt-3 font-serif text-4xl font-light text-foreground sm:text-5xl">
            Book Your <span className="font-semibold italic">Adventure</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Fill in the details below and our travel specialists will craft your
            perfect itinerary.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          }
        >
          <BookingForm />
        </Suspense>
      </main>
    </div>
  );
}
