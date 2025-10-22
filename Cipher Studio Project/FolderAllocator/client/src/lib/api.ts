import type { IDEProject, InsertProject, Project } from "@shared/schema";
import { apiRequest, queryClient } from "./queryClient";

// Convert frontend IDEProject to backend Project format
export function ideProjectToProject(ideProject: IDEProject): InsertProject {
  return {
    name: ideProject.name,
    files: ideProject.files.map(f => ({
      name: f.name,
      content: f.content,
      language: f.language,
    })),
  };
}

// Convert backend Project to frontend IDEProject format
export function projectToIdeProject(project: Project): IDEProject {
  return {
    id: project.id,
    name: project.name,
    files: project.files.map((f, index) => ({
      id: `${project.id}-file-${index}`,
      name: f.name,
      content: f.content,
      language: f.language,
    })),
  };
}

// API functions
export async function getAllProjects(): Promise<Project[]> {
  const response = await fetch("/api/projects");
  if (!response.ok) throw new Error("Failed to fetch projects");
  return response.json();
}

export async function getProject(id: string): Promise<Project> {
  const response = await fetch(`/api/projects/${id}`);
  if (!response.ok) throw new Error("Failed to fetch project");
  return response.json();
}

export async function createProject(project: InsertProject): Promise<Project> {
  const res = await apiRequest("POST", "/api/projects", project);
  return await res.json();
}

export async function updateProject(
  id: string,
  project: InsertProject
): Promise<Project> {
  const res = await apiRequest("PUT", `/api/projects/${id}`, project);
  return await res.json();
}

export async function deleteProject(id: string): Promise<void> {
  await apiRequest("DELETE", `/api/projects/${id}`);
}
