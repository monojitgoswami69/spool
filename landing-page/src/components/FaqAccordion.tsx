"use client";

import React, { useState } from "react";

interface FaqItem {
  q: string;
  a: React.ReactNode;
}

const FAQS: FaqItem[] = [
  {
    q: "Do I need an LLM API key to use Spool?",
    a: (
      <>
        <strong>No.</strong> You can run Spool in deterministic mode using <code>--no-agent</code> (<code>spool init &lt;url&gt; --no-agent</code>), or point it at a local <strong>Ollama</strong> server with <code>spool setup</code>. Cloud keys (Gemini, OpenAI, Anthropic, Groq) are only needed for LLM-assisted repairs and open-ended chat queries.
      </>
    )
  },
  {
    q: "How does Spool handle private GitHub repositories?",
    a: (
      <>
        Set <code>GITHUB_PAT</code> / <code>GH_TOKEN</code> or configure it in <code>spool setup</code>. Spool passes the token through <code>GIT_CONFIG_*</code> environment variables — <strong>never</strong> in argv or <code>.git/config</code> — and scrubs both raw and base64 forms from error output.
      </>
    )
  },
  {
    q: "Can the AI healer modify my repository source code?",
    a: (
      <>
        <strong>Never.</strong> The healer can only write generated <code>Dockerfile.*</code>, <code>docker-compose.yml</code>, and <code>.dockerignore</code> files inside <code>~/.spool/projects/&lt;id&gt;/</code>. All agent reads go through <code>safefs.Jail</code>, and patches are validated against invariants (no disabling type checks, removing healthchecks, or <code>CMD sleep</code>).
      </>
    )
  },
  {
    q: "What happens if a repository fails to build or pass health checks?",
    a: (
      <>
        Spool caps repair attempts (default <code>3</code>, configurable via <code>spool heal --tries N</code>), rolls back unfixable LLM patches, persists <code>last-failure.log</code> for diagnosis (<code>spool ask &quot;why did it fail?&quot;</code>), and never prints live URLs for stopped containers.
      </>
    )
  },
  {
    q: "Where does Spool store state and chats?",
    a: (
      <>
        Everything lives under <code>~/.spool/</code> (overridable via <code>SPOOL_HOME</code>): <code>config.json</code> (0600), shallow clones under <code>repos/</code>, persisted web chats under <code>chats/</code>, and per-project locks, <code>.env</code>, overrides, and <code>repairs.json</code> under <code>projects/&lt;id&gt;/</code>. Remove any project cleanly with <code>spool nuke &lt;project&gt;</code>.
      </>
    )
  }
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {FAQS.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className={`accordion-item ${isOpen ? "active" : ""}`}>
            <button
              className="accordion-header"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
            >
              <span>{faq.q}</span>
              <span className="accordion-icon" aria-hidden="true"></span>
            </button>
            <div className="accordion-body">
              <div className="accordion-content">{faq.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
