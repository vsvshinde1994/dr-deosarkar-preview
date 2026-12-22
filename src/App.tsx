import { useEffect, useState } from "react";
import { ExperienceSection } from "./components/ExperienceSection";
import { GrantsAwardsSection } from "./components/GrantsAwardsSection";
import { PatentsSection } from "./components/PatentsSection";
import { ProfileSidebar } from "./components/ProfileSidebar";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import type { ThemeId } from "./data/profile";

export function App() {
  const [theme, setTheme] = useState<ThemeId>("forest");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <ThemeSwitcher theme={theme} onChange={setTheme} />

      <div className="layout-container">
        <ProfileSidebar />

        <main className="main-content">
          <ExperienceSection />
          <PatentsSection />
          <GrantsAwardsSection />
        </main>
      </div>
    </div>
  );
}
