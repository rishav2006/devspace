import { Button } from "./ui/button";
import { ButtonGroup } from "./ui/button-group";
import {
  ArrowLeft,
  CloudSync,
  CircleCheck,
  Play,
  Users,
  Terminal,
  Download,
  Package,
  Folder,
  Settings,
  Layout,
  Brain,
} from "lucide-react";
import { FieldDescription, FieldLabel } from "./ui/field";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { cn } from "cn";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export const NavBarConsole = () => {
  return (
    <div className="flex justify-between w-full px-5 py-3 border-b items-center">
      {/* Button Group for Top Left */}
      <div className="flex gap-2">
        <Button variant={"secondary"} className="cursor-pointer">
          <ArrowLeft />
        </Button>
        <ButtonGroup>
          <Button variant={"secondary"} className="cursor-pointer">
            New File
          </Button>
          <Button variant={"secondary"} className="cursor-pointer">
            New Folder
          </Button>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant={"secondary"}
                  className="cursor-pointer text-green-500"
                >
                  <CloudSync /> Sync Changes
                </Button>
              }
            />
            <TooltipContent>
              <p>Sync Changes to Cloud</p>
            </TooltipContent>
          </Tooltip>
        </ButtonGroup>
      </div>
      <div>
        <FieldLabel className="text-md">Blogging App</FieldLabel>
      </div>
      <div className="flex gap-4">
        <div className="flex gap-1">
            <Button variant="secondary" className="cursor-pointer"><Brain/>Devon</Button>
          <ButtonGroup>
            <Button variant="secondary" className="cursor-pointer">
              <Settings />
            </Button>
            <Button variant="secondary" className="cursor-pointer">
              <Layout />
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button
              variant={"secondary"}
              className="cursor-pointer bg-green-600 hover:bg-green-700"
            >
              <Play /> Run
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant={"secondary"}
                    className="cursor-pointer"
                  ></Button>
                }
              >
                <Download /> Download
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-50">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-sm">
                    Download
                  </DropdownMenuLabel>
                  <DropdownMenuItem className="text-md">
                    <Package />
                    Download Zip
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled={true} className="text-md">
                    <Folder />
                    Download folder
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant={"secondary"}
              className="cursor-pointer"
              disabled={true}
            >
              <Users /> Invite
            </Button>
          </ButtonGroup>
        </div>
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center rounded-full outline-none">
              <Avatar className="cursor-pointer">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};
