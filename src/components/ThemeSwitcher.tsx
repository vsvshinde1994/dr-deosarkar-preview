import { THEMES, type ThemeId } from "../data/profile";

interface ThemeSwitcherProps {
  theme: ThemeId;
  onChange: (theme: ThemeId) => void;
}

export function ThemeSwitcher({ theme, onChange }: ThemeSwitcherProps) {
  return (
    <div className="switcher-bar">
      <span className="label">
        Dr. S B Deosarkar · Interactive Portfolio (React)
      </span>
      <div className="switcher-btns" role="group" aria-label="Theme switcher">
        {THEMES.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`switcher-btn${theme === option.id ? " active" : ""}`}
            onClick={() => onChange(option.id)}
            aria-pressed={theme === option.id}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
