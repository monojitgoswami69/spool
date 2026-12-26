"use client";

import React, { useState, useEffect, useRef } from "react";

const TERMINAL_STEPS = [
  {
    step: 0,
    text: `<span class="t-prompt">$</span> <span class="t-cmd">spool init https://github.com/acme/app</span>\n`,
    delay: 400
  },
  {
    step: 1,
    text: `<span class="t-step">[1/8] Resolving repository source</span>   <span class="t-success">cloned shallow (depth=1)</span>\n`,
    delay: 500
  },
  {
    step: 2,
    text: `<span class="t-step">[2/8] Scanning services</span>               <span class="t-success">web(nextjs), api(fastapi)</span>\n`,
    delay: 550
  },
  {
    step: 3,
    text: `<span class="t-step">[3/8] Discovering env vars</span>            <span class="t-success">8 variable(s) (3 from repo .env)</span>\n`,
    delay: 400
  },
  {
    step: 4,
    text: `<span class="t-step">[4/8] Inferring infrastructure</span>        <span class="t-success">postgres:16-alpine, redis:7-alpine</span>\n`,
    delay: 450
  },
  {
    step: 5,
    text: `<span class="t-step">[5/8] Generating manifests</span>            <span class="t-success">Dockerfile.web, Dockerfile.api + compose</span>\n`,
    delay: 500
  },
  {
    step: 6,
    text: `<span class="t-step">[6/8] Writing environment &amp; state</span>     <span class="t-success">~/.spool/projects/app/spool.lock.json</span>\n`,
    delay: 400
  },
  {
    step: 7,
    text: `<span class="t-step">[7/8] Building &amp; verifying stack</span>      <span class="t-agent">streaming BuildKit output...</span>\n` +
          `<span class="t-warn">  ↳ Attempt 1: api runtime exited (module 'main' has no attribute 'app')</span>\n` +
          `<span class="t-agent">  ↳ Healer [1/3]: patching Dockerfile.api (main:app → main:application)</span>\n` +
          `<span class="t-success">  ↳ Provenance recorded in repairs.json (SHA-256)</span>\n`,
    delay: 1100
  },
  {
    step: 8,
    text: `<span class="t-step">[8/8] Stack healthy in 41.2s</span>\n\n` +
          `  <span class="t-dim">live endpoints</span>\n` +
          `  <span class="t-dim">web</span>   <span class="t-url">http://localhost:3001</span>  <span class="t-success">(healthy)</span>\n` +
          `  <span class="t-dim">api</span>   <span class="t-url">http://localhost:8000</span>  <span class="t-success">(healthy)</span>\n` +
          `\n<span class="t-prompt">$</span> <span class="t-cursor"></span>`,
    delay: 600
  }
];

export function TerminalSimulator() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [terminalHtml, setTerminalHtml] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const startReplay = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setTerminalHtml("");
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const togglePause = () => {
    setIsPlaying((prev) => !prev);
  };

  useEffect(() => {
    if (!isPlaying) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      return;
    }

    if (currentIndex >= TERMINAL_STEPS.length) return;

    const currentStep = TERMINAL_STEPS[currentIndex];

    timeoutRef.current = setTimeout(() => {
      setTerminalHtml((prev) => {
        const stripped = prev.replace('<span class="t-cursor"></span>', "");
        return stripped + currentStep.text;
      });
      setCurrentIndex((prev) => prev + 1);
    }, currentStep.delay);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, isPlaying]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [terminalHtml]);

  const total = TERMINAL_STEPS.length - 1;
  const progress = Math.min(100, Math.round((currentIndex / total) * 100));
  const stageNum = Math.min(8, currentIndex);

  return (
    <div className="terminal-window" style={{ maxWidth: "960px", margin: "2rem auto 0" }}>
      <div className="terminal-header">
        <div className="terminal-controls">
          <span className="terminal-dot dot-red"></span>
          <span className="terminal-dot dot-yellow"></span>
          <span className="terminal-dot dot-green"></span>
        </div>
        <div className="terminal-title">
          <span>spool-session: acme/app (interactive replay)</span>
        </div>
        <div className="terminal-actions">
          <button className="terminal-btn" onClick={togglePause}>
            {isPlaying ? "⏸ Pause" : "▶ Resume"}
          </button>
          <button className="terminal-btn" onClick={startReplay}>
            ↻ Restart
          </button>
        </div>
      </div>

      <div
        className="terminal-body"
        ref={bodyRef}
        dangerouslySetInnerHTML={{ __html: terminalHtml }}
        aria-live="polite"
      />

      <div className="terminal-scrubber">
        <div className="progress-track">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="step-indicator">Stage: {stageNum} / 8</span>
      </div>
    </div>
  );
}
