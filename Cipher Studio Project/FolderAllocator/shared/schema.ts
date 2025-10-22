import { pgTable, text, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// File schema - represents individual files in a project
export const fileSchema = z.object({
  name: z.string().min(1, "File name is required"),
  content: z.string(),
  language: z.string().default("javascript"),
});

export type ProjectFile = z.infer<typeof fileSchema>;

// Project schema for database (if needed later)
export const projects = pgTable("projects", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  files: jsonb("files").notNull().$type<ProjectFile[]>(),
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
});

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;

// Frontend-only types for IDE state management
export interface IDEFile {
  id: string;
  name: string;
  content: string;
  language: string;
}

export interface IDEProject {
  id: string;
  name: string;
  files: IDEFile[];
}

// Default starter template
export const DEFAULT_FILES: IDEFile[] = [
  {
    id: "app-jsx",
    name: "App.jsx",
    content: `export default function App() {
  return (
    <div className="app">
      <h1>Welcome to CipherStudio</h1>
      <p>Start editing to see changes live!</p>
    </div>
  );
}`,
    language: "javascript",
  },
  {
    id: "styles-css",
    name: "styles.css",
    content: `.app {
  font-family: sans-serif;
  text-align: center;
  padding: 2rem;
}

h1 {
  color: #2563eb;
  margin-bottom: 1rem;
}

p {
  color: #64748b;
}`,
    language: "css",
  },
];
