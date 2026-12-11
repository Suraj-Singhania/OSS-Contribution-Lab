"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import {
  Bot,
  Moon,
  FolderTree,
  GitBranch,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Trash2,
  Sun,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useProject from "@/hooks/use-project";
import useRefetch from "@/hooks/use-refetch";
import { api } from "@/trpc/react";
import { toast } from "sonner";
import {
  clearRepositoryCache,
  clearSavedProjectQuestions,
} from "@/lib/repository-cache";

const items = [
  {
    title: "Project Structure",
    url: "/repo-str",
    icon: FolderTree,
  },
  {
    title: "Ask LLM",
    url: "/qna",
    icon: Bot,
  },
  {
    title: "Issues & PRs",
    url: "/dashboard",
    icon: GitBranch,
  },
];

export function AppSidebar() {
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();
  const { open, toggleSidebar } = useSidebar();
  const { projects, projectId, setProjectId } = useProject();
  const refetch = useRefetch();
  const deleteProject = api.project.deleteProject.useMutation();

  useEffect(() => {
    const savedMode = window.localStorage.getItem("dashboard-theme");
    const shouldUseDarkMode = savedMode === "dark";
    document.documentElement.classList.toggle("dark", shouldUseDarkMode);
    setDarkMode(shouldUseDarkMode);
  }, []);

  function toggleTheme() {
    const nextDarkMode = !darkMode;
    document.documentElement.classList.toggle("dark", nextDarkMode);
    window.localStorage.setItem(
      "dashboard-theme",
      nextDarkMode ? "dark" : "light",
    );
    setDarkMode(nextDarkMode);
  }

  function handleDeleteProject(id: string) {
    deleteProject.mutate(
      { projectId: id },
      {
        onSuccess: (project) => {
          const deletedProject = projects?.find((item) => item.id === id);
          const repositoryStillInUse = projects?.some(
            (item) =>
              item.id !== id &&
              item.githubUrl.toLowerCase() ===
                deletedProject?.githubUrl.toLowerCase(),
          );
          if (deletedProject) clearSavedProjectQuestions(deletedProject.id);
          if (deletedProject && !repositoryStillInUse) {
            void clearRepositoryCache(deletedProject.githubUrl);
          }
          if (projectId === id) setProjectId("");
          toast.success(`${project.name} deleted`);
          void refetch();
        },
        onError: (error) => {
          toast.error(error.message || "Could not delete project");
        },
      },
    );
  }

  return (
    <TooltipProvider>
      <Sidebar collapsible="icon" variant="floating">
        <SidebarHeader>
          <div className="flex items-center gap-5 group-data-[collapsible=icon]:justify-center">
            <Image
              src="/developers-lab-workspace.png"
              alt="Logo"
              width={40}
              height={45}
              className="h-10 min-h-8 w-10 min-w-8 shrink-0 scale-110 object-contain group-data-[collapsible=icon]:hidden"
            />
            <div className="flex min-w-0 flex-1 items-center justify-between gap-2 group-data-[collapsible=icon]:hidden">
              {open && (
                <h1 className="text-primary/90 inline-block shrink-0 scale-x-130 scale-y-160 px-1 font-black whitespace-nowrap">
                  Developers Lab
                </h1>
              )}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 shrink-0"
              onClick={toggleSidebar}
              aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
              title={`${open ? "Collapse" : "Expand"} sidebar (Ctrl+B)`}
            >
              {open ? (
                <PanelLeftClose className="size-5!" aria-hidden="true" />
              ) : (
                <PanelLeftOpen className="size-5!" aria-hidden="true" />
              )}
            </Button>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="mb-1 text-base">
              Applications
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link
                        href={item.url}
                        className={cn({
                          "bg-primary! text-primary-foreground!":
                            pathname === item.url,
                        })}
                      >
                        <item.icon />
                        <span className="text-base">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="mb-1 text-base">
              Your Projects
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects?.map((project) => {
                  return (
                    <SidebarMenuItem
                      key={project.id}
                      className="flex items-center gap-1"
                    >
                      <SidebarMenuButton
                        type="button"
                        className="w-auto min-w-0 flex-1"
                        isActive={project.id === projectId}
                        onClick={() => setProjectId(project.id)}
                      >
                        <div
                          className={cn(
                            "text-primary flex size-6 shrink-0 items-center justify-center rounded-sm border bg-white object-contain text-sm dark:border-white/15 dark:bg-[#242424] dark:text-white",
                            {
                              "border-primary bg-primary text-primary-foreground":
                                project.id === projectId,
                            },
                          )}
                        >
                          {project.name[0]}
                        </div>
                        <span className="text-base">{project.name}</span>
                      </SidebarMenuButton>
                      {open && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              className="text-muted-foreground hover:text-destructive shrink-0"
                              aria-label={`Delete ${project.name}`}
                            >
                              <Trash2 aria-hidden="true" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Delete {project.name}?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This removes the project from your workspace and
                                hides its commit history.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                variant="destructive"
                                disabled={deleteProject.isPending}
                                onClick={() => handleDeleteProject(project.id)}
                              >
                                {deleteProject.isPending
                                  ? "Deleting…"
                                  : "Delete project"}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </SidebarMenuItem>
                  );
                })}
                <div className="h-2"></div>
                {open && (
                  <SidebarMenuItem>
                    <Link href="/create">
                      <Button
                        variant="outline"
                        className="flex w-full items-center gap-2 dark:border-white/20 dark:bg-[#242424] dark:text-white dark:hover:bg-[#333]"
                      >
                        <Plus />
                        <span className="text-base">Create Project</span>
                      </Button>
                    </Link>
                  </SidebarMenuItem>
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                type="button"
                variant="outline"
                className="border-border bg-background hover:bg-muted dark:border-white/20 dark:bg-[#242424] dark:text-white dark:hover:bg-[#333]"
                onClick={toggleTheme}
                aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
                tooltip={`Switch to ${darkMode ? "light" : "dark"} theme`}
              >
                {darkMode ? <Sun /> : <Moon />}
                <span className="text-base">
                  {darkMode ? "Switch to Light mode" : "Switch to Dark mode"}
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    </TooltipProvider>
  );
}
