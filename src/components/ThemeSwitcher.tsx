import {SunIcon, MoonIcon, ComputerDesktopIcon} from "@heroicons/react/24/solid";
import {ToggleButton, ToggleButtonGroup, useTheme} from "@heroui/react";

export default function ThemeSwitcher() {
  const {resolvedTheme, setTheme, theme} = useTheme("system");
  return (
    <ToggleButtonGroup
      className="flex items-center gap-2"
      size="sm"
      defaultSelectedKeys={resolvedTheme}
      selectionMode="single"
    >
      <ToggleButton
        id="light"
        isIconOnly
        variant={theme === "light" ? "default" : "ghost"}
        onPress={() => setTheme("light")}
      >
        <SunIcon/>
      </ToggleButton>
      <ToggleButton
        id="dark"
        isIconOnly
        variant={theme === "dark" ? "default" : "ghost"}
        onPress={() => setTheme("dark")}
      >
        <MoonIcon/>
      </ToggleButton>
      <ToggleButton
        id="system"
        isIconOnly
        variant={theme === "system" ? "default" : "ghost"}
        onPress={() => setTheme("system")}
      >
        <ComputerDesktopIcon/>
      </ToggleButton>
    </ToggleButtonGroup>
  );
}