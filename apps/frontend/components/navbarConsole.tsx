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
  Import,
  Plus,
  File,
  Rocket,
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
import DevonSheetTrigger from "./devonSheetTrigger";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { Separator } from "./ui/separator";
import Image from "next/image";
import logo from "@/public/logo-mini.png"

export const NavBarConsole = async () => {
  const session = await auth.api.getSession({headers: await headers()});
  return (
    <div className="flex justify-between w-full px-5 py-3 border-b items-center">
      {/* Button Group for Top Left */}
      <div className="flex gap-2">
        <Image src={logo} alt="logo" className="shrink-0 object-contain"/>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant={"secondary"} className="cursor-pointer"/>}><ArrowLeft /></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="text-lg">
                Changes are not saved.
              </AlertDialogTitle>
              <AlertDialogDescription>
                Last Sync: 19/02/2026 at 06:40 PM
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive">Discard Changes</AlertDialogAction>
              <AlertDialogAction variant="secondary" className="bg-zinc-200 text-black hover:bg-zinc-400">Save & Exit</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        
          
        <ButtonGroup>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant={"secondary"} className="cursor-pointer"/>}><Plus/>Create New</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <File/> File
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Folder/> Folder
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          {/* <Button variant={"secondary"} className="cursor-pointer">
            New File
          </Button>
          <Button variant={"secondary"} className="cursor-pointer">
            New Folder
          </Button> */}
          <Button variant={"secondary"} className="cursor-pointer">
            <Import/>Import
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
          <DevonSheetTrigger/>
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
                <Button variant="secondary" className="cursor-pointer text-blue-500">
              <Rocket/> Deploy
            </Button>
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
                <AvatarImage src={session?.user.image || "https://github.com/shadcn.png"} />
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
