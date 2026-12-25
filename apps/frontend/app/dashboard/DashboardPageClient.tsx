"use client"
import { ArrowUpRightIcon, FolderCog, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import TopBar from "@/components/topBar";
import { SquarePlus } from "lucide-react";
import { useState } from "react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarHeader } from "@/components/ui/sidebar";
import { auth } from "@/lib/auth";
import { CreateProjectBanner } from "@/components/createProjectBanner";

type Session = typeof auth.$Infer.Session;

export const DashboardPageClient = ({session}: {session: Session | null}) => {
  const [avlProjects, setAvlProjects] = useState(false)
  return (
    <div className="w-full h-screen bg-zinc-900 fixed inset-0 overflow-hidden">
      <TopBar session={session}/>
      {avlProjects ? <>
        <div>

        </div>
      </> :
      <>
        <Empty className="pt-20">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderCog className="text-white" />
            </EmptyMedia>
            <EmptyTitle className="text-white">No Projects Yet</EmptyTitle>
            <EmptyDescription>
              You haven&apos;t created any projects yet. Get started by creating
              your first project.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center gap-2">
            <CreateProjectBanner session={session}/>
          </EmptyContent>
          <Button
            variant="link"
            className="text-muted-foreground"
            size="sm"
            nativeButton={false}
            render={
              <a href="#">
                Learn More <ArrowUpRightIcon />
              </a>
            }
          />
          
        </Empty>
      </>}
    </div>
  );
};
