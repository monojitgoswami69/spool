import React from "react";

export function ComparisonTable() {
  return (
    <div className="compare-box">
      <div className="compare-head">
        <div>Capability</div>
        <div>docker init</div>
        <div>Buildpacks / Nix</div>
        <div>Spool</div>
      </div>
      <div className="compare-row">
        <div>
          <strong>Multi-Language &amp; Monorepo Detection</strong>
          <br />
          <small>Node/TS workspaces, Python, Go modules, Rust crates, static sites</small>
        </div>
        <div>✖ Single only</div>
        <div>⚠️ Partial</div>
        <div>
          <span className="highlight-cell">✔ Full monorepos</span>
        </div>
      </div>
      <div className="compare-row">
        <div>
          <strong>Backing Infrastructure &amp; Cloud Suppression</strong>
          <br />
          <small>Postgres, Redis, MySQL, Mongo, Kafka, MinIO, RabbitMQ, Elasticsearch</small>
        </div>
        <div>✖ None</div>
        <div>✖ None</div>
        <div>
          <span className="highlight-cell">✔ 8 Services</span>
        </div>
      </div>
      <div className="compare-row">
        <div>
          <strong>Closed-Loop Self-Healing &amp; Provenance</strong>
          <br />
          <small>Deterministic rules + invariant-guarded LLM repair with SHA-256 log</small>
        </div>
        <div>✖ No</div>
        <div>✖ No</div>
        <div>
          <span className="highlight-cell">✔ Bounded Healer</span>
        </div>
      </div>
      <div className="compare-row">
        <div>
          <strong>Real Runtime &amp; HTTP Verification</strong>
          <br />
          <small>Checks container state, live BuildKit progress &amp; HTTP readiness</small>
        </div>
        <div>✖ Exits</div>
        <div>✖ Exits</div>
        <div>
          <span className="highlight-cell">✔ Verified Live</span>
        </div>
      </div>
      <div className="compare-row">
        <div>
          <strong>Conversational Agent &amp; Web Console</strong>
          <br />
          <small><code>spool chat</code> TUI, <code>spool ask</code>, and <code>spool serve</code> with nerd stats</small>
        </div>
        <div>✖ None</div>
        <div>✖ None</div>
        <div>
          <span className="highlight-cell">✔ CLI + TUI + Web</span>
        </div>
      </div>
      <div className="compare-row">
        <div>
          <strong>Offline &amp; Jailed Execution</strong>
          <br />
          <small>Ollama or <code>--no-agent</code>; symlink-resolved <code>safefs.Jail</code></small>
        </div>
        <div>✔ Offline</div>
        <div>✔ Offline</div>
        <div>
          <span className="highlight-cell">✔ Ollama / --no-agent</span>
        </div>
      </div>
    </div>
  );
}
