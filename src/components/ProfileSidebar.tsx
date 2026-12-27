import { PROFILE, STATS } from "../data/profile";

export function ProfileSidebar() {
  const portraitSrc = `${import.meta.env.BASE_URL}profile.png`;

  return (
    <aside className="sidebar" aria-label="Profile summary">
      <div className="sidebar-card">
        <div className="portrait-wrap">
          <img
            src={portraitSrc}
            alt={PROFILE.name}
            width={200}
            height={200}
            className="portrait-img"
          />
        </div>

        <div className="eyebrow sidebar-eyebrow">{PROFILE.eyebrow}</div>
        <h1 className="sidebar-name">{PROFILE.name}</h1>
        <p className="sidebar-sub">{PROFILE.subtitle}</p>
        <p className="sidebar-bio">{PROFILE.bio}</p>

        <div className="stats-grid" aria-label="Key academic metrics">
          {STATS.map((stat) => (
            <div className="stat-tile" key={stat.value}>
              <div className="stat-val">{stat.value}</div>
              <div className="stat-lbl">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="sidebar-actions">
          <a
            href={`${import.meta.env.BASE_URL}Dr_S_B_Deosarkar_Academic_CV.pdf`}
            download="Dr_S_B_Deosarkar_Academic_CV.pdf"
            className="btn btn-primary btn-block"
          >
            Download Academic CV
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="btn btn-secondary btn-block"
          >
            {PROFILE.email}
          </a>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-phone">{PROFILE.phone}</div>
          <div className="sidebar-address">{PROFILE.address}</div>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Section navigation">
        <a href="#experience">01 Experience</a>
        <a href="#patents">02 Patents</a>
        <a href="#grants">03 Grants &amp; Awards</a>
      </nav>
    </aside>
  );
}
