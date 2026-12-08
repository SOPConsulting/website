import Image from "next/image";
import type { Project } from "@/content/projects";
import { PendingElevation } from "./Graphics";
import ReviewNote from "./ReviewNote";

function StatusTag({ p }: { p: Project }) {
  return <span className={`tag ${p.phase === "Completed" ? "done" : "live"}`}>{p.status}</span>;
}

function Facts({ p, withScope = true }: { p: Project; withScope?: boolean }) {
  return (
    <dl className="facts">
      {withScope && (
        <>
          <dt>SOP role</dt>
          <dd>{p.scope}</dd>
        </>
      )}
      {p.area && (
        <>
          <dt>Area</dt>
          <dd>{p.area}</dd>
        </>
      )}
      {p.owner && (
        <>
          <dt>Owner</dt>
          <dd>{p.owner}</dd>
        </>
      )}
      {p.architect && (
        <>
          <dt>Architect</dt>
          <dd>{p.architect}</dd>
        </>
      )}
      {p.interiorDesigner && (
        <>
          <dt>Interiors</dt>
          <dd>{p.interiorDesigner}</dd>
        </>
      )}
    </dl>
  );
}

export function FeatureCard({ p, priority = false }: { p: Project; priority?: boolean }) {
  return (
    <article className="feature-card">
      <div className={`media ${p.image?.kind === "drawing" ? "drawing" : ""}`}>
        {p.image ? (
          <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 900px) 50vw, 100vw" priority={priority} />
        ) : (
          <PendingElevation />
        )}
      </div>
      <div className="body">
        <div className="tag-row">
          <StatusTag p={p} />
          <span className="tag">{p.engagement}</span>
        </div>
        <div>
          <h3>{p.name}</h3>
          <div className="loc">{p.location}</div>
        </div>
        {p.description && <p>{p.description}</p>}
        <Facts p={p} />
        <ReviewNote items={p.review} />
      </div>
    </article>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="project-card">
      <div className="media">
        {p.group && <span className="tag group-label">{p.group}</span>}
        {p.image ? (
          <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1040px) 33vw, (min-width: 640px) 50vw, 100vw" />
        ) : (
          <PendingElevation />
        )}
      </div>
      <div className="body">
        <div className="tag-row" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <StatusTag p={p} />
        </div>
        <div>
          <h3>{p.name}</h3>
          <div className="loc">{p.location}</div>
        </div>
        <div className="scope">
          <strong style={{ color: "var(--text)", fontWeight: 500 }}>SOP role: </strong>
          {p.scope}
        </div>
        {(p.owner || p.architect || p.interiorDesigner || p.area) && (
          <details>
            <summary>Project team</summary>
            <Facts p={p} withScope={false} />
          </details>
        )}
        <ReviewNote items={p.review} />
      </div>
    </article>
  );
}
