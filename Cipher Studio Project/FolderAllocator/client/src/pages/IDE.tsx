import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { FileExplorer } from "@/components/FileExplorer";
import { EditorPanel } from "@/components/EditorPanel";
import { PreviewPanel } from "@/components/PreviewPanel";
import { Toolbar } from "@/components/Toolbar";
import { SaveProjectModal } from "@/components/SaveProjectModal";
import { LoadProjectModal } from "@/components/LoadProjectModal";
import { useToast } from "@/hooks/use-toast";
import { DEFAULT_FILES, type IDEFile, type IDEProject } from "@shared/schema";
import { nanoid } from "nanoid";
import {
  createProject,
  updateProject,
  ideProjectToProject,
} from "@/lib/api";
import { queryClient } from "@/lib/queryClient";

export default function IDE() {
  const [files, setFiles] = useState<IDEFile[]>(DEFAULT_FILES);
  const [activeFileId, setActiveFileId] = useState<string | null>(
    DEFAULT_FILES[0]?.id || null
  );
  const [projectName, setProjectName] = useState("Untitled Project");
  const [projectId, setProjectId] = useState<string | null>(null);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);
  const { toast } = useToast();

  // Create project mutation
  const createProjectMutation = useMutation({
    mutationFn: createProject,
    onSuccess: (data) => {
      setProjectId(data.id);
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "Project saved",
        description: `Created project "${data.name}"`,
      });
    },
    onError: (error) => {
      toast({
        title: "Save failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update project mutation
  const updateProjectMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      updateProject(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      queryClient.invalidateQueries({ queryKey: ["/api/projects", data.id] });
      // Silent auto-save - no toast to avoid notification fatigue
    },
    onError: (error) => {
      toast({
        title: "Update failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Auto-save effect (debounced)
  useEffect(() => {
    if (!projectId || !autoSaveEnabled) return;

    const timeoutId = setTimeout(() => {
      const projectData = ideProjectToProject({
        id: projectId,
        name: projectName,
        files,
      });

      updateProjectMutation.mutate({
        id: projectId,
        data: projectData,
      });
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [files, projectName, projectId, autoSaveEnabled]);

  const handleFileCreate = (name: string) => {
    if (files.some((f) => f.name === name)) {
      toast({
        title: "File exists",
        description: `A file named "${name}" already exists`,
        variant: "destructive",
      });
      return;
    }

    const newFile: IDEFile = {
      id: nanoid(),
      name,
      content: "",
      language: "javascript",
    };
    setFiles([...files, newFile]);
    setActiveFileId(newFile.id);
    toast({
      title: "File created",
      description: `Created ${name}`,
    });
  };

  const handleFileDelete = (fileId: string) => {
    const file = files.find((f) => f.id === fileId);
    if (!file) return;

    setFiles(files.filter((f) => f.id !== fileId));
    if (activeFileId === fileId) {
      const remainingFiles = files.filter((f) => f.id !== fileId);
      setActiveFileId(remainingFiles[0]?.id || null);
    }
    toast({
      title: "File deleted",
      description: `Deleted ${file.name}`,
    });
  };

  const handleFileRename = (fileId: string, newName: string) => {
    if (files.some((f) => f.name === newName && f.id !== fileId)) {
      toast({
        title: "File exists",
        description: `A file named "${newName}" already exists`,
        variant: "destructive",
      });
      return;
    }

    setFiles(
      files.map((file) =>
        file.id === fileId ? { ...file, name: newName } : file
      )
    );
    toast({
      title: "File renamed",
      description: `Renamed to ${newName}`,
    });
  };

  const handleFileChange = (fileId: string, content: string) => {
    setFiles(
      files.map((file) =>
        file.id === fileId ? { ...file, content } : file
      )
    );
  };

  const handleSaveProject = (name: string) => {
    setProjectName(name);

    const projectData = ideProjectToProject({
      id: projectId || nanoid(),
      name,
      files,
    });

    if (projectId) {
      updateProjectMutation.mutate({
        id: projectId,
        data: projectData,
      });
    } else {
      createProjectMutation.mutate(projectData);
    }
  };

  const handleLoadProject = (project: IDEProject) => {
    setProjectId(project.id);
    setProjectName(project.name);
    setFiles(project.files);
    setActiveFileId(project.files[0]?.id || null);
    toast({
      title: "Project loaded",
      description: `Loaded "${project.name}"`,
    });
  };

  const isSaving =
    createProjectMutation.isPending || updateProjectMutation.isPending;

  return (
    <div className="h-screen flex flex-col bg-background">
      <Toolbar
        projectName={projectName}
        onSave={() => setShowSaveModal(true)}
        onLoad={() => setShowLoadModal(true)}
        isSaving={isSaving}
        autoSaveEnabled={autoSaveEnabled}
        onAutoSaveToggle={() => setAutoSaveEnabled(!autoSaveEnabled)}
      />

      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 flex-shrink-0">
          <FileExplorer
            files={files}
            activeFileId={activeFileId}
            onFileSelect={setActiveFileId}
            onFileCreate={handleFileCreate}
            onFileDelete={handleFileDelete}
            onFileRename={handleFileRename}
          />
        </div>

        <div className="flex-1 min-w-0">
          <EditorPanel
            files={files}
            activeFileId={activeFileId}
            onFileChange={handleFileChange}
            onFileSelect={setActiveFileId}
          />
        </div>

        <div className="w-[45%] flex-shrink-0">
          <PreviewPanel files={files} />
        </div>
      </div>

      <SaveProjectModal
        open={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onSave={handleSaveProject}
        currentProjectName={projectName}
      />
      <LoadProjectModal
        open={showLoadModal}
        onClose={() => setShowLoadModal(false)}
        onLoad={handleLoadProject}
      />
    </div>
  );
}
