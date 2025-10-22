import { Save, FolderOpen, Code2, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";

interface ToolbarProps {
  projectName: string;
  onSave: () => void;
  onLoad: () => void;
  isSaving?: boolean;
  autoSaveEnabled: boolean;
  onAutoSaveToggle: () => void;
}

export function Toolbar({ 
  projectName, 
  onSave, 
  onLoad, 
  isSaving,
  autoSaveEnabled,
  onAutoSaveToggle
}: ToolbarProps) {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const initialTheme = savedTheme || "dark";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div className="h-14 bg-card border-b border-border px-4 flex items-center justify-between">
      {/* Left: Logo & Project Name */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold text-foreground">
            CipherStudio
          </span>
        </div>
        <div className="h-4 w-px bg-border" />
        <span className="text-sm text-muted-foreground">{projectName}</span>
      </div>

      {/* Center: Actions */}
      <div className="flex items-center gap-2">
        <Button
          onClick={onSave}
          disabled={isSaving}
          className="gap-2"
          data-testid="button-save-project"
        >
          <Save className="w-4 h-4" />
          {isSaving ? "Saving..." : "Save Project"}
        </Button>
        <Button
          variant="outline"
          onClick={onLoad}
          className="gap-2"
          data-testid="button-load-project"
        >
          <FolderOpen className="w-4 h-4" />
          Load Project
        </Button>
      </div>

      {/* Right: Auto-save Toggle & Theme Toggle */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Switch
            checked={autoSaveEnabled}
            onCheckedChange={onAutoSaveToggle}
            id="autosave"
            data-testid="switch-autosave"
          />
          <Label 
            htmlFor="autosave" 
            className="text-sm text-muted-foreground cursor-pointer"
          >
            Auto-save
          </Label>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
