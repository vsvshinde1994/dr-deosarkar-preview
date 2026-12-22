import { useState } from "react";
import {
  GROUPED_EXPERIENCE,
  LEADERSHIP_CARDS,
  OTHER_EXPERIENCES,
  type StandaloneExperience,
} from "../data/profile";

type ExperienceView = "timeline" | "cards";

function DiamondIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
      <path d="M2 9h20" />
      <path d="M12 21L8 9l4-6 4 6-4 12z" />
    </svg>
  );
}

function OrgLogo({ item }: { item: StandaloneExperience }) {
  if (item.logoType === "blue") {
    return (
      <div className="exp-logo exp-logo-blue" aria-hidden="true">
        {item.logoText}
      </div>
    );
  }
  if (item.logoType === "crest") {
    return (
      <div className="exp-logo exp-logo-crest" aria-hidden="true">
        {item.logoText}
      </div>
    );
  }
  return <div className="exp-logo exp-logo-geo" aria-hidden="true" />;
}

export function ExperienceSection() {
  const [view, setView] = useState<ExperienceView>("timeline");

  return (
    <section className="panel-section" id="experience">
      <div className="sec-head">
        <div>
          <div className="eyebrow">01 / Experience &amp; Governance</div>
          <h2 className="sec-title">Experience</h2>
        </div>

        <div
          className="variant-toggle"
          role="tablist"
          aria-label="Experience view variant"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "timeline"}
            className={`variant-btn${view === "timeline" ? " active" : ""}`}
            onClick={() => setView("timeline")}
          >
            Timeline View
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "cards"}
            className={`variant-btn${view === "cards" ? " active" : ""}`}
            onClick={() => setView("cards")}
          >
            Cards View
          </button>
        </div>
      </div>

      {view === "timeline" ? (
        <div className="exp-sheet">
          {/* Two-column compact split: DBATU grouped timeline | Other appointments */}
          <div className="exp-two-col">
            <div className="exp-col-primary">
              <div className="exp-row">
                <div className="exp-logo exp-logo-crest" aria-hidden="true">
                  {GROUPED_EXPERIENCE.logoText}
                </div>
                <div>
                  <div className="exp-org-title">
                    {GROUPED_EXPERIENCE.organization}
                  </div>
                  <div className="exp-org-meta">
                    {GROUPED_EXPERIENCE.duration}
                  </div>
                </div>
              </div>

              <div className="exp-timeline">
                {GROUPED_EXPERIENCE.roles.map((role) => (
                  <div className="exp-role-row" key={role.title}>
                    <div className="exp-rail" aria-hidden="true">
                      <span className="exp-dot" />
                    </div>
                    <div>
                      <div className="exp-role-head">
                        <div className="exp-role-title">{role.title}</div>
                        {role.badge && (
                          <span className="exp-present-badge">{role.badge}</span>
                        )}
                      </div>
                      {role.employment && (
                        <div className="exp-sub">{role.employment}</div>
                      )}
                      <div className="exp-meta">{role.period}</div>
                      {role.location && (
                        <div className="exp-meta">{role.location}</div>
                      )}
                      {role.skill && (
                        <div className="exp-skill">
                          <DiamondIcon />
                          <span>{role.skill}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="exp-col-secondary">
              {OTHER_EXPERIENCES.map((item) => (
                <div className="exp-side-item" key={item.orgTitle}>
                  <div className="exp-row">
                    <OrgLogo item={item} />
                    <div>
                      <div className="exp-role-head">
                        <div className="exp-role-title">{item.orgTitle}</div>
                        {item.badge && (
                          <span className="exp-present-badge">{item.badge}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className="exp-sub">{item.subtitle}</div>
                      )}
                      {item.period && (
                        <div className="exp-meta">{item.period}</div>
                      )}
                      {item.description && (
                        <p className="exp-desc">{item.description}</p>
                      )}
                      {item.skill && (
                        <div className="exp-skill">
                          <DiamondIcon />
                          <span>{item.skill}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid-3">
          {LEADERSHIP_CARDS.map((card) => (
            <article className="card" key={card.title}>
              <div className="card-kicker">{card.kicker}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
