export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Dev Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          The Productivity{" "}
          <span className="text-[#58a6ff]">Truthometer</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Anonymous time tracking agents reveal actual coding activity vs self-reported metrics.
          Give your engineering team honest insights — without surveillance.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Free Trial — $39/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">3x</div>
            <div className="text-xs text-[#8b949e] mt-1">More accurate estimates</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">100%</div>
            <div className="text-xs text-[#8b949e] mt-1">Anonymous by design</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">E2E</div>
            <div className="text-xs text-[#8b949e] mt-1">Encrypted data</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Team Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$39</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · up to 20 devs</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Local agent for Mac, Linux & Windows",
              "Real-time vs reported productivity dashboard",
              "Encrypted, anonymized data transmission",
              "Slack & Jira integrations",
              "14-day free trial, cancel anytime"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is developer activity truly anonymous?</h3>
            <p className="text-[#8b949e] text-sm">Yes. The local agent encrypts all data before transmission using per-developer keys. Managers only see aggregate team trends — never individual keystrokes or file contents.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the agent get installed?</h3>
            <p className="text-[#8b949e] text-sm">Developers run a single install command on their machine. The lightweight background agent tracks active coding time in supported editors and reports anonymized metrics to your team dashboard.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What if we have more than 20 developers?</h3>
            <p className="text-[#8b949e] text-sm">Reach out for enterprise pricing. We support unlimited team sizes with custom data retention, SSO, and dedicated support.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Dev Productivity Truthometer. All rights reserved.
      </footer>
    </main>
  );
}
