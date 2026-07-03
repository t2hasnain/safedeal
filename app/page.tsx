"use client";

import Image from "next/image";
import { useState } from "react";

const launchDate = "June 3";
const firebaseDatabaseURL = "https://my-app-90311-default-rtdb.firebaseio.com";

const rewards = [
  "Free rewards for early users",
  "Special launch-only perks",
  "Priority access before public launch",
];

const highlights = [
  {
    title: "Secure by design",
    description:
      "A premium launch experience built around trust, clarity, and a simple sign-up flow.",
  },
  {
    title: "Fast signup",
    description:
      "Add your first name, last name, and email in seconds and join the early list.",
  },
  {
    title: "Rewards-first launch",
    description:
      "Before launch users get a chance to win free rewards and special things.",
  },
];

function LogoMark() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white">
      <Image
        src="/logo.png"
        alt="SafeDeal logo"
        width={28}
        height={28}
        priority
        style={{ width: "auto", height: "auto" }}
      />
    </div>
  );
}

export default function Home() {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "" });
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setFeedback("");

    try {
      const response = await fetch(`${firebaseDatabaseURL}/waitlist.json`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim().toLowerCase(),
          createdAt: { ".sv": "timestamp" },
          userAgent: navigator.userAgent.slice(0, 200),
        }),
      });

      const responseText = await response.text();
      const payload = responseText ? (JSON.parse(responseText) as { message?: string }) : {};

      if (!response.ok) {
        throw new Error(payload.message ?? "We could not save your submission right now.");
      }

      setStatus("success");
      setFeedback(payload.message ?? "You are in. We will reach out before launch.");
      setFormData({ firstName: "", lastName: "", email: "" });
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Submission failed.");
    }
  }

  return (
    <main id="top" className="min-h-screen bg-white text-slate-900">
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.07),transparent_34%),linear-gradient(to_bottom,#ffffff_0%,#f8fafc_100%)]" />

        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <a href="#top" className="flex items-center gap-3">
            <LogoMark />
            <div>
              <div className="text-lg font-bold tracking-tight text-slate-900">
                SafeDeal<span className="text-blue-600">.app</span>
              </div>
              <p className="text-xs text-slate-500">Trade digital. Stay protected.</p>
            </div>
          </a>

          <div className="hidden items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 md:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Expected release: {launchDate}
          </div>
        </header>

        <section className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-16 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-10 lg:pb-24 lg:pt-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Before launch users get free rewards and special things
            </div>

            <h1 className="mt-8 max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-[4.4rem] lg:leading-[1.02]">
              Join the SafeDeal waitlist for early access.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Add your first name, last name, and email to get on the launch list.
              SafeDeal is building a modern, premium experience for trusted digital
              deals, with a focused release expected on {launchDate}.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {rewards.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="text-base font-semibold text-slate-900">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute -right-4 bottom-8 h-24 w-24 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
              <div className="flex items-start gap-4 border-b border-slate-200 pb-5">
                <LogoMark />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-500">Launch access</p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                    Get free rewards before launch.
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Join the waitlist to hear first and win special launch perks.
                  </p>
                </div>
                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {launchDate}
                </div>
              </div>

              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      First name
                    </span>
                    <input
                      type="text"
                      name="firstName"
                      autoComplete="given-name"
                      maxLength={60}
                      required
                      value={formData.firstName}
                      onChange={(event) =>
                        setFormData((current) => ({ ...current, firstName: event.target.value }))
                      }
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
                      placeholder="Ava"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Last name
                    </span>
                    <input
                      type="text"
                      name="lastName"
                      autoComplete="family-name"
                      maxLength={60}
                      required
                      value={formData.lastName}
                      onChange={(event) =>
                        setFormData((current) => ({ ...current, lastName: event.target.value }))
                      }
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
                      placeholder="Miller"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    maxLength={200}
                    required
                    value={formData.email}
                    onChange={(event) =>
                      setFormData((current) => ({ ...current, email: event.target.value }))
                    }
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
                    placeholder="you@example.com"
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "saving"}
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
                >
                  {status === "saving" ? "Sending..." : "Send me early access"}
                </button>
              </form>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-500">Launch priority</span>
                  <span className="font-semibold text-slate-900">Free rewards + special things</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-200">
                  <div className="h-2 w-[78%] rounded-full bg-blue-600" />
                </div>
              </div>

              {feedback ? (
                <p
                  className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {feedback}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </div>

      <section className="border-t border-slate-200 bg-slate-50/70 py-16">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Why join now
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Built as a premium pre-launch list.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              SafeDeal is keeping the experience clean, fast, and trustworthy from the
              first signup to the final launch announcement.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["06.03", "Expected release date"],
              ["1 form", "First name, last name, and email"],
              ["Rewards", "Early users get the first shot"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-2xl font-bold tracking-tight text-slate-900">{value}</div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              What to expect
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              A cleaner launch experience for people who value trust.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              SafeDeal is being shaped as a calm, premium home for launch-time users who want clarity
              instead of clutter. The waitlist is designed to be short, direct, and useful, so people can
              sign up quickly and stay informed without having to navigate a noisy or overbuilt flow.
              We want the first impression to feel reliable, modern, and easy to understand.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              [
                "Simple onboarding",
                "The form asks only for a first name, last name, and email, which keeps the launch list approachable while still capturing the details needed to contact people before release.",
              ],
              [
                "Clear launch timing",
                "The page highlights the expected June 3 release date so visitors immediately understand when they can expect the next update and when the first wave of access may happen.",
              ],
              [
                "Early rewards",
                "Before launch users are invited to join for free rewards and special things, turning the waitlist into something valuable instead of just another signup box.",
              ],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-base font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p>SafeDeal.app waitlist launch page.</p>
          <p>Expected release: {launchDate}.</p>
        </div>
      </footer>
    </main>
  );
}
