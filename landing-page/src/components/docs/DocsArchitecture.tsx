import React from "react";

export function DocsArchitecture() {
  return (
    <div>
      <section id="arch-pipeline">
        <h2>8-Stage Onboarding Pipeline</h2>
        <p>
          Spool shares a single onboarding pipeline between <code>spool init</code> and the agent&apos;s <code>onboard_repository</code> tool:
        </p>

        <ol>
          <li><strong>Resolving repository source</strong>: Local path or shallow clone via <code>internal/git</code>.</li>
          <li><strong>Scanning services</strong>: Multi-language service detection plus README/docs/Makefile and existing Docker intel.</li>
          <li><strong>Discovering environment variables</strong>: Source, dotenv, and Pydantic scanning plus repo <code>.env</code> import.</li>
          <li><strong>Inferring infrastructure</strong>: Backing-service inference with managed-cloud suppression and host port allocation.</li>
          <li><strong>Generating Dockerfiles and compose</strong>: Reuses viable existing Dockerfiles; generates portable multi-stage fallbacks.</li>
          <li><strong>Writing environment and state</strong>: Persists atomic <code>0600</code> lock/env files and validates compose.</li>
          <li><strong>Building and verifying the stack</strong>: Streams live BuildKit steps, runs closed-loop healer on errors, and auto-regenerates if reused Dockerfiles fail.</li>
          <li><strong>Stack healthy</strong>: Waits for container health checks and HTTP readiness before printing live endpoints.</li>
        </ol>
      </section>

      <section id="detector-engine" style={{ marginTop: "3rem" }}>
        <h2>Multi-Language Detection</h2>
        <div className="cmd-table-wrapper">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Ecosystem</th>
                <th>Frameworks &amp; Tooling</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node / TypeScript</td>
                <td>Next.js, Nuxt, Remix, SvelteKit, Nest, Vite, CRA, Astro, Express, Fastify, Koa; pnpm/npm/yarn/bun workspaces; Node 22 default (auto Node 24 for <code>node:sqlite</code>).</td>
              </tr>
              <tr>
                <td>Python</td>
                <td>PEP 621, Poetry, uv, pipenv, requirements (FastAPI, Django, Flask). Conditional PyTorch index only when <code>torch</code> is declared.</td>
              </tr>
              <tr>
                <td>Go</td>
                <td>Go modules, HTTP server port detection, multi-stage builds.</td>
              </tr>
              <tr>
                <td>Rust</td>
                <td>Cargo crates and multi-stage builds.</td>
              </tr>
              <tr>
                <td>Zero-Manifest Repos</td>
                <td>Dockerfile-only repos and static sites (<code>index.html</code>), plus nested-app safe build contexts with managed <code>.dockerignore</code> blocks.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="infra-inference" style={{ marginTop: "3rem" }}>
        <h2>Infrastructure Inference &amp; Cloud Suppression</h2>
        <p>
          Spool infers 8 backing services from dependencies and env-var values, allocating dynamic conflict-free host ports while keeping in-network URLs on standard container ports:
        </p>
        <div className="cmd-table-wrapper">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Backing Service</th>
                <th>Container Port</th>
                <th>Managed-Cloud Suppression Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Postgres</td><td>5432</td><td>Neon, Supabase, RDS</td></tr>
              <tr><td>Redis</td><td>6379</td><td>Upstash</td></tr>
              <tr><td>MySQL</td><td>3306</td><td>RDS / managed URLs</td></tr>
              <tr><td>MongoDB</td><td>27017</td><td>Atlas</td></tr>
              <tr><td>Kafka (KRaft)</td><td>9092</td><td>Confluent Cloud</td></tr>
              <tr><td>MinIO</td><td>9000</td><td>External S3 endpoints</td></tr>
              <tr><td>RabbitMQ</td><td>5672</td><td>External AMQP URLs</td></tr>
              <tr><td>Elasticsearch</td><td>9200</td><td>External cluster URLs</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="env-intelligence" style={{ marginTop: "3rem" }}>
        <h2>Agent-First Architecture</h2>
        <p>
          Every request in <code>spool chat</code>, <code>spool ask</code>, and <code>spool serve</code> is first parsed into a structured intent (<code>status</code>, <code>diagnose</code>, <code>heal</code>, <code>env_set</code>, <code>onboard</code>, etc.). High-confidence read-only intents execute directly with zero LLM call; ambiguous asks request one clarifying question; open-ended asks fall back to the native tool-calling loop with typed tools (<code>onboard_repository</code>, <code>scan_repository</code>, <code>infer_infrastructure</code>, <code>synthesize_manifests</code>, <code>orchestrate_stack</code>, <code>inspect_logs_and_health</code>, <code>diagnose_failure</code>, <code>heal_service</code>, <code>read_repo_file</code>, <code>explain_topology</code>, <code>start_public_tunnel</code>).
        </p>
      </section>
    </div>
  );
}
