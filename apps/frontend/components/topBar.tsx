import { Geist_Mono } from "next/font/google";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Trash, Info, Archive, BadgeCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const TopBar = () => {
  return (
    <>
      <div className="flex justify-between bg-zinc-950 py-6 px-10">
        <div>
          <h2 className="text-2xl font-semibold">Hey, 👋 </h2>
          <h2 className="text-2xl font-semibold">Rishav Pattnaik</h2>
          <Badge className="bg-zinc-900 flex items-center justify-center gap-1 mt-2">
            <BadgeCheck className="text-blue-600"/> Verified
          </Badge>
        </div>
        <div className="flex gap-9">
          <div className="w-50 bg-zinc-950 border border-zinc-900 p-6 rounded-xl flex flex-col gap-2">
            <h1 className={`text-md font-medium ${geistMono.className}`}>
              Total Projects
            </h1>
            <h5 className="text-5xl text-zinc-400 font-bold">
              0
            </h5>
          </div>
          <div className="w-50 bg-zinc-950 border border-zinc-900 p-6 rounded-xl flex flex-col gap-2">
            <h1 className={`text-md font-medium ${geistMono.className}`}>
              Active Projects
            </h1>
            <h5 className="text-5xl text-zinc-400 font-bold">
              0
            </h5>
          </div>
          <div className="w-50 bg-zinc-950 border border-zinc-900 p-6 rounded-xl flex flex-col gap-2">
            <h1 className={`text-md font-medium ${geistMono.className}`}>
              Archived
            </h1>
            <h5 className="text-5xl text-zinc-400 font-bold">
              0
            </h5>
          </div>
          <div className="w-50 bg-zinc-950 border border-zinc-900 p-6 rounded-xl flex flex-col gap-2">
            <h1 className={`text-2xl font-semibold ${geistMono.className}`}>
              Trash
            </h1>
            <h5 className="text-sm text-zinc-400 font-extralight">
              All of your projects count except for the one that are in trash.
            </h5>
          </div>
        </div>
      </div>
      <div className="flex justify-end px-5 py-3 gap-2">
        <Dialog>
          <DialogTrigger
            render={<Button variant="secondary" className="cursor-pointer"><Info /> Info</Button>}
          />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dashboard Information</DialogTitle>
              <DialogDescription>
                This is a dialog with scrollable content.
              </DialogDescription>
            </DialogHeader>
            <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p key={index} className="mb-4 leading-normal">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident, sunt in culpa qui officia deserunt
                  mollit anim id est laborum.
                </p>
              ))}
            </div>
          </DialogContent>
        </Dialog>
        <Button variant="secondary" className="cursor-pointer">
          <Archive /> Archive
        </Button>
        <Button variant="outline" className="cursor-pointer">
          <Trash /> Trash
        </Button>
      </div>
    </>
  );
};

export default TopBar;
