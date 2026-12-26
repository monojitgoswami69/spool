"use client";

import React from "react";

const PIPELINE_STAGES = [
  {
    id: 1,
    title: "Resolving Repository Source",
    desc: "Shallow clone of GitHub URLs (with GIT_CONFIG_* PAT isolation) or direct local directory ingestion."
  },
  {
    id: 2,
    title: "Scanning Services",
    desc: "Detects Node/TS monorepos, Python, Go, Rust, Dockerfile-only repos, and static sites plus README/Makefile intel."
  },
  {
    id: 3,
    title: "Discovering Environment Variables",
    desc: "Parses source code, dotenv templates, and Pydantic settings; imports repo .env and masks secrets (0600)."
  },
  {
    id: 4,
    title: "Inferring Infrastructure",
    desc: "Infers Postgres, Redis, MySQL, Mongo, Kafka, MinIO, RabbitMQ, and Elasticsearch while suppressing managed clouds."
  },
  {
    id: 5,
    title: "Generating Manifests",
    desc: "Creates multi-stage Dockerfiles (reusing viable existing ones), portable compose, and managed .dockerignore blocks."
  },
  {
    id: 6,
    title: "Writing Environment & State",
    desc: "Allocates conflict-free host ports, persists atomic 0600 state to ~/.spool/projects/<id>/, and validates compose."
  },
  {
    id: 7,
    title: "Building & Verifying Stack",
    desc: "Streams live BuildKit progress, runs deterministic + LLM repair on failures, and rolls back unfixable patches."
  },
  {
    id: 8,
    title: "Stack Healthy",
    desc: "Waits for container health checks and HTTP readiness probes; only running services advertise live endpoints."
  }
];

export function PipelineVisualizer() {
  return (
    <div className="pipeline-wrapper">
      <div className="pipeline-steps">
        {PIPELINE_STAGES.map((stage) => (
          <div
            key={stage.id}
            className="pipeline-step-card"
          >
            <span className="step-card-num">{stage.id}</span>
            <div className="step-card-title">{stage.title}</div>
            <div className="step-card-desc">{stage.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
