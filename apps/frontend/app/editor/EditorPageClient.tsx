import { BreadcrumbPanel } from "@/components/breadCrumbPanel";
import CodeEditor from "@/components/codeEditor";
import ConsoleFooter from "@/components/consoleFooter";
import { NavBarConsole } from "@/components/navbarConsole";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import {
  ArrowLeft,
  ArrowRight,
  Folder,
  Globe,
  Plus,
  RotateCw,
  Search,
  Terminal,
  X,
} from "lucide-react";
import DisableRightClick from "../../components/disableRightClick";

const EditorPageClient = () => {
  return (
    <div className="w-full h-screen flex flex-col overflow-hidden">
      <NavBarConsole />
      {/* Main Content Area */}
      <div className="relative">
        <ResizablePanelGroup orientation="horizontal" className="w-full border">
          <ResizablePanel defaultSize="20%" maxSize="25%" minSize="15%">
            <div className="flex h-screen">
              <div className="w-full bg-zinc-900 h-fit py-0.5 px-2">
                <div className="flex items-center gap-2 font-medium">
                  <Folder className="h-4 w-4 shrink-0" />
                  <span>blogging-project-e2e44sz</span>
                </div>
              </div>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="45%">
            <div className="flex flex-col h-screen items-start justify-center bg-zinc-950">
              <div className="border-b w-full">
                <Button
                  variant={"secondary"}
                  className="rounded-none bg-zinc-900 text-white hover:bg-zinc-800 border-none"
                >
                  <div className="flex gap-2 items-center font-medium cursor-pointer">
                    File1.tsx <X />
                  </div>
                </Button>
                <Button variant={"ghost"}>
                  <div className="flex gap-2 items-center font-medium cursor-pointer">
                    File2.tsx
                  </div>
                </Button>
                <Button variant={"ghost"}>
                  <div className="flex gap-2 items-center font-medium cursor-pointer">
                    File3.tsx
                  </div>
                </Button>
                <Button variant={"ghost"}>
                  <div className="flex gap-2 items-center font-medium cursor-pointer">
                    File4.tsx
                  </div>
                </Button>
              </div>
              <div className="px-2 py-1.5 bg-zinc-900 w-full">
                <BreadcrumbPanel />
              </div>
              <CodeEditor />
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="35%" maxSize="45%" minSize="30%">
            <DisableRightClick/>
            <ResizablePanelGroup orientation="vertical" className="h-screen">
              <ResizablePanel defaultSize="45%">
                <div className="flex flex-col h-1/2 w-full ">
                  <div className="h-fit w-full bg-zinc-900">
                    <Button
                      variant={"secondary"}
                      className="rounded-none bg-zinc-800 text-white hover:bg-zinc-900"
                    >
                      <div className="flex gap-2 items-center font-medium cursor-pointer">
                        <Globe /> Output
                      </div>
                    </Button>
                    <Button
                      variant={"secondary"}
                      className="rounded-none bg-zinc-900 text-white"
                    >
                      <div className="flex gap-2 items-center font-medium cursor-pointer">
                        <Plus />
                      </div>
                    </Button>
                  </div>
                  <div className="h-fit w-full bg-zinc-900 flex">
                    <ButtonGroup>
                      <Button variant={"ghost"} className="cursor-pointer">
                        <ArrowLeft />
                      </Button>
                      <Button variant={"ghost"} className="cursor-pointer">
                        <ArrowRight />
                      </Button>
                      <Button variant={"ghost"} className="cursor-pointer">
                        <RotateCw />
                      </Button>
                    </ButtonGroup>
                    <div className="flex w-full">
                      <Input
                        defaultValue={"localhost:3000"}
                        className="rounded-none border-none"
                        placeholder="Web search"
                      ></Input>
                      <Button
                        variant={"secondary"}
                        className="rounded-none cursor-pointer"
                      >
                        Search <Search />
                      </Button>
                    </div>
                  </div>
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize="55%" maxSize="60%" minSize="45%">
                <div className="flex h-1/2 w-full ">
                  <div className="h-fit w-full bg-zinc-900">
                    <Button
                      variant={"secondary"}
                      className="rounded-none bg-zinc-800 text-white hover:bg-zinc-900"
                    >
                      <div className="flex gap-2 items-center font-medium cursor-pointer">
                        <Terminal /> Terminal
                      </div>
                    </Button>
                    <Button
                      variant={"secondary"}
                      className="rounded-none bg-zinc-900 text-white"
                    >
                      <div className="flex gap-2 items-center font-medium cursor-pointer">
                        <Plus />
                      </div>
                    </Button>
                  </div>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      {/* <ConsoleFooter/> */}
    </div>
  );
};

export default EditorPageClient;
