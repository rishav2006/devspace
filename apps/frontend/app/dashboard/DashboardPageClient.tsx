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
import { SquarePlus } from "lucide-react"

export const DashboardPageClient = () => {
  return (
    <div className="w-full h-screen bg-zinc-900 fixed inset-0 top-20.25 overflow-hidden">
      <TopBar/>
      <Empty className="pt-15">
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
            <Button className="cursor-pointer"><SquarePlus/>Create Project</Button>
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
    </div>
  );
};
