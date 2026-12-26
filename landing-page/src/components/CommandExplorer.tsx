"use client";

import React, { useState } from "react";
import { useToast } from "./Toast";

interface CommandItem {
  name: string;
  category: "projects" | "agent" | "runtime" | "config" | "diagnostics";
  args: string;
  desc: string;
  flags: string;
}

const COMMANDS_DATA: CommandItem[] = [
  {
    name: "spool init",
    category: "projects",
    args: "[path-or-repo-url]",
    desc: "Analyze a repository, generate a portable stack, build, heal, and health-verify it.",
    flags: "--no-run, --no-agent, --name, --max-services"
  },
  {
    name: "spool chat",
    category: "agent",
    args: "[project]",
    desc: "Interactive, intent-aware DevOps agent REPL with streaming tool execution.",
    flags: "Global: --yes, --verbose, --quiet, --no-color"
  },
  {
    name: "spool serve",
    category: "agent",
    args: "",
    desc: "Start the local chat-first web control plane with nerd stats and persisted chats.",
    flags: "--host (127.0.0.1), --port (8420), --no-open"
  },
  {
    name: "spool ask",
    category: "agent",
    args: "[project] <request>",
    desc: "Run one intent-aware request and print the parsed intent and result.",
    flags: "Global: --yes"
  },
  {
    name: "spool up",
    category: "runtime",
    args: "[project]",
    desc: "Start a project's stack and wait for real health checks to settle.",
    flags: "--build, --recreate"
  },
  {
    name: "spool down",
    category: "runtime",
    args: "[project]",
    desc: "Stop a project's stack while preserving named volumes by default.",
    flags: "--volumes"
  },
  {
    name: "spool restart",
    category: "runtime",
    args: "[project]",
    desc: "Recreate a project's stack and wait for health verification.",
    flags: ""
  },
  {
    name: "spool open",
    category: "runtime",
    args: "[project]",
    desc: "Open a project's live URL in your browser.",
    flags: "--print, --service"
  },
  {
    name: "spool status",
    category: "runtime",
    args: "[project]",
    desc: "Show project/container/health/port table; no argument lists all projects (alias: list).",
    flags: ""
  },
  {
    name: "spool stats",
    category: "runtime",
    args: "[project]",
    desc: "Show live CPU, memory, network, and PID stats across containers.",
    flags: ""
  },
  {
    name: "spool logs",
    category: "runtime",
    args: "[project] [service]",
    desc: "Show or stream container logs.",
    flags: "--follow/-f, --tail/-n"
  },
  {
    name: "spool dash",
    category: "runtime",
    args: "[project]",
    desc: "Open the three-tab live Bubble Tea dashboard (logs, env overrides, controls/stats).",
    flags: ""
  },
  {
    name: "spool tunnel",
    category: "runtime",
    args: "[project]",
    desc: "Expose a project port via an ephemeral public URL (cloudflared or localhost.run SSH).",
    flags: "--port"
  },
  {
    name: "spool heal",
    category: "agent",
    args: "[project]",
    desc: "Run the deterministic + LLM closed-loop repair with provenance tracking.",
    flags: "--tries (default 3)"
  },
  {
    name: "spool explain",
    category: "diagnostics",
    args: "[project]",
    desc: "Render the service dependency DAG, port map, repair provenance, and required config.",
    flags: ""
  },
  {
    name: "spool update",
    category: "projects",
    args: "[project]",
    desc: "Re-scan a project, regenerate manifests (preserving host ports), and rebuild.",
    flags: "--no-run, --no-agent"
  },
  {
    name: "spool nuke",
    category: "projects",
    args: "<project>",
    desc: "Destroy containers, volumes, clone, and state (aliases: incinerate, remove).",
    flags: "--keep-volumes, --force"
  },
  {
    name: "spool env",
    category: "config",
    args: "[project] [set KEY=VALUE | unset KEY | list | config]",
    desc: "Inspect or edit project environment variables; `config` opens the interactive masked editor.",
    flags: ""
  },
  {
    name: "spool setup",
    category: "config",
    args: "",
    desc: "Interactive LLM provider, model, key, and GitHub PAT wizard with live verification.",
    flags: ""
  },
  {
    name: "spool config",
    category: "config",
    args: "[show|path|edit|set <key> <value>]",
    desc: "Open the interactive config panel, or show/set configuration for scripts.",
    flags: ""
  },
  {
    name: "spool doctor",
    category: "diagnostics",
    args: "",
    desc: "Check git, Docker, Compose v2, LLM credentials, and tunnel tooling.",
    flags: ""
  }
];

export function CommandExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { showToast } = useToast();

  const filteredCommands = COMMANDS_DATA.filter((cmd) => {
    const matchesCategory = activeCategory === "all" || cmd.category === activeCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      query === "" ||
      cmd.name.toLowerCase().includes(query) ||
      cmd.desc.toLowerCase().includes(query) ||
      cmd.flags.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast(`✓ Copied: ${text}`);
  };

  return (
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      <div
        style={{
          padding: "1.5rem",
          backgroundColor: "var(--bg-alt)",
          borderBottom: "var(--border-md)",
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <div style={{ flex: 1, minWidth: "260px" }}>
          <input
            type="text"
            className="cmd-search-input repo-input"
            placeholder="Search commands (e.g. init, chat, serve, heal, env)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ margin: 0, width: "100%" }}
          />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {(["all", "agent", "projects", "runtime", "config", "diagnostics"] as const).map((cat) => (
            <button
              key={cat}
              className={`preset-chip cmd-filter-pill ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="cmd-list-container">
        {filteredCommands.length === 0 ? (
          <div style={{ padding: "2.5rem", textAlign: "center", color: "var(--text-muted)" }}>
            <p style={{ fontWeight: 800, fontSize: "1.2rem", color: "var(--text-main)" }}>
              No commands matched &quot;{searchQuery}&quot;
            </p>
            <p>
              Try searching for <code>init</code>, <code>chat</code>, <code>serve</code>, <code>heal</code>, or <code>env</code>.
            </p>
          </div>
        ) : (
          filteredCommands.map((cmd) => (
            <div
              key={cmd.name}
              className="cmd-row"
              style={{
                padding: "1.25rem 1.5rem",
                borderBottom: "var(--border-sm)",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span className="cmd-code" style={{ fontSize: "1rem", backgroundColor: "var(--neo-yellow)" }}>
                    {cmd.name} {cmd.args}
                  </span>
                  <span className="badge badge-sm" style={{ fontSize: "0.7rem" }}>
                    {cmd.category}
                  </span>
                </div>
                <button
                  className="copy-btn copy-btn-sm"
                  onClick={() => handleCopy(`${cmd.name} ${cmd.args}`.trim())}
                >
                  Copy
                </button>
              </div>
              <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-muted)" }}>{cmd.desc}</p>
              {cmd.flags && (
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--text-subtle)" }}>
                  <span style={{ fontWeight: 700, color: "#000" }}>Flags:</span> {cmd.flags}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
