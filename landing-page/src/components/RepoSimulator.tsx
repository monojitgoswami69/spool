"use client";

import React, { useState } from "react";
import { CodeBlock } from "./CodeBlock";

interface PresetData {
  url: string;
  name: string;
  frameworks: string[];
  infra: string[];
  healStory: string;
  composePreview: string;
}

const REPO_PRESETS: Record<string, PresetData> = {
  "fastapi-postgres": {
    url: "https://github.com/tiangolo/full-stack-fastapi-template",
    name: "full-stack-fastapi",
    frameworks: ["FastAPI (Python, uv/poetry)", "Vite / React (Node 22)"],
    infra: ["Postgres (:5432 -> 5439)", "Redis (:6379 -> 6381)"],
    healStory: "Dynamic host ports keep Postgres/Redis conflict-free while in-network URLs stay on standard ports.",
    composePreview: `services:
  frontend:
    build:
      context: ../../repos/full-stack-fastapi
      dockerfile: ../../projects/full-stack-fastapi/Dockerfile.frontend
    ports:
      - "3001:80"
    depends_on:
      backend:
        condition: service_healthy

  backend:
    build:
      context: ../../repos/full-stack-fastapi
      dockerfile: ../../projects/full-stack-fastapi/Dockerfile.backend
    ports:
      - "8000:8000"
    env_file:
      - .env
    depends_on:
      postgres:
        condition: service_healthy

  postgres:
    image: postgres:16-alpine
    ports:
      - "5439:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]`
  },
  "go-rust": {
    url: "https://github.com/acme/polyglot-api",
    name: "polyglot-api",
    frameworks: ["Go Module (net/http)", "Rust Crate (cargo)"],
    infra: ["Kafka KRaft (:9092)", "MinIO (:9000)"],
    healStory: "Multi-stage Go & Rust builds with curl health probes and automatic port reconciliation.",
    composePreview: `services:
  gateway:
    build:
      context: ../../repos/polyglot-api
      dockerfile: ../../projects/polyglot-api/Dockerfile.gateway
    ports:
      - "8080:8080"
    env_file:
      - .env
    depends_on:
      kafka:
        condition: service_healthy

  worker:
    build:
      context: ../../repos/polyglot-api
      dockerfile: ../../projects/polyglot-api/Dockerfile.worker
    env_file:
      - .env`
  },
  "nextjs-managed": {
    url: "https://github.com/acme/next-neon-app",
    name: "next-neon-app",
    frameworks: ["Next.js (Node 22, pnpm workspace)"],
    infra: ["Neon Postgres (external — local suppressed)"],
    healStory: "Detected managed cloud database URL; skipped local Postgres container and wired env cleanly.",
    composePreview: `services:
  web:
    build:
      context: ../../repos/next-neon-app
      dockerfile: ../../projects/next-neon-app/Dockerfile.web
    ports:
      - "3000:3000"
    env_file:
      - .env
    healthcheck:
      test: ["CMD", "curl", "-fsS", "http://localhost:3000/"]`
  }
};

export function RepoSimulator() {
  const [activeKey, setActiveKey] = useState("fastapi-postgres");
  const [inputUrl, setInputUrl] = useState(REPO_PRESETS["fastapi-postgres"].url);
  const currentData = REPO_PRESETS[activeKey] || REPO_PRESETS["fastapi-postgres"];

  const handleSimulate = () => {
    const val = inputUrl.toLowerCase();
    if (val.includes("next") || val.includes("neon")) {
      setActiveKey("nextjs-managed");
    } else if (val.includes("go") || val.includes("rust") || val.includes("polyglot")) {
      setActiveKey("go-rust");
    } else {
      setActiveKey("fastapi-postgres");
    }
  };

  const handleSelectPreset = (key: string) => {
    setActiveKey(key);
    setInputUrl(REPO_PRESETS[key].url);
  };

  return (
    <div className="repo-sandbox">
      <div className="repo-presets">
        <span style={{ fontWeight: 800, fontSize: "0.85rem", textTransform: "uppercase" }}>Presets:</span>
        <button
          className={`preset-chip ${activeKey === "fastapi-postgres" ? "active" : ""}`}
          onClick={() => handleSelectPreset("fastapi-postgres")}
        >
          FastAPI + Postgres + Vite
        </button>
        <button
          className={`preset-chip ${activeKey === "go-rust" ? "active" : ""}`}
          onClick={() => handleSelectPreset("go-rust")}
        >
          Go + Rust + Kafka + MinIO
        </button>
        <button
          className={`preset-chip ${activeKey === "nextjs-managed" ? "active" : ""}`}
          onClick={() => handleSelectPreset("nextjs-managed")}
        >
          Next.js + Managed Neon
        </button>
      </div>

      <div className="repo-input-group">
        <input
          type="text"
          className="repo-input"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          placeholder="Enter any GitHub repo URL..."
        />
        <button className="btn btn-primary repo-inspect-btn" onClick={handleSimulate}>
          Simulate Spool
        </button>
      </div>

      <div className="repo-sandbox-grid">
        <div className="card card-static" style={{ backgroundColor: "var(--bg-alt)", margin: 0, height: "100%" }}>
          <h4 style={{ marginBottom: "0.75rem" }}>Detected Stack &amp; Inference</h4>
          <div style={{ marginBottom: "1rem" }}>
            <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.35rem" }}>
              DEPLOYABLE SERVICES:
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {currentData.frameworks.map((f, i) => (
                <span key={i} className="badge badge-green">
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.35rem" }}>
              INFERRED BACKING SERVICES:
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {currentData.infra.map((inf, i) => (
                <span key={i} className="badge badge-purple">
                  {inf}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "auto" }}>
            <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.35rem" }}>
              SPOOL NOTE:
            </div>
            <p style={{ fontSize: "0.92rem", fontWeight: 600, color: "#000", margin: 0 }}>
              {currentData.healStory}
            </p>
          </div>
        </div>

        <CodeBlock
          code={currentData.composePreview}
          headerTitle="GENERATED docker-compose.yml"
          className="m-0"
        />
      </div>
    </div>
  );
}
