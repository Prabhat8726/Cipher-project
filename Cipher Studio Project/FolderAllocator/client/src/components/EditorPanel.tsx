import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { X, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { IDEFile } from "@shared/schema";

interface EditorPanelProps {
  files: IDEFile[];
  activeFileId: string | null;
  onFileChange: (fileId: string, content: string) => void;
  onFileSelect: (fileId: string) => void;
  onFileClose?: (fileId: string) => void;
}

export function EditorPanel({
  files,
  activeFileId,
  onFileChange,
  onFileSelect,
}: EditorPanelProps) {
  const activeFile = files.find((f) => f.id === activeFileId);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    setHasUnsavedChanges(false);
  }, [activeFileId]);

  const handleEditorChange = (value: string | undefined) => {
    if (activeFile && value !== undefined) {
      onFileChange(activeFile.id, value);
      setHasUnsavedChanges(true);
    }
  };

  const getLanguage = (fileName: string) => {
    if (fileName.endsWith(".css")) return "css";
    if (fileName.endsWith(".html")) return "html";
    if (fileName.endsWith(".json")) return "json";
    return "javascript";
  };

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Tab Bar */}
      {files.length > 0 && (
        <div className="bg-secondary/30 border-b border-border">
          <ScrollArea className="w-full">
            <div className="flex">
              {files.map((file) => {
                const isActive = file.id === activeFileId;
                return (
                  <button
                    key={file.id}
                    onClick={() => onFileSelect(file.id)}
                    className={`
                      group relative flex items-center gap-2 px-4 py-2.5 border-r border-border
                      hover-elevate active-elevate-2 transition-colors min-w-[140px]
                      ${isActive ? "bg-card border-b-2 border-b-primary" : ""}
                    `}
                    data-testid={`tab-${file.id}`}
                  >
                    <span className="text-sm text-foreground truncate">
                      {file.name}
                    </span>
                    {isActive && hasUnsavedChanges && (
                      <Circle className="w-2 h-2 fill-chart-3 text-chart-3 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      )}

      {/* Editor */}
      <div className="flex-1 relative">
        {activeFile ? (
          <Editor
            height="100%"
            language={getLanguage(activeFile.name)}
            value={activeFile.content}
            onChange={handleEditorChange}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "Fira Code, Consolas, Monaco, monospace",
              lineHeight: 1.6,
              padding: { top: 16, bottom: 16 },
              scrollBeyondLastLine: false,
              smoothScrolling: true,
              cursorBlinking: "smooth",
              cursorSmoothCaretAnimation: "on",
              renderLineHighlight: "all",
              bracketPairColorization: {
                enabled: true,
              },
            }}
          />
        ) : (
          <div className="h-full flex items-center justify-center bg-card">
            <div className="text-center">
              <div className="text-6xl mb-4 text-muted-foreground/20">{"</>"}</div>
              <p className="text-sm text-muted-foreground">
                Select a file to start editing
              </p>
              <p className="text-xs text-muted-foreground/70 mt-2">
                or create a new file in the sidebar
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      {activeFile && (
        <div className="bg-secondary/30 border-t border-border px-4 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>{getLanguage(activeFile.name).toUpperCase()}</span>
            <span>•</span>
            <span>{activeFile.content.split("\n").length} lines</span>
          </div>
          {hasUnsavedChanges && (
            <span className="text-xs text-chart-3">Unsaved changes</span>
          )}
        </div>
      )}
    </div>
  );
}
