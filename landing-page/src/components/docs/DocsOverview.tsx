import React from "react";
import { CodeBlock } from "@/components/CodeBlock";

export function DocsOverview() {
  return (
    <div>
      <section id="overview">
        <h2>What is Spool?</h2>
        <p>
          <strong>Spool</strong> is an autonomous infrastructure control plane and self-healing DevOps agent written in Go. Point it at any local directory or Git URL and it detects services across Node/TypeScript (including monorepos), Python, Go, and Rust, infers backing infrastructure, generates portable multi-stage Dockerfiles and <code>docker-compose.yml</code>, allocates conflict-free host ports, verifies real HTTP readiness, and repairs build or runtime failures in a closed loop.
        </p>
      </section>

      <section id="workflow" style={{ marginTop: "2rem" }}>
        <h2>Core Workflow</h2>
        <p>Use the CLI directly, chat in the terminal, or launch the local web control plane:</p>
        <CodeBlock
          code={`# 1. Configure your LLM provider (or use Ollama / --no-agent)\nspool setup\n\n# 2. Scan, generate, build, heal, and verify any repository\nspool init https://github.com/acme/app\n\n# 3. Talk to the agent in your terminal or browser\nspool chat\nspool serve --port 8420`}
          headerTitle="Quickstart Workflow"
        />
      </section>

      <section id="prerequisites" style={{ marginTop: "2.5rem" }}>
        <h2>System Prerequisites</h2>
        <ul>
          <li><strong>Git</strong>: Required on <code>PATH</code> for shallow cloning remote repositories.</li>
          <li><strong>Docker + Compose v2</strong>: Required to build, run, and verify container stacks (not needed for <code>--no-run</code>).</li>
          <li><strong>Go 1.27+</strong>: Required when building from source or running <code>install.sh</code>.</li>
          <li><strong>Optional</strong>: <code>cloudflared</code> or <code>ssh</code> for ephemeral public previews via <code>spool tunnel</code>.</li>
        </ul>
      </section>

      <section id="doctor" style={{ marginTop: "2.5rem" }}>
        <h2>Runtime Diagnostics (<code>spool doctor</code>)</h2>
        <p>
          Run <code>spool doctor</code> to verify git, Docker, Compose v2, LLM credentials, and tunnel tooling. It exits non-zero on critical failures.
        </p>
        <CodeBlock
          code={`$ spool doctor\n✓ git\n✓ docker\n✓ docker compose v2\n✓ LLM configured (gemini / gemini-3.5-flash-lite)\n✓ cloudflared / ssh tunnel tooling`}
          headerTitle="spool doctor"
        />
      </section>
    </div>
  );
}
