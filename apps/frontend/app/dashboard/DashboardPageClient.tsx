"use client";
import {
  ArrowUpRightIcon,
  EllipsisVertical,
  FolderCog,
  MoreHorizontalIcon,
  Option,
  Square,
} from "lucide-react";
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
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarGroup,
//   SidebarHeader,
// } from "@/components/ui/sidebar";
import { auth } from "@/lib/auth";
import { CreateProjectBanner } from "@/components/createProjectBanner";
import { countProjects } from "@/lib/backend";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Session = typeof auth.$Infer.Session;

export const DashboardPageClient = ({
  session,
}: {
  session: Session | null;
}) => {
  const [avlProjects, setAvlProjects] = useState(true);
  // const counter = async () => {
  //   const count = await countProjects();
  //   count > 0 ? setAvlProjects(true) : setAvlProjects(false);
  // }
  return (
    <div className="w-full min-h-fit h-screen bg-zinc-900 overflow-hidden">
      {/* fixed inset-0 overflow-hidden */}
      <TopBar session={session} />

      {avlProjects ? (
        <div className="w-full h-fit flex items-center justify-end p-10">
          <div className="w-270">
            <h2 className="text-2xl font-semibold pb-2">Recent Projects</h2>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sl. No.</TableHead>
                  <TableHead>Project Name</TableHead>
                  <TableHead>Project Code Name</TableHead>
                  <TableHead>Framwork</TableHead>
                  <TableHead>Last opened</TableHead>
                  <TableHead>Created on</TableHead>
                  <TableHead>Open</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Add the loop here */}
                <TableRow>
                  <TableCell className="font-medium">1</TableCell>
                  <TableCell>Java Application Test</TableCell>
                  <TableCell>java-application-test</TableCell>
                  <TableCell className="">Java</TableCell>
                  <TableCell className="">12/26/2026 12:58PM</TableCell>
                  <TableCell className="">12/26/2026 12:58PM</TableCell>
                  <TableCell className="">
                    <Button variant={"secondary"}>Open Project</Button>
                  </TableCell>
                  <TableCell className="">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8"
                          >
                            <MoreHorizontalIcon />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit Details</DropdownMenuItem>
                        <DropdownMenuItem>Archive</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive">
                          Move to Trash
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                  {/* <TableCell className=""><Button variant={"ghost"}><EllipsisVertical/></Button></TableCell> */}
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      ) : (
        <>
          <Empty className="pt-20">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderCog className="text-white" />
              </EmptyMedia>
              <EmptyTitle className="text-white">No Projects Yet</EmptyTitle>
              <EmptyDescription>
                You haven&apos;t created any projects yet. Get started by
                creating your first project.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2">
              <CreateProjectBanner session={session} />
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
        </>
      )}
    </div>
  );
};
