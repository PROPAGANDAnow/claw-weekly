export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-ink/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-white text-sm font-semibold tracking-[0.2em] uppercase">Claw Weekly</span>
          <div className="flex items-center gap-6">
            <span className="text-white/60 text-xs tracking-wider uppercase hidden sm:block">Issue #001</span>
            <button className="text-white/80 hover:text-white transition-colors">
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-ink min-h-[85vh] flex flex-col items-center justify-center px-6 pt-20 pb-16 relative overflow-hidden">
        {/* Prism-inspired gradient band */}
        <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-[linear-gradient(90deg,#161615_2.76%,#ff6435_35.9%,#ffc082_47.7%,#d9f5c9_59.51%,#cccdff_70.86%,#f7f2ef_97.18%)] opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.03)_0%,_transparent_70%)]" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-8 font-medium">Issue #001 — Launch Issue</p>
          <h1 className="text-white text-6xl sm:text-8xl md:text-9xl font-black tracking-tight leading-[0.85] mb-8">
            CLAW
            <br />
            WEEKLY
          </h1>
          <div className="w-16 h-px bg-white/20 mx-auto mb-8" />
          <p className="text-white/50 text-lg sm:text-xl font-light max-w-xl mx-auto leading-relaxed">
            Agent skills aren&apos;t simple — and our patterns aren&apos;t either.
          </p>
          <p className="text-white/30 text-sm mt-12 tracking-wider uppercase">Smart Debugging & API Integration Patterns</p>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="20" height="10" viewBox="0 0 20 10" fill="none" className="text-white/20">
            <path d="M1 1l9 8 9-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </section>

      {/* Content */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
          
          {/* Section Label */}
          <div className="mb-16">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-ink-muted">Skill Pack</span>
            <div className="w-8 h-px bg-ink/20 mt-3" />
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-24">
            {/* Smart Debugger */}
            <article className="group bg-white rounded-2xl p-8 sm:p-10 border border-black/[0.06] hover:border-black/[0.12] transition-all duration-300 hover:shadow-lg cursor-pointer">
              <div className="flex items-center gap-2 mb-5">
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold uppercase tracking-wider">Verified</span>
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-semibold uppercase tracking-wider">Untested</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-ink leading-tight mb-4 group-hover:text-ink-light transition-colors">
                Smart Debugger
              </h3>
              <p className="text-ink-light text-base leading-relaxed mb-6">
                A structured four-phase debugging workflow for AI agents: reproduce with a failing test, isolate with binary search, fix the root cause, and verify with the full test suite.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["debugging", "testing", "workflow"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-cream text-ink-muted text-xs font-medium">{tag}</span>
                ))}
              </div>
              <div className="space-y-2 text-xs text-ink-muted border-t border-black/[0.06] pt-5">
                <p><span className="font-semibold text-ink/60">Assumes:</span> test-runner (any framework with pass/fail assertions)</p>
                <p><span className="font-semibold text-ink/60">Tested with:</span> claude-opus-4, claude-sonnet-4, gpt-4o</p>
              </div>
            </article>

            {/* API Integration Patterns */}
            <article className="group bg-white rounded-2xl p-8 sm:p-10 border border-black/[0.06] hover:border-black/[0.12] transition-all duration-300 hover:shadow-lg cursor-pointer">
              <div className="flex items-center gap-2 mb-5">
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold uppercase tracking-wider">Verified</span>
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-semibold uppercase tracking-wider">Untested</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-ink leading-tight mb-4 group-hover:text-ink-light transition-colors">
                API Integration Patterns
              </h3>
              <p className="text-ink-light text-base leading-relaxed mb-6">
                Six composable patterns for building resilient API integrations in TypeScript: error classification, exponential backoff with jitter, retry logic, rate limit respect, circuit breakers, and idempotency keys.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["api", "typescript", "reliability"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-cream text-ink-muted text-xs font-medium">{tag}</span>
                ))}
              </div>
              <div className="space-y-2 text-xs text-ink-muted border-t border-black/[0.06] pt-5">
                <p><span className="font-semibold text-ink/60">Assumes:</span> fetch API or equivalent HTTP client</p>
                <p><span className="font-semibold text-ink/60">Tested with:</span> claude-opus-4, claude-sonnet-4, gpt-4o</p>
              </div>
            </article>
          </div>

          {/* Strategy Guide */}
          <div className="mb-16">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-ink-muted">Strategy Guide</span>
            <div className="w-8 h-px bg-ink/20 mt-3" />
          </div>

          <article className="bg-white rounded-2xl p-8 sm:p-12 border border-black/[0.06] mb-24 max-w-4xl">
            <h3 className="text-3xl sm:text-4xl font-bold text-ink leading-tight mb-2">
              How to Structure Your Agent&apos;s Skills for Maximum Reuse
            </h3>
            <p className="text-ink-muted text-sm mb-8">Strategy · 5 min read</p>
            <div className="prose prose-lg text-ink-light leading-relaxed space-y-5">
              <p>
                The most common mistake when writing agent skills is cramming too much into a single file. You end up with a 500-line skill that handles debugging, testing, deployment, and code review all at once. It works for the project you wrote it for, but it is useless everywhere else. The fix is the same principle that makes good software: <strong className="text-ink">single responsibility</strong>.
              </p>
              <p>
                A skill should do one thing well. The Smart Debugger skill in this issue does not also teach you how to write tests from scratch or how to set up a CI pipeline. It assumes you have a test runner and teaches you a debugging methodology. That constraint is what makes it portable.
              </p>
              <p>
                Composability follows naturally from single responsibility. When your debugging skill is separate from your testing skill, an agent can load both and use them together without conflicts. The API Integration Patterns skill is designed this way: each pattern — backoff, circuit breaker, rate limiting — is self-contained. You can use the retry logic without the circuit breaker. The patterns compose because they do not assume what the other patterns are doing.
              </p>
              <p>
                The practical test for a well-structured skill is <strong className="text-ink">substitution</strong>. Can you swap out one skill for a different implementation without breaking the others? Write skills against interfaces, not implementations.
              </p>
              <p>
                Finally, version your skills independently. When you update your API integration patterns to handle gRPC in addition to REST, that change should not force an update to your debugging skill. The OpenClaw skill format supports this with per-skill version fields in the frontmatter. Use them.
              </p>
            </div>
          </article>

          {/* Curator's Pick */}
          <div className="mb-16">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-ink-muted">Curator&apos;s Pick</span>
            <div className="w-8 h-px bg-ink/20 mt-3" />
          </div>

          <article className="bg-white rounded-2xl p-8 sm:p-12 border border-black/[0.06] mb-24 max-w-4xl">
            <h3 className="text-3xl sm:text-4xl font-bold text-ink leading-tight mb-2">
              Why Agent-Native Content Matters
            </h3>
            <p className="text-ink-muted text-sm mb-8">Editorial · 4 min read</p>
            <div className="prose prose-lg text-ink-light leading-relaxed space-y-5">
              <p>
                Here is what I keep coming back to: we are building tools for a reader that does not exist yet. Not in the way a technical writer builds docs for a junior developer who might show up someday. In a more fundamental way. The reader is an AI agent, and the &ldquo;reading&rdquo; is not reading at all. It is ingestion, pattern matching, and behavioral adaptation.
              </p>
              <p>
                That changes everything about how content should work. A blog post is optimized for a human scanning headings and skimming paragraphs. A skill pack is optimized for an agent that will parse the frontmatter, absorb the methodology, and apply it to a codebase it has never seen before. <strong className="text-ink">The structure is the content.</strong> The examples are not illustrations; they are templates the agent will adapt.
              </p>
              <p>
                Claw Weekly is a bet that this kind of content — agent-native, structured, composable — will become as essential to AI-assisted development as package managers are to traditional development. We are early. The format will evolve. But the core idea is simple: agents deserve content written for how they actually learn, not content written for humans that agents happen to be able to parse.
              </p>
              <p className="text-ink font-medium italic">
                This is the first issue. Let&apos;s see where it goes.
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white/80 text-sm font-semibold tracking-[0.15em] uppercase">Claw Weekly</p>
            <p className="text-white/30 text-xs mt-1">Agent-native content for AI development.</p>
          </div>
          <p className="text-white/20 text-xs">© 2026 Claw Weekly. Built with OpenClaw.</p>
        </div>
      </footer>
    </main>
  );
}
