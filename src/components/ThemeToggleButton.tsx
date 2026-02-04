import { MdDarkMode, MdLightMode, MdSettingsBrightness } from "react-icons/md";
import { useTheme } from "../hooks/useTheme";

export default function ThemeToggleButton() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const nextTheme = () => {
    if (theme === "system") return "light";
    if (theme === "light") return "dark";
    return "system";
  };

  const getIcon = () => {
    if (theme === "system") return <MdSettingsBrightness size={18} />;
    if (resolvedTheme === "dark") return <MdDarkMode size={18} />;
    return <MdLightMode size={18} />;
  };

  const getLabel = () => {
    if (theme === "system") return "System theme";
    if (theme === "dark") return "Dark theme";
    return "Light theme";
  };

  return (
    <button
      type="button"
      className="btn btn-primary btn-sm d-inline-flex align-items-center gap-2"
      onClick={() => setTheme(nextTheme())}
      title={getLabel()}
    >
      {getIcon()}
      <span className="text-capitalize">{theme}</span>
    </button>
  );
}
