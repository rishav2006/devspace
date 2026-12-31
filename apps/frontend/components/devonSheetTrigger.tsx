"use client"
import { ArrowUp, Astroid, Brain, InfoIcon, Plus } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "./ui/input-group";
import { GradientButton } from "./gradientButton";

const DevonSheetTrigger = () => {
  return (
    <div>
      <Sheet>
        <SheetTrigger
          render={
            <Button variant="secondary" className="cursor-pointer">
              <Brain />
              Devon AI
            </Button>
          }
        />
        <SheetContent className="p-4">
          <SheetHeader className="p-0">
            <SheetTitle className="flex items-center gap-2"><Brain className="h-4 w-4 shrink-0"/>Devon AI Assistant</SheetTitle>
            <SheetDescription>
              Your AI Assistant, all integrated into your workspace.
            </SheetDescription>
          </SheetHeader>
          <Alert className="mt-2" variant="destructive">
            <InfoIcon />
            <AlertTitle>Important Note</AlertTitle>
            <AlertDescription>
              This feature is currently under development, and we'll need a few
              more time to polish it and get it working. Thanks for your
              cooperation.
            </AlertDescription>
          </Alert>
          <SheetFooter className="p-0">
            <AlertDescription className="flex items-center gap-1">Powered by Gemini<Astroid className="h-3 w-3 shrink-0"/></AlertDescription>
            <InputGroup>
              <InputGroupTextarea />
              <InputGroupAddon align="block-start" className="flex-wrap">
                <InputGroupButton variant={"outline"}><Plus/></InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default DevonSheetTrigger;
