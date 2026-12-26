import React from "react";
import { CodeBlock } from "@/components/CodeBlock";

export function DocsConfiguration() {
  return (
    <div>
      <section id="setup-wizard">
        <h2>Interactive Setup &amp; Config Panels</h2>
        <p>
          Run <code>spool setup</code> for a guided provider/model/key/GitHub wizard with live LLM verification, or run <code>spool config</code> for the interactive terminal config panel. Scripted updates work via <code>spool config set &lt;key&gt; &lt;value&gt;</code>.
        </p>

        <CodeBlock
          code={`# Interactive setup wizard with live LLM check\nspool setup\n\n# Interactive config panel\nspool config\n\n# Non-interactive override\nspool config set provider gemini`}
          headerTitle="spool setup & spool config"
        />
      </section>

      <section id="config-schema" style={{ marginTop: "3rem" }}>
        <h2>Precedence &amp; Config File Schema</h2>
        <p>Spool resolves credentials in strict order of precedence:</p>
        <ol>
          <li>OS environment variables</li>
          <li>Dotenv files (<code>~/.spool/.env</code>, <code>$SPOOL_ENV_FILE</code>, <code>./.env</code>)</li>
          <li><code>~/.spool/config.json</code> (permissions <code>0600</code>)</li>
        </ol>
        <CodeBlock
          code={`{\n  "llm_provider": "gemini",\n  "llm_model": "gemini-3.5-flash-lite",\n  "llm_api_key": "...",\n  "llm_base_url": "",\n  "github_pat": "..."\n}`}
          headerTitle="~/.spool/config.json"
        />
      </section>

      <section id="llm-providers" style={{ marginTop: "3rem" }}>
        <h2>Supported LLM Providers (Zero SDKs)</h2>
        <p>All providers use plain Go <code>net/http</code> with native tool calling:</p>
        <div className="grid grid-2" style={{ gap: "1rem" }}>
          <div className="card card-static" style={{ padding: "1.25rem" }}>
            <div className="badge badge-yellow" style={{ marginBottom: "0.5rem" }}>Google Gemini</div>
            <p style={{ fontSize: "0.9rem", margin: 0 }}>Key: <code>GEMINI_API_KEY</code> · Default: <code>gemini-3.5-flash-lite</code></p>
          </div>
          <div className="card card-static" style={{ padding: "1.25rem" }}>
            <div className="badge badge-green" style={{ marginBottom: "0.5rem" }}>Anthropic Claude</div>
            <p style={{ fontSize: "0.9rem", margin: 0 }}>Key: <code>ANTHROPIC_API_KEY</code> · Default: <code>claude-3-5-sonnet-20241022</code></p>
          </div>
          <div className="card card-static" style={{ padding: "1.25rem" }}>
            <div className="badge badge-purple" style={{ marginBottom: "0.5rem" }}>OpenAI</div>
            <p style={{ fontSize: "0.9rem", margin: 0 }}>Key: <code>OPENAI_API_KEY</code> · Default: <code>gpt-4o-mini</code></p>
          </div>
          <div className="card card-static" style={{ padding: "1.25rem" }}>
            <div className="badge badge-cyan" style={{ marginBottom: "0.5rem" }}>Groq</div>
            <p style={{ fontSize: "0.9rem", margin: 0 }}>Key: <code>GROQ_API_KEY</code> · Default: <code>llama-3.3-70b-versatile</code></p>
          </div>
          <div className="card card-static" style={{ padding: "1.25rem", gridColumn: "span 2" }}>
            <div className="badge badge-pink" style={{ marginBottom: "0.5rem" }}>Ollama (Local &amp; Offline)</div>
            <p style={{ fontSize: "0.9rem", margin: 0 }}>Override endpoint via <code>SPOOL_LLM_BASE_URL</code>. Default model: <code>llama3.1</code>. No API key required.</p>
          </div>
        </div>
        <p style={{ fontSize: "0.9rem", marginTop: "1rem", color: "var(--text-muted)" }}>
          Generic fallbacks <code>SPOOL_LLM_API_KEY</code> / <code>LLM_API_KEY</code> are also supported, and <code>SPOOL_HOME</code> overrides the <code>~/.spool</code> state root.
        </p>
      </section>

      <section id="github-pat" style={{ marginTop: "3rem" }}>
        <h2>GitHub PAT Security</h2>
        <p>
          Private repo tokens from <code>GITHUB_PAT</code>, <code>GH_TOKEN</code>, or <code>config.json</code> are injected via <code>GIT_CONFIG_*</code> environment variables:
        </p>
        <ul>
          <li><strong>Never in argv</strong>: Tokens never appear in process listings or command lines.</li>
          <li><strong>Never persisted in clones</strong>: Cloned <code>.git/config</code> remains credential-free.</li>
          <li><strong>Scrubbed errors</strong>: Both raw and base64-encoded tokens are stripped from git error output.</li>
        </ul>
      </section>
    </div>
  );
}
