import { AWARDS, GRANTS } from "../data/profile";

export function GrantsAwardsSection() {
  return (
    <section className="panel-section" id="grants">
      <div className="sec-head compact-head">
        <div>
          <div className="eyebrow">03 / Grants, MoUs &amp; Recognition</div>
          <h2 className="sec-title">Funding Impact &amp; Honours</h2>
        </div>
      </div>

      <div className="grid-2">
        <article className="card">
          <div className="card-kicker">Major Research &amp; TEQIP Grants</div>
          <ul>
            {GRANTS.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> — {item.text}
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <div className="card-kicker">
            Selected Awards &amp; Global Recognition
          </div>
          <ul>
            {AWARDS.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> — {item.text}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
