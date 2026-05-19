"use client";

import { useState } from "react";

const vaultItems = [
  "55-calorie mini croissant",
  "protein noodles",
  "chocolate fudge",
  "Manchurian"
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Home() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!emailPattern.test(cleanEmail)) {
      setError("Enter a valid email to unlock the vault.");
      return;
    }

    try {
      const existingLeads = JSON.parse(
        window.localStorage.getItem("junkdecoded-leads") ?? "[]"
      );

      const alreadyStored = existingLeads.some(
        (lead) => lead.email === cleanEmail
      );

      const nextLeads = alreadyStored
        ? existingLeads
        : [
            ...existingLeads,
            {
              email: cleanEmail,
              createdAt: new Date().toISOString()
            }
          ];

      window.localStorage.setItem(
        "junkdecoded-leads",
        JSON.stringify(nextLeads)
      );
    } catch {
      setError("Your browser blocked local storage. Try again in a new tab.");
      return;
    }

    setSubmitted(true);
    setError("");
    setEmail(cleanEmail);
  }

  return (
    <main className="min-h-screen px-4 py-6 text-ink sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-md items-center">
        <section className="w-full overflow-hidden rounded-[2rem] border-2 border-ink bg-cream/90 p-5 shadow-punch backdrop-blur md:p-6">
          <div className="mb-5 inline-flex items-center rounded-full border-2 border-ink bg-lime px-3 py-1 text-xs font-black uppercase tracking-[0.24em]">
            junk made healthy
          </div>

          <div className="space-y-4">
            <div className="space-y-3">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-tomato">
                Free PDF drop
              </p>
              <h1 className="font-[var(--font-display)] text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl">
                Get my FREE Junkdecoded Mini Recipe Vault 👀
              </h1>
              <p className="max-w-[30ch] text-sm leading-6 text-ink/80">
                5 recipes transforming your favourite junk into macro-friendly
                wins — including the viral 55-calorie croissant.
              </p>
            </div>

            <div className="rounded-[1.6rem] border-2 border-ink bg-blush p-4">
              <p className="text-sm font-black uppercase tracking-[0.2em]">
                What&apos;s inside
              </p>
              <ul className="mt-3 grid gap-2">
                {vaultItems.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border-2 border-ink bg-white px-3 py-3 text-sm font-bold"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {!submitted ? (
              <form className="space-y-3" onSubmit={handleSubmit}>
                <label className="block">
                  <span className="mb-2 block text-sm font-black uppercase tracking-[0.16em]">
                    Enter your email
                  </span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 text-base outline-none transition focus:-translate-y-0.5 focus:bg-lime/20"
                  />
                </label>

                {error ? (
                  <p className="text-sm font-bold text-tomato">{error}</p>
                ) : null}

                <button
                  type="submit"
                  className="w-full rounded-2xl border-2 border-ink bg-tomato px-4 py-3 text-base font-black text-white transition hover:-translate-y-0.5 active:translate-y-0"
                >
                  Send me the free vault
                </button>

                <p className="text-xs leading-5 text-ink/70">
                  By entering your email, you&apos;ll also receive occasional
                  recipes, healthy swaps and creator updates.
                </p>
              </form>
            ) : (
              <div className="space-y-3 rounded-[1.6rem] border-2 border-ink bg-lime p-4">
                <p className="font-[var(--font-display)] text-2xl font-black leading-tight">
                  Yayy! Your vault is ready — download it here.
                </p>
                <p className="text-sm text-ink/80">
                  Unlocked for <span className="font-bold">{email}</span>
                </p>
                <a
                  href="/junkdecoded-vault.pdf"
                  download
                  className="inline-flex w-full items-center justify-center rounded-2xl border-2 border-ink bg-ink px-4 py-3 text-center text-base font-black text-white transition hover:-translate-y-0.5"
                >
                  Download the PDF
                </a>
              </div>
            )}

            <a
              href="https://instagram.com/junkdecoded"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.14em] transition hover:-translate-y-0.5"
            >
              Follow @junkdecoded for more
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
