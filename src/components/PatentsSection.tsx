import { PATENTS } from "../data/profile";

export function PatentsSection() {
  return (
    <section className="panel-section" id="patents">
      <div className="sec-head compact-head">
        <div>
          <div className="eyebrow">02 / Patents &amp; Research Excellence</div>
          <h2 className="sec-title">Granted Patents &amp; Scholarship</h2>
        </div>
      </div>

      <div className="grid-3">
        {PATENTS.map((patent) => (
          <article className="card" key={patent.title}>
            <div className="card-kicker">{patent.kicker}</div>
            <h3>{patent.title}</h3>
            <p>{patent.description}</p>
            <div className="tag-row">
              {patent.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
