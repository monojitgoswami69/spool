import React from "react";
import { CodeBlock } from "./CodeBlock";

export function FeatureBento() {
  return (
    <div className="bento-grid">
      {/* CARD 1: HEALING LOOP */}
      <div className="card bento-col-8">
        <div className="card-header card-header-yellow">
          <span>01. CLOSED-LOOP SELF-HEALER</span>
          <span className="badge badge-sm badge-green">DEFAULT: 3 TRIES</span>
        </div>
        <h3>Deterministic Rules First, Invariant-Guarded LLM Repair Second</h3>
        <p>
          When a build or runtime crashes, Spool extracts the real error, tries deterministic fast rules first, then proposes bounded patches to generated <code>Dockerfile.*</code> / <code>docker-compose.yml</code> files. Every patch is checked against strict invariants and logged with SHA-256 hashes in <code>repairs.json</code>.
        </p>
        <div style={{ marginTop: "auto" }}>
          <CodeBlock
            code={`[1/3] Diagnosis: api runtime exited (missing attribute 'app')\n[1/3] Patch: Dockerfile.api updated main:app → main:application\n[1/3] Rebuild + HTTP check: http://localhost:8000 (200 OK) · saved to repairs.json`}
            headerTitle="$ spool heal <project> --tries 3"
          />
        </div>
      </div>

      {/* CARD 2: INFRASTRUCTURE */}
      <div className="card bento-col-4">
        <div className="card-header card-header-green">
          <span>02. INFRASTRUCTURE</span>
        </div>
        <h3>Infers 8 Backing Services</h3>
        <p>
          Detects databases, caches, queues, and search from dependencies and env vars — and suppresses local containers when managed clouds (Neon, Supabase, RDS, Upstash, Atlas, Confluent) are detected.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginTop: "auto" }}>
          <div className="mini-chip">🐘 Postgres</div>
          <div className="mini-chip">⚡ Redis</div>
          <div className="mini-chip">🐬 MySQL</div>
          <div className="mini-chip">🍃 MongoDB</div>
          <div className="mini-chip">📨 Kafka (KRaft)</div>
          <div className="mini-chip">🪣 MinIO</div>
          <div className="mini-chip">🐇 RabbitMQ</div>
          <div className="mini-chip">🔍 Elasticsearch</div>
        </div>
      </div>

      {/* CARD 3: MULTI-LANGUAGE DETECTOR */}
      <div className="card bento-col-4">
        <div className="card-header card-header-pink">
          <span>03. MULTI-LANGUAGE</span>
        </div>
        <h3>Node, Python, Go &amp; Rust</h3>
        <p>
          Detects Next, Nuxt, Remix, SvelteKit, Nest, Vite, CRA, Astro, Express, Fastify, Koa, pnpm/npm/yarn/bun workspaces, FastAPI/Django/Flask (PEP 621, Poetry, uv, pipenv), Go modules, Rust crates, Dockerfile-only repos, and static sites.
        </p>
      </div>

      {/* CARD 4: AGENT & WEB CONSOLE */}
      <div className="card bento-col-4">
        <div className="card-header card-header-purple">
          <span>04. AGENT-FIRST UX</span>
        </div>
        <h3>Chat TUI &amp; Web Control Plane</h3>
        <p>
          Run <code>spool chat</code>, <code>spool ask</code>, or <code>spool serve</code> for an intent-aware agent with typed tools, slash commands, confirmation modals, persisted chats, and a nerd-stats drawer showing every tool call and duration.
        </p>
      </div>

      {/* CARD 5: PROVIDER AGNOSTIC */}
      <div className="card bento-col-4">
        <div className="card-header card-header-cyan">
          <span>05. ZERO-SDK LLM</span>
        </div>
        <h3>5 Providers + Offline Ollama</h3>
        <p>
          Plain <code>net/http</code> with native tool calling for Gemini, OpenAI, Anthropic, Groq, and local Ollama. Or run deterministically with <code>--no-agent</code> — no API key required.
        </p>
      </div>

      {/* CARD 6: SECURITY & SAFEEFS */}
      <div className="card bento-col-12">
        <div className="card-header card-header-orange">
          <span>06. SECURITY &amp; SAFEEFS JAIL</span>
          <span className="badge badge-sm badge-yellow">STRICT BOUNDARIES</span>
        </div>
        <div className="grid grid-3" style={{ gap: "1.25rem", marginTop: "0.25rem" }}>
          <div style={{ backgroundColor: "var(--bg-main)", padding: "1.25rem", border: "var(--border-sm)", borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-sm)" }}>
            <h4 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>🔒 Symlink-Resolved safefs.Jail</h4>
            <p style={{ fontSize: "0.88rem", margin: 0, color: "var(--text-muted)", lineHeight: 1.5 }}>
              Every agent read/write goes through <code>safefs.Jail</code>, resolving symlinks on the longest existing prefix, rejecting <code>..</code> and absolute escapes, and capping reads at 1 MiB.
            </p>
          </div>
          <div style={{ backgroundColor: "var(--bg-main)", padding: "1.25rem", border: "var(--border-sm)", borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-sm)" }}>
            <h4 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>🛡️ Invariant-Checked Repairs</h4>
            <p style={{ fontSize: "0.88rem", margin: 0, color: "var(--text-muted)", lineHeight: 1.5 }}>
              Healer writes are limited to <code>Dockerfile.*</code>, <code>docker-compose.yml</code>, and <code>.dockerignore</code> inside <code>~/.spool/projects/&lt;id&gt;/</code>. Patches cannot drop healthchecks or disable type checks.
            </p>
          </div>
          <div style={{ backgroundColor: "var(--bg-main)", padding: "1.25rem", border: "var(--border-sm)", borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-sm)" }}>
            <h4 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>🔑 Credential Protection</h4>
            <p style={{ fontSize: "0.88rem", margin: 0, color: "var(--text-muted)", lineHeight: 1.5 }}>
              GitHub PATs are injected via <code>GIT_CONFIG_*</code> env vars (never argv) and scrubbed from errors. Config and <code>.env</code> files are written <code>0600</code> and masked in listings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
