import React from "react";
import { CodeBlock } from "@/components/CodeBlock";

export function DocsHealer() {
  return (
    <div>
      <section id="healer-loop">
        <h2>Closed-Loop Repair Flow</h2>
        <p>
          When a Docker build or container runtime fails, Spool runs a bounded closed-loop healer (default 3 attempts, configurable via <code>spool heal --tries N</code>):
        </p>

        <ol>
          <li><strong>Real error extraction</strong>: Captures BuildKit/runtime output, prioritizes real compiler and dependency errors, and persists <code>last-failure.log</code> for diagnosis.</li>
          <li><strong>Deterministic fast rules</strong>: Applies known instant fixes before invoking any LLM.</li>
          <li><strong>Context-grounded LLM repair</strong>: Reads relevant entry files and manifests through <code>safefs.Jail</code> and proposes structured patches.</li>
          <li><strong>Invariant validation</strong>: Rejects unsafe patches and feeds validation errors back to the model for retry.</li>
          <li><strong>Rebuild &amp; real HTTP verification</strong>: Rebuilds images, checks container states, and runs HTTP readiness probes. Unfixable LLM patches are rolled back.</li>
          <li><strong>Provenance logging</strong>: Every applied patch is recorded in <code>repairs.json</code> with before/after SHA-256 hashes.</li>
        </ol>
      </section>

      <section id="root-cause-ranking" style={{ marginTop: "3rem" }}>
        <h2>Repair Invariants</h2>
        <p>LLM-proposed patches are rejected if they attempt to:</p>
        <ul>
          <li>Disable type checking (e.g. <code>ignoreBuildErrors</code>, <code>--no-type-check</code>).</li>
          <li>Remove an existing healthcheck or replace a service command with <code>sleep</code>.</li>
          <li>Remove dependency install/build steps (<code>npm ci</code>, <code>pip install</code>, <code>go build</code>, <code>cargo build</code>).</li>
          <li>Introduce absolute paths in <code>docker-compose.yml</code> or drop existing compose services.</li>
          <li>Rewrite beyond a bounded scope or touch anything outside <code>Dockerfile.*</code>, <code>docker-compose.yml</code>, and <code>.dockerignore</code>.</li>
        </ul>
      </section>

      <section id="safefs-security" style={{ marginTop: "3rem" }}>
        <h2><code>safefs.Jail</code> Security Boundaries</h2>
        <div className="callout callout-important">
          <div className="callout-header">🔒 Security Guarantees</div>
          <ul style={{ margin: 0, paddingLeft: "1.2rem", fontSize: "0.95rem" }}>
            <li><strong>Symlink-resolved jail</strong>: Resolves symlinks on the longest existing prefix, rejects <code>..</code> and absolute escapes, and caps reads at 1 MiB.</li>
            <li><strong>Safe deletion</strong>: <code>SafeRemoveAll</code> enforces strict containment inside Spool-owned roots and refuses empty, root, home, or equal-root paths.</li>
            <li><strong>Secrets hygiene</strong>: <code>config.json</code> and project <code>.env</code> files are written atomically with <code>0600</code> permissions; credential URLs are masked in listings.</li>
            <li><strong>Local web control plane</strong>: <code>spool serve</code> binds to <code>127.0.0.1</code> by default with strict CSP, <code>X-Frame-Options: DENY</code>, and hex-validated chat IDs.</li>
          </ul>
        </div>
      </section>

      <section id="persistent-state" style={{ marginTop: "3rem" }}>
        <h2>State Layout (<code>~/.spool/</code>)</h2>
        <CodeBlock
          code={`~/.spool/\n├── config.json          # 0600 global LLM & GitHub PAT config\n├── chats/               # persisted web control plane chats\n├── repos/<id>/          # shallow repository clones\n└── projects/<id>/\n    ├── spool.lock.json  # 0600 project lock, port map & detection hash\n    ├── .env             # 0600 merged environment\n    ├── env-overrides.json\n    ├── repairs.json     # SHA-256 repair provenance\n    ├── docker-compose.yml\n    └── Dockerfile.<svc>`}
          headerTitle="~/.spool/ Directory Layout"
        />
      </section>
    </div>
  );
}
