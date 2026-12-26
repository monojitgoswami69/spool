import React from "react";
import { CodeBlock } from "@/components/CodeBlock";

export function DocsInstallation() {
  return (
    <div>
      <section id="install-script">
        <h2>Option 1: One-Line Shell Script (<code>install.sh</code>)</h2>
        <p>
          Spool&apos;s <code>install.sh</code> clones the repository shallowly, compiles a stripped binary using your local Go 1.27+ toolchain with version/build-time metadata, and installs it to <code>~/.local/bin/spool</code> (or custom <code>BIN_DIR</code>).
        </p>

        <CodeBlock
          code="curl -sSfL https://raw.githubusercontent.com/monojitgoswami69/spool/main/install.sh | sh"
          headerTitle="One-Line Install Command"
        />

        <h3>What <code>install.sh</code> Does:</h3>
        <ol>
          <li>Checks that <code>go</code> (1.27+) and <code>git</code> are available on <code>PATH</code>.</li>
          <li>Shallow-clones <code>https://github.com/monojitgoswami69/spool.git</code> into a temporary directory.</li>
          <li>Builds with <code>go build -trimpath -ldflags</code> injecting version (<code>v0.4.1</code>) and UTC build time.</li>
          <li>Installs the executable to <code>${"{BIN_DIR:-$HOME/.local/bin}"}/spool</code> and reminds you if it is not yet in <code>PATH</code>.</li>
        </ol>
      </section>

      <section id="install-releases" style={{ marginTop: "3rem" }}>
        <h2>Option 2: Pre-Built Release Binaries</h2>
        <p>
          Tagged releases (<code>v*</code>) are built via GoReleaser for Linux, macOS, and Windows on <code>amd64</code> and <code>arm64</code> with <code>CGO_ENABLED=0</code> and checksums. Download them from{" "}
          <a href="https://github.com/monojitgoswami69/spool/releases" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 700 }}>
            GitHub Releases
          </a>.
        </p>

        <div className="cmd-table-wrapper">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Architecture</th>
                <th>Format</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>macOS (Apple Silicon / Intel)</td>
                <td><code>arm64</code>, <code>amd64</code></td>
                <td><code>.tar.gz</code></td>
              </tr>
              <tr>
                <td>Linux</td>
                <td><code>amd64</code>, <code>arm64</code></td>
                <td><code>.tar.gz</code></td>
              </tr>
              <tr>
                <td>Windows</td>
                <td><code>amd64</code>, <code>arm64</code></td>
                <td><code>.zip</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="build-from-source" style={{ marginTop: "3rem" }}>
        <h2>Option 3: Clone &amp; Build from Source</h2>
        <p>Clone directly from GitHub and build with the included <code>Makefile</code> or <code>./install.sh</code>:</p>

        <CodeBlock
          code={`git clone https://github.com/monojitgoswami69/spool.git\ncd spool\nmake install          # installs to $(go env GOPATH)/bin\n# or\nmake build            # produces ./spool\n# or\n./install.sh          # builds and installs to ~/.local/bin\n\nspool --version`}
          headerTitle="Build from Source"
        />
      </section>

      <section id="makefile-targets" style={{ marginTop: "2.5rem" }}>
        <h2>Makefile Targets</h2>
        <CodeBlock
          code={`make build        # Build ./spool binary\nmake check        # gofmt check + go vet + tests + race detector\nmake e2e          # No-Docker init + update + onboard E2E tests\nmake heal-proof   # Live LLM repair proof (runtime + build fixtures)\nmake install      # Install into GOBIN\nmake clean        # Remove spool binary, dist/, and bin/`}
          headerTitle="Makefile Targets"
        />
      </section>
    </div>
  );
}
