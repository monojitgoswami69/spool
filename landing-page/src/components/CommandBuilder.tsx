"use client";

import React, { useState } from "react";
import { useToast } from "./Toast";

export function CommandBuilder() {
  const [command, setCommand] = useState("init");
  const [target, setTarget] = useState("https://github.com/acme/app");
  const [tries, setTries] = useState(3);
  const [noAgent, setNoAgent] = useState(false);
  const [noRun, setNoRun] = useState(false);
  const { showToast } = useToast();

  let generated = `spool ${command}`;
  if (command === "init") {
    generated += ` ${target.trim() || "https://github.com/org/repo"}`;
    if (noAgent) generated += " --no-agent";
    if (noRun) generated += " --no-run";
  } else if (command === "serve") {
    generated += " --port 8420";
  } else if (command === "ask") {
    generated += ` "what is running?"`;
  } else if (["up", "down", "status", "logs", "explain", "heal", "restart", "dash", "tunnel", "env", "nuke"].includes(command)) {
    const proj = target.trim().replace(/^https?:\/\/github\.com\/[^/]+\/([^/]+).*$/, "$1") || "my-project";
    generated += ` ${proj}`;
    if (command === "heal" && tries !== 3) generated += ` --tries ${tries}`;
    if (command === "env") generated += " config";
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generated);
    showToast(`✓ Copied: ${generated}`);
  };

  return (
    <div className="cmd-builder" id="cmd-builder">
      <h3 style={{ marginBottom: "0.75rem" }}>Interactive Command Generator</h3>
      <p style={{ fontSize: "0.92rem", color: "var(--text-muted)", marginBottom: "1.25rem" }}>
        Select options to build real Spool commands ready to paste into your terminal.
      </p>

      <div className="builder-controls">
        <div className="builder-group">
          <label htmlFor="builder-cmd">Command</label>
          <select
            id="builder-cmd"
            className="builder-select"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
          >
            <option value="init">init (Clone, Generate &amp; Run)</option>
            <option value="serve">serve (Web Control Plane)</option>
            <option value="chat">chat (Agent REPL)</option>
            <option value="ask">ask (One-Shot Intent)</option>
            <option value="up">up (Start Stack)</option>
            <option value="down">down (Stop Stack)</option>
            <option value="status">status (Health Check)</option>
            <option value="logs">logs (Stream Logs)</option>
            <option value="heal">heal (Closed-Loop Repair)</option>
            <option value="explain">explain (DAG &amp; Provenance)</option>
            <option value="dash">dash (Bubble Tea TUI)</option>
            <option value="env">env config (Interactive Env)</option>
            <option value="tunnel">tunnel (Public Preview URL)</option>
            <option value="restart">restart (Recreate &amp; Verify)</option>
            <option value="nuke">nuke (Destroy Project)</option>
          </select>
        </div>

        <div className="builder-group">
          <label htmlFor="builder-target">Target Repo URL / Project Name</label>
          <input
            type="text"
            id="builder-target"
            className="builder-input"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
        </div>

        <div className="builder-group">
          <label htmlFor="builder-flag-tries">Heal Tries</label>
          <input
            type="number"
            id="builder-flag-tries"
            className="builder-input"
            value={tries}
            min={1}
            max={10}
            onChange={(e) => setTries(parseInt(e.target.value, 10) || 3)}
          />
        </div>
      </div>

      <div style={{ display: "flex", gap: "1.5rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.88rem", fontWeight: 700, cursor: "pointer" }}>
          <input
            type="checkbox"
            id="builder-flag-no-agent"
            checked={noAgent}
            onChange={(e) => setNoAgent(e.target.checked)}
          />
          --no-agent (Deterministic only, no LLM)
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.88rem", fontWeight: 700, cursor: "pointer" }}>
          <input
            type="checkbox"
            id="builder-flag-no-run"
            checked={noRun}
            onChange={(e) => setNoRun(e.target.checked)}
          />
          --no-run (Generate manifests without starting containers)
        </label>
      </div>

      <div className="builder-preview">
        <code id="builder-output-code">{generated}</code>
        <button className="copy-btn copy-btn-sm" onClick={handleCopy}>
          Copy Command
        </button>
      </div>
    </div>
  );
}
