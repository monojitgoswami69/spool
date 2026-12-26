import React from "react";
import { CommandBuilder } from "@/components/CommandBuilder";

export function DocsCommands() {
  return (
    <div>
      <section id="cmd-builder">
        <h2>Interactive Command Builder</h2>
        <p>Configure options visually to generate real Spool commands:</p>
        <CommandBuilder />
      </section>

      <section id="cmd-init" style={{ marginTop: "3rem" }}>
        <h2>1. <code>spool init [path-or-repo-url]</code> &amp; Agent Entrypoints</h2>
        <p>
          Runs the full 8-stage pipeline: clone → scan → env discovery → infer infra → generate → persist → build/heal → verify. Global flags across all commands: <code>--verbose/-v</code>, <code>--quiet/-q</code>, <code>--no-color</code>, <code>--yes</code>.
        </p>

        <div className="cmd-table-wrapper">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Flag / Command</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>--no-run</code></td>
                <td>Generate manifests and state without starting containers.</td>
              </tr>
              <tr>
                <td><code>--no-agent</code></td>
                <td>Use deterministic healing rules only (no LLM calls).</td>
              </tr>
              <tr>
                <td><code>--name &lt;name&gt;</code></td>
                <td>Override the derived project name.</td>
              </tr>
              <tr>
                <td><code>--max-services &lt;N&gt;</code></td>
                <td>Maximum number of services to include (default: <code>12</code>).</td>
              </tr>
              <tr>
                <td><code>spool chat [project]</code></td>
                <td>Interactive intent-aware agent REPL with slash commands (<code>/status</code>, <code>/explain</code>, <code>/heal</code>, <code>/tunnel</code>, <code>/nuke</code>, <code>/clear</code>, <code>/help</code>).</td>
              </tr>
              <tr>
                <td><code>spool serve</code></td>
                <td>Local chat-first web control plane (<code>--host 127.0.0.1</code>, <code>--port 8420</code>, <code>--no-open</code>).</td>
              </tr>
              <tr>
                <td><code>spool ask [project] &lt;req&gt;</code></td>
                <td>One-shot intent-aware request (prints parsed intent before acting).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="cmd-lifecycle" style={{ marginTop: "3rem" }}>
        <h2>2. Runtime Lifecycle</h2>
        <div className="cmd-table-wrapper">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Command</th>
                <th>Flags &amp; Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>spool up [project]</code></td>
                <td>Start a stack and wait for real health (<code>--build</code>, <code>--recreate</code>).</td>
              </tr>
              <tr>
                <td><code>spool down [project]</code></td>
                <td>Stop a stack (<code>--volumes</code> also removes named volumes).</td>
              </tr>
              <tr>
                <td><code>spool restart [project]</code></td>
                <td>Recreate and health-verify a stack.</td>
              </tr>
              <tr>
                <td><code>spool open [project]</code></td>
                <td>Open a project&apos;s live URL (<code>--print</code>, <code>--service</code>).</td>
              </tr>
              <tr>
                <td><code>spool heal [project]</code></td>
                <td>Deterministic + LLM closed-loop repair (<code>--tries</code>, default 3).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="cmd-observability" style={{ marginTop: "3rem" }}>
        <h2>3. Observability, TUI &amp; Tunnels</h2>
        <div className="cmd-table-wrapper">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Command</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>spool status [project]</code></td>
                <td>Container/health/port table; omits live URLs for stopped stacks. No arg lists projects (alias: <code>list</code>).</td>
              </tr>
              <tr>
                <td><code>spool stats [project]</code></td>
                <td>Live CPU, memory, network, and PID stats.</td>
              </tr>
              <tr>
                <td><code>spool logs [project] [service]</code></td>
                <td>Tail or follow logs (<code>-f/--follow</code>, <code>-n/--tail</code>).</td>
              </tr>
              <tr>
                <td><code>spool dash [project]</code></td>
                <td>Three-tab Bubble Tea dashboard: live logs, env overrides, container controls/stats.</td>
              </tr>
              <tr>
                <td><code>spool tunnel [project]</code></td>
                <td>Ephemeral public preview URL via cloudflared or localhost.run SSH (<code>--port</code>).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="cmd-env" style={{ marginTop: "3rem" }}>
        <h2>4. Environment &amp; Topology</h2>
        <div className="cmd-table-wrapper">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Command</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>spool env [project]</code></td>
                <td>List variables (secrets masked) and interactively prompt for missing ones.</td>
              </tr>
              <tr>
                <td><code>spool env [project] set KEY=VALUE</code></td>
                <td>Save override and auto-apply to running stacks (also supports <code>unset KEY</code>).</td>
              </tr>
              <tr>
                <td><code>spool env [project] config</code></td>
                <td>Interactive terminal env editor: edit, add, unset, and reveal variables.</td>
              </tr>
              <tr>
                <td><code>spool explain [project]</code></td>
                <td>Render dependency DAG, port map, repair provenance, and required config.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="cmd-maintenance" style={{ marginTop: "3rem" }}>
        <h2>5. Maintenance &amp; Cleanup</h2>
        <div className="cmd-table-wrapper">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Command</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>spool update [project]</code></td>
                <td>Re-scan and regenerate manifests while preserving host ports (<code>--no-run</code>, <code>--no-agent</code>).</td>
              </tr>
              <tr>
                <td><code>spool nuke &lt;project&gt;</code></td>
                <td>Destroy containers, volumes, clone, and state (aliases: <code>incinerate</code>, <code>remove</code>; flags: <code>--keep-volumes</code>, <code>--force</code>).</td>
              </tr>
              <tr>
                <td><code>spool doctor</code></td>
                <td>Verify git, Docker, Compose v2, LLM credentials, and tunnel tooling.</td>
              </tr>
              <tr>
                <td><code>spool completion [bash|zsh|fish]</code></td>
                <td>Generate shell completion scripts.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
