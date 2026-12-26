export interface DocSubSection {
  id: string;
  label: string;
}

export interface DocPageInfo {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  summary: string;
  toc: DocSubSection[];
}

export const DOC_PAGES: DocPageInfo[] = [
  {
    id: "getting-started",
    title: "Getting Started with Spool",
    shortTitle: "Getting Started",
    summary: "Quickstart & Prerequisites",
    description: "Learn what Spool does, the core CLI/chat/web workflow, system prerequisites, and runtime diagnostics.",
    toc: [
      { id: "overview", label: "Overview & Concept" },
      { id: "workflow", label: "Core Workflow" },
      { id: "prerequisites", label: "System Prerequisites" },
      { id: "doctor", label: "Runtime Diagnostics" }
    ]
  },
  {
    id: "installation",
    title: "Installation Methods & Source Build",
    shortTitle: "Installation",
    summary: "Script, Releases & Source",
    description: "Install via install.sh, download tagged GoReleaser binaries, or build directly from source with Go 1.27+.",
    toc: [
      { id: "install-script", label: "One-Line Shell Script" },
      { id: "install-releases", label: "Prebuilt GitHub Releases" },
      { id: "build-from-source", label: "Build Directly from GitHub" },
      { id: "makefile-targets", label: "Using the Makefile" }
    ]
  },
  {
    id: "configuration",
    title: "Configuration & Setup Wizard",
    shortTitle: "Configuration",
    summary: "LLM Providers & Keys",
    description: "Configure Gemini, OpenAI, Anthropic, Groq, or Ollama via OS env, .env files, or ~/.spool/config.json.",
    toc: [
      { id: "setup-wizard", label: "Interactive Setup Wizard" },
      { id: "config-schema", label: "Config Precedence & Schema" },
      { id: "llm-providers", label: "Supported LLM Providers" },
      { id: "github-pat", label: "GitHub PAT Security" }
    ]
  },
  {
    id: "commands",
    title: "Command Reference & Builder",
    shortTitle: "Command Reference",
    summary: "All Commands & Flags",
    description: "Explore Spool's CLI commands, agent slash commands, flags, and build commands interactively.",
    toc: [
      { id: "cmd-builder", label: "Interactive Command Builder" },
      { id: "cmd-init", label: "spool init & Agent Modes" },
      { id: "cmd-lifecycle", label: "Runtime Lifecycle" },
      { id: "cmd-observability", label: "Observability & Tunnels" },
      { id: "cmd-env", label: "Environment & Explain" },
      { id: "cmd-maintenance", label: "Maintenance & Cleanup" }
    ]
  },
  {
    id: "architecture",
    title: "Architecture & Detection Engines",
    shortTitle: "Architecture & Engines",
    summary: "Multi-Language & Infra",
    description: "Inside Spool's single-boundary package architecture, Node/Python/Go/Rust scanner, and managed-cloud suppression.",
    toc: [
      { id: "arch-pipeline", label: "8-Stage Onboarding Pipeline" },
      { id: "detector-engine", label: "Multi-Language Detection" },
      { id: "infra-inference", label: "Infrastructure Inference" },
      { id: "env-intelligence", label: "Agent-First Architecture" }
    ]
  },
  {
    id: "healer",
    title: "Closed-Loop Healer & SafeFS",
    shortTitle: "Healer & SafeFS",
    summary: "Repairs, Provenance & Jail",
    description: "How Spool runs deterministic rules first, guards LLM repairs with strict invariants, logs SHA-256 provenance, and jails filesystem access.",
    toc: [
      { id: "healer-loop", label: "Closed-Loop Repair Flow" },
      { id: "root-cause-ranking", label: "Repair Invariants" },
      { id: "safefs-security", label: "safefs.Jail Boundaries" },
      { id: "persistent-state", label: "State Layout (~/.spool/)" }
    ]
  }
];
