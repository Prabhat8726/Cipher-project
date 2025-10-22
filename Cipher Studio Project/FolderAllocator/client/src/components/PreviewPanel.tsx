import { Sandpack } from "@codesandbox/sandpack-react";
import { RefreshCw, ExternalLink, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useMemo } from "react";
import type { IDEFile } from "@shared/schema";

interface PreviewPanelProps {
  files: IDEFile[];
}

export function PreviewPanel({ files }: PreviewPanelProps) {
  const [refreshKey, setRefreshKey] = useState(0);

  // Convert files to Sandpack format
  const sandpackFiles = useMemo(() => {
    const filesObj: Record<string, string> = {};

    files.forEach((file) => {
      let path = `/${file.name}`;
      filesObj[path] = file.content;
    });

    // Ensure we have an index.js entry point
    if (!filesObj["/index.js"]) {
      filesObj["/index.js"] = `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);`;
    }

    // Ensure we have an index.html
    if (!filesObj["/index.html"]) {
      filesObj["/index.html"] = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
</head>
<body>
  <div id="root"></div>
</body>
</html>`;
    }

    return filesObj;
  }, [files]);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="h-full flex flex-col bg-card border-l border-border">
      {/* Header */}
      <div className="bg-secondary/30 border-b border-border px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Maximize2 className="w-4 h-4 text-foreground/70" />
          <span className="text-xs font-semibold uppercase tracking-wide text-foreground/70">
            Live Preview
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={handleRefresh}
            className="h-7 w-7"
            data-testid="button-refresh-preview"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 relative overflow-hidden">
        {files.length > 0 ? (
          <Sandpack
            key={refreshKey}
            template="react"
            files={sandpackFiles}
            theme="dark"
            options={{
              showNavigator: false,
              showTabs: false,
              showLineNumbers: false,
              editorHeight: "100%",
              editorWidthPercentage: 0,
              classes: {
                "sp-wrapper": "h-full",
                "sp-layout": "h-full",
                "sp-preview-container": "h-full",
              },
            }}
          />
        ) : (
          <div className="h-full flex items-center justify-center bg-background">
            <div className="text-center">
              <div className="text-5xl mb-4">👁️</div>
              <p className="text-sm text-muted-foreground">
                No files to preview
              </p>
              <p className="text-xs text-muted-foreground/70 mt-2">
                Create some files to see the live output
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
