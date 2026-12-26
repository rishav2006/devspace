"use client";

import { Geist_Mono } from "next/font/google";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Trash,
  Info,
  Archive,
  BadgeCheck,
  Unplug,
  Search,
  CircleDollarSign,
  LogOut,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { auth } from "@/lib/auth";
import { signOut } from "@/lib/actions/auth-actions";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "./ui/spinner";
import { countProjects } from "@/lib/backend";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type Session = typeof auth.$Infer.Session;

const TopBar = ({ session }: { session: Session | null }) => {
  let counter;
  const projectCounter = async () => {
    counter = await countProjects();
  };
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const signOutHandler = async () => {
    setLoading(true);
    try {
      const result = await signOut();
      if (result?.success) {
        router.push("/auth/signin");
      } else throw new Error("Some error occured while signing out the user");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  projectCounter();

  return (
    <>
      <div className="flex justify-between bg-zinc-950 py-6 px-10">
        <div>
          <h2 className="text-2xl font-semibold">Hey, 👋 </h2>
          <h2 className="text-2xl font-semibold">{session?.user.name}</h2>
          {session?.user.emailVerified ? (
            <Badge className="bg-zinc-900 flex items-center justify-center gap-1 mt-2">
              <BadgeCheck className="text-blue-600" /> Verified
            </Badge>
          ) : (
            <></>
          )}
        </div>
        <div className="flex gap-9">
          <div className="w-50 bg-zinc-950 border border-zinc-900 p-6 rounded-xl flex flex-col gap-2">
            <h1 className={`text-md font-medium ${geistMono.className}`}>
              Active Projects
            </h1>
            <h5 className="text-5xl text-zinc-400 font-bold">{counter}</h5>
          </div>
          <div className="w-40 bg-zinc-950 border border-zinc-900 p-6 rounded-xl flex flex-col gap-2">
            <h1 className={`text-md font-medium ${geistMono.className}`}>
              Archived
            </h1>
            <h5 className="text-5xl text-zinc-400 font-bold">0</h5>
          </div>
          <div className="w-40 bg-zinc-950 border border-zinc-900 p-6 rounded-xl flex flex-col gap-2">
            <h1 className={`text-md font-medium ${geistMono.className}`}>
              Trash
            </h1>
            <h5 className="text-5xl text-zinc-400 font-bold">0</h5>
          </div>
          <div className="w-40 bg-zinc-950 border border-zinc-900 p-6 rounded-xl flex flex-col gap-2">
            <h1 className={`text-md font-medium ${geistMono.className}`}>
              Plan
            </h1>
            <h5 className="text-4xl text-zinc-400 font-bold">Basic</h5>
          </div>
        </div>
      </div>
      <div className="flex justify-end items-center px-5 py-3 gap-2">
        {/* <div className="flex gap-2">
          <h3 className={`text-sm text-zinc-400 ${geistMono.className}`}>
            ALL PROJECTS
          </h3>
        </div> */}
        <div className="flex gap-2">
          <ButtonGroup>
            <Input id="input-button-group" placeholder="Type to search..." />
            <Button variant="outline">
              <Search />
            </Button>
          </ButtonGroup>
          <Button
            variant="secondary"
            className="cursor-pointer bg-green-600 hover:bg-green-800"
          >
            <Unplug /> Connect
          </Button>
          <Button variant="secondary" className="cursor-pointer">
            <CircleDollarSign /> Billing
          </Button>
          {/* <Dialog>
            <DialogTrigger
              render={
                <Button variant="secondary" className="cursor-pointer">
                  <Info /> Info
                </Button>
              }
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
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </p>
                ))}
              </div>
            </DialogContent>
          </Dialog> */}
          <Button variant="secondary" className="cursor-pointer">
            <Archive /> Archive
          </Button>
          <Button variant="outline" className="cursor-pointer">
            <Trash /> Trash
          </Button>
          <Button
            variant="destructive"
            className="cursor-pointer"
            onClick={signOutHandler}
          >
            {loading ? (
              <>
                <Spinner /> Logging out
              </>
            ) : (
              <>
                <LogOut /> Logout
              </>
            )}
          </Button>
        </div>
      </div>
    </>
  );
};

export default TopBar;
