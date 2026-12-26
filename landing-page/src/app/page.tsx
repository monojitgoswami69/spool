import React from "react";
import Link from "next/link";
import { ToastProvider } from "@/components/Toast";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CurlInstallBar } from "@/components/CurlInstallBar";
import { TerminalSimulator } from "@/components/TerminalSimulator";
import { ComparisonTable } from "@/components/ComparisonTable";
import { PipelineVisualizer } from "@/components/PipelineVisualizer";
import { FeatureBento } from "@/components/FeatureBento";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function Home() {
  return (
    <ToastProvider>
      <Navbar />

      <main id="main">
        {/* HERO SECTION */}
        <section className="section" style={{ paddingTop: "3.5rem", paddingBottom: "2.5rem" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: "860px", margin: "0 auto 2.5rem" }}>
              <h1 style={{ marginBottom: "1.25rem" }}>
                From repo URL to running container stack.<br />
                <span className="hl hl-green">Self-healing.</span>
              </h1>

              <p style={{ fontSize: "1.25rem", color: "var(--text-muted)", lineHeight: 1.6, maxWidth: "780px", margin: "0 auto 2rem" }}>
                Spool is an autonomous infrastructure control plane and DevOps agent. It detects services across Node, Python, Go, and Rust, infers backing infrastructure, generates portable Dockerfiles and compose, allocates conflict-free host ports, heals failures in a closed loop, and verifies live HTTP health.
              </p>

              {/* PROMINENT CURL INSTALL COMMAND COPY AREA */}
              <CurlInstallBar />

              {/* Hero Action Buttons */}
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginTop: "1.5rem" }}>
                <Link className="btn btn-primary btn-lg" href="/docs#installation">Install Guide →</Link>
                <Link className="btn btn-white btn-lg" href="/docs">Read Documentation ↗</Link>
                <a className="btn btn-ghost btn-lg" href="#how">Explore 8-Step Pipeline ↓</a>
              </div>
            </div>

            {/* HERO INTERACTIVE TERMINAL SIMULATOR */}
            <TerminalSimulator />
          </div>
        </section>

        {/* SECTION: WHY SPOOL (THE CHAIN, NOT A FILE) */}
        <section className="section" id="why" style={{ paddingTop: "2.5rem", paddingBottom: "4.5rem" }}>
          <div className="container">
            <div className="section-header" style={{ marginBottom: "2.5rem" }}>
              <h2 className="section-title">The barrier isn&apos;t a missing Dockerfile.<br />It&apos;s everything in between.</h2>
              <p className="section-subtitle">
                Most tools generate a generic template and walk away. Spool solves the entire chain from git URL or local path to an addressable, health-verified stack — with a CLI, Bubble Tea TUI, and local web control plane.
              </p>
            </div>

            <ComparisonTable />
          </div>
        </section>

        {/* SECTION: HOW IT WORKS (8-STAGE PIPELINE) */}
        <section className="section section-bordered" id="how">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">8 Deterministic Stages.<br />One Verified Outcome.</h2>
              <p className="section-subtitle">Every step from cloning and scanning to manifest generation, healing, and real HTTP readiness checks.</p>
            </div>

            <PipelineVisualizer />
          </div>
        </section>

        {/* SECTION: FEATURE BENTO GRID */}
        <section className="section section-bordered" id="features">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Built for Real-World Repositories</h2>
              <p className="section-subtitle">Handles monorepos, nested apps, existing Dockerfiles, static sites, managed cloud suppression, and honest failure rollback.</p>
            </div>

            <FeatureBento />
          </div>
        </section>

        {/* SECTION: DAY-2 OPERATIONS */}
        <section className="section" id="day2">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">CLI, Chat Agent, and Web Control Plane</h2>
              <p className="section-subtitle">Operate stacks from the terminal, a Bubble Tea dashboard, an intent-aware chat REPL, or a local web UI with nerd stats.</p>
            </div>

            <div className="grid grid-3">
              <div className="card">
                <h4>spool chat &amp; spool serve</h4>
                <p>Intent-aware conversational agent with streaming tool pills, slash commands, confirmation modals, and a full tool telemetry drawer.</p>
              </div>
              <div className="card">
                <h4>spool dash, logs &amp; stats</h4>
                <p>Three-tab Bubble Tea dashboard alongside unified log tailing, live CPU/memory/network metrics, and ephemeral <code>spool tunnel</code> previews.</p>
              </div>
              <div className="card">
                <h4>spool env, explain &amp; heal</h4>
                <p>Interactive masked env editor (<code>env &lt;project&gt; config</code>), dependency DAG with repair provenance, and closed-loop repair on demand.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: FAQ ACCORDION */}
        <section className="section section-bordered" id="faq">
          <div className="container container-narrow">
            <div className="section-header">
              <h2 className="section-title">Answers to Common Questions</h2>
              <p className="section-subtitle">Everything you need to know about safety, LLM keys, sandboxing, and local Docker management.</p>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* FINAL CTA BAND */}
        <section className="section" style={{ backgroundColor: "var(--neo-yellow)", borderTop: "var(--border-xl)", borderBottom: "var(--border-xl)", textAlign: "center" }}>
          <div className="container container-narrow">
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", marginBottom: "1rem" }}>
              Ready to ship any repository in seconds?
            </h2>
            <p style={{ fontSize: "1.25rem", fontWeight: 600, color: "#000", marginBottom: "2rem" }}>
              Copy the one-liner installer or dive into the complete documentation.
            </p>

            <CurlInstallBar />

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginTop: "1rem" }}>
              <Link className="btn btn-white btn-lg" href="/docs">Read Full Documentation →</Link>
              <a className="btn btn-white btn-lg" href="https://github.com/monojitgoswami69/spool" target="_blank" rel="noopener noreferrer">★ Star on GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </ToastProvider>
  );
}
