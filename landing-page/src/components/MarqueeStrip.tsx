import React from "react";

export function FrameworkMarquee() {
  const frameworks = [
    "Next.js / Nuxt / Remix / SvelteKit",
    "Vite / CRA / Astro",
    "NestJS / Express / Fastify / Koa",
    "FastAPI / Django / Flask",
    "Go Modules",
    "Rust Crates",
    "Dockerfile-only & Static Sites"
  ];

  return (
    <div className="marquee-container" aria-label="Supported Frameworks ticker">
      <div className="marquee-track">
        {frameworks.map((fw, i) => (
          <React.Fragment key={i}>
            <div className="marquee-item">
              <span className="marquee-badge">{fw}</span>
            </div>
            <span className="marquee-separator">✦</span>
          </React.Fragment>
        ))}
      </div>
      <div className="marquee-track" aria-hidden="true">
        {frameworks.map((fw, i) => (
          <React.Fragment key={`dup-${i}`}>
            <div className="marquee-item">
              <span className="marquee-badge">{fw}</span>
            </div>
            <span className="marquee-separator">✦</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export function InfraMarquee() {
  const services = [
    "🐘 Postgres (:5432)",
    "⚡ Redis (:6379)",
    "🐬 MySQL (:3306)",
    "🍃 MongoDB (:27017)",
    "📨 Kafka KRaft (:9092)",
    "🪣 MinIO (:9000)",
    "🐇 RabbitMQ (:5672)",
    "🔍 Elasticsearch (:9200)"
  ];

  return (
    <div className="marquee-container marquee-container-alt" aria-label="Inferred Infrastructure ticker">
      <div className="marquee-track">
        {services.map((srv, i) => (
          <React.Fragment key={i}>
            <div className="marquee-item">
              <span className="marquee-badge">{srv}</span>
            </div>
            <span className="marquee-separator">✦</span>
          </React.Fragment>
        ))}
      </div>
      <div className="marquee-track" aria-hidden="true">
        {services.map((srv, i) => (
          <React.Fragment key={`dup-${i}`}>
            <div className="marquee-item">
              <span className="marquee-badge">{srv}</span>
            </div>
            <span className="marquee-separator">✦</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
