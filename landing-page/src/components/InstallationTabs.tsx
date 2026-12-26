"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CodeBlock } from "./CodeBlock";

export function InstallationTabs() {
  const [activeTab, setActiveTab] = useState<"curl" | "github" | "source">("curl");

  return (
    <div className="tabs-container">
      <div className="tabs-nav">
        <button
          className={`tab-btn ${activeTab === "curl" ? "active active-yellow" : ""}`}
          onClick={() => setActiveTab("curl")}
        >
          One-Line Script (Recommended)
        </button>
        <button
          className={`tab-btn ${activeTab === "github" ? "active active-green" : ""}`}
          onClick={() => setActiveTab("github")}
        >
          GitHub Releases
        </button>
        <button
          className={`tab-btn ${activeTab === "source" ? "active active-purple" : ""}`}
          onClick={() => setActiveTab("source")}
        >
          Build from Source
        </button>
      </div>

      {activeTab === "curl" && (
        <div className="tab-pane active" id="tab-curl">
          <h3 style={{ marginBottom: "0.75rem" }}>One-Line Source Installer</h3>
          <p>
            Installs Spool using your local Go 1.27+ toolchain and places the binary in <code>~/.local/bin/spool</code>:
          </p>

          <CodeBlock
            code="curl -sSfL https://raw.githubusercontent.com/monojitgoswami69/spool/main/install.sh | sh"
            headerTitle="Shell Installer"
          />

          <div className="callout callout-tip">
            <div className="callout-header">💡 Shell Configuration</div>
            <p style={{ margin: 0, fontSize: "0.95rem" }}>
              If <code>~/.local/bin</code> is not in your PATH, add <code>export PATH=&quot;$HOME/.local/bin:$PATH&quot;</code> to your <code>~/.zshrc</code> or <code>~/.bashrc</code>.
            </p>
          </div>
        </div>
      )}

      {activeTab === "github" && (
        <div className="tab-pane active" id="tab-github">
          <h3 style={{ marginBottom: "0.75rem" }}>Pre-Built Release Binaries</h3>
          <p>Tagged releases (<code>v*</code>) are built with GoReleaser for Linux, macOS, and Windows on amd64 and arm64:</p>
          <ul style={{ margin: "1rem 0 1.5rem 1.5rem", fontFamily: "var(--font-mono)", fontSize: "0.95rem" }}>
            <li>
              <a href="https://github.com/monojitgoswami69/spool/releases" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 700 }}>
                spool_Darwin_arm64.tar.gz
              </a> (Apple Silicon)
            </li>
            <li>
              <a href="https://github.com/monojitgoswami69/spool/releases" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 700 }}>
                spool_Darwin_x86_64.tar.gz
              </a> (macOS Intel)
            </li>
            <li>
              <a href="https://github.com/monojitgoswami69/spool/releases" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 700 }}>
                spool_Linux_x86_64.tar.gz
              </a> (Linux amd64)
            </li>
            <li>
              <a href="https://github.com/monojitgoswami69/spool/releases" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 700 }}>
                spool_Linux_arm64.tar.gz
              </a> (Linux arm64)
            </li>
            <li>
              <a href="https://github.com/monojitgoswami69/spool/releases" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 700 }}>
                spool_Windows_x86_64.zip
              </a> (Windows amd64)
            </li>
          </ul>
        </div>
      )}

      {activeTab === "source" && (
        <div className="tab-pane active" id="tab-source">
          <h3 style={{ marginBottom: "0.75rem" }}>Compile from Source with Go</h3>
          <p>Requires Go 1.27+ and Docker with Compose v2:</p>
          <CodeBlock
            code={`git clone https://github.com/monojitgoswami69/spool.git\ncd spool\nmake install          # installs to $(go env GOPATH)/bin\n# or\nmake build            # produces ./spool\n# or\n./install.sh          # builds and installs to ~/.local/bin`}
            headerTitle="Build from source"
          />
          <p style={{ fontSize: "0.95rem" }}>
            Check out the{" "}
            <Link href="/docs#getting-started" style={{ fontWeight: 700, textDecoration: "underline" }}>
              Getting Started Guide →
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
