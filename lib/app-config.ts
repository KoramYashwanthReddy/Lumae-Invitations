export const appConfig = {
  name: "Lumae Studio",
  shortName: "Lumae",
  description:
    "A production-grade visual design platform for templates, documents, and high-fidelity creative workflows.",
  version: "0.1.0",
  supportEmail: "hello@lumae.example",
};

export const appRoutes = {
  home: "/",
  projects: "/projects",
  templates: "/templates",
  assets: "/assets",
  editor: "/editor",
  settings: "/settings",
  health: "/api/health",
} as const;

export const primaryNavigation = [
  {
    label: "Home",
    href: appRoutes.home,
    description: "Foundation overview",
  },
  {
    label: "Projects",
    href: appRoutes.projects,
    description: "Workspace starter",
  },
  {
    label: "Templates",
    href: appRoutes.templates,
    description: "Reusable designs",
  },
  {
    label: "Assets",
    href: appRoutes.assets,
    description: "Media library",
  },
  {
    label: "Editor",
    href: appRoutes.editor,
    description: "Canvas shell",
  },
  {
    label: "Settings",
    href: appRoutes.settings,
    description: "Platform preferences",
  },
] as const;
