import { Plus, FileCode, FileText, Trash2, Folder, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import type { IDEFile } from "@shared/schema";

interface FileExplorerProps {
  files: IDEFile[];
  activeFileId: string | null;
  onFileSelect: (fileId: string) => void;
  onFileCreate: (name: string) => void;
  onFileDelete: (fileId: string) => void;
  onFileRename: (fileId: string, newName: string) => void;
}

export function FileExplorer({
  files,
  activeFileId,
  onFileSelect,
  onFileCreate,
  onFileDelete,
  onFileRename,
}: FileExplorerProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newFileName, setNewFileName] = useState("");
  const [renamingFileId, setRenamingFileId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

  const handleCreateFile = () => {
    if (newFileName.trim()) {
      onFileCreate(newFileName.trim());
      setNewFileName("");
      setIsCreating(false);
    }
  };

  const startRename = (file: IDEFile) => {
    setRenamingFileId(file.id);
    setRenameValue(file.name);
  };

  const handleRename = (fileId: string) => {
    if (renameValue.trim() && renameValue !== files.find(f => f.id === fileId)?.name) {
      onFileRename(fileId, renameValue.trim());
    }
    setRenamingFileId(null);
    setRenameValue("");
  };

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith(".css")) return FileText;
    if (fileName.endsWith(".jsx") || fileName.endsWith(".js")) return FileCode;
    return FileCode;
  };

  return (
    <div className="h-full flex flex-col bg-sidebar border-r border-sidebar-border">
      {/* Header */}
      <div className="p-3 border-b border-sidebar-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Folder className="w-4 h-4 text-sidebar-foreground/70" />
          <span className="text-xs font-semibold uppercase tracking-wide text-sidebar-foreground/70">
            Files
          </span>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setIsCreating(true)}
          className="h-7 w-7"
          data-testid="button-create-file"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* File List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {isCreating && (
            <div className="mb-2">
              <Input
                autoFocus
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleCreateFile();
                  if (e.key === "Escape") {
                    setIsCreating(false);
                    setNewFileName("");
                  }
                }}
                onBlur={handleCreateFile}
                placeholder="filename.jsx"
                className="h-8 text-sm"
                data-testid="input-new-filename"
              />
            </div>
          )}

          {files.map((file) => {
            const Icon = getFileIcon(file.name);
            const isActive = file.id === activeFileId;
            const isRenaming = renamingFileId === file.id;

            return (
              <div
                key={file.id}
                className={`
                  group relative flex items-center gap-2 px-3 py-1.5 rounded-md cursor-pointer
                  hover-elevate active-elevate-2 transition-colors
                  ${isActive ? "bg-sidebar-accent border-l-2 border-l-primary" : ""}
                `}
                onClick={() => !isRenaming && onFileSelect(file.id)}
                data-testid={`file-item-${file.id}`}
              >
                <Icon className="w-4 h-4 text-sidebar-foreground/70 flex-shrink-0" />
                {isRenaming ? (
                  <Input
                    autoFocus
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleRename(file.id);
                      if (e.key === "Escape") {
                        setRenamingFileId(null);
                        setRenameValue("");
                      }
                    }}
                    onBlur={() => handleRename(file.id)}
                    onClick={(e) => e.stopPropagation()}
                    className="h-7 text-sm flex-1"
                    data-testid={`input-rename-${file.id}`}
                  />
                ) : (
                  <span className="text-sm text-sidebar-foreground flex-1 truncate">
                    {file.name}
                  </span>
                )}
                {!isRenaming && (
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        startRename(file);
                      }}
                      className="h-6 w-6"
                      data-testid={`button-rename-${file.id}`}
                    >
                      <Pencil className="w-3 h-3" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        onFileDelete(file.id);
                      }}
                      className="h-6 w-6"
                      data-testid={`button-delete-${file.id}`}
                    >
                      <Trash2 className="w-3 h-3 text-destructive" />
                    </Button>
                  </div>
                )}
              </div>
            );
          })}

          {files.length === 0 && !isCreating && (
            <div className="text-center py-8 px-4">
              <FileCode className="w-8 h-8 mx-auto mb-2 text-sidebar-foreground/30" />
              <p className="text-xs text-sidebar-foreground/50">
                No files yet
              </p>
              <p className="text-xs text-sidebar-foreground/40 mt-1">
                Click + to create one
              </p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
