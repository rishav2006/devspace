"use client";
import { Button } from "./ui/button";
import axios from "axios";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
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
  ArrowUpRightIcon,
  FolderCog,
  SquarePlus,
  ChevronRight,
  ChevronLeft,
  Check,
  InfoIcon,
  TriangleExclamationPoint,
} from "lucide-react";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "./ui/field";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FrameworkSearch } from "./frameworkSearch";
import { Checkbox } from "./ui/checkbox";
import { Spinner } from "./ui/spinner";
import {
  Framework,
  getStarterFolderName,
  Language,
  PackageManager,
} from "@/lib/starterFolderName";
import { auth, prisma } from "@/lib/auth";
import { checkProjectName, prismaProjectCreation } from "@/lib/backend";

const STEPS = [
  { id: 1, label: "Basic Details" },
  { id: 2, label: "Select Framework" },
  { id: 3, label: "Invite Members" },
  { id: 4, label: "Review Details" },
];

type Session = typeof auth.$Infer.Session;

export const CreateProjectBanner = ({
  session,
}: {
  session: Session | null;
}) => {
  const [selected, setSelected] = useState<Framework | string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [framework, setFramework] = useState("");
  const [language, setLanguage] = useState<Language>("Javascript");
  const [packMan, setPackMan] = useState<PackageManager>("npm");
  const [completed, setCompleted] = useState(false);

  const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");

  const [projectExists, setProjectExists] = useState(false);
  const checkProjectExists = async (title: string) => {
    const check = await checkProjectName(title);
    check ? setProjectExists(true) : setProjectExists(false);
  }

  let isUnlocked = false;

  const codeName = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  if (currentStep === 1) {
    isUnlocked = title !== "" && description !== "" && codeName !== "" && projectExists === false;
  } else if (currentStep === 2) {
    isUnlocked = selected !== null;
  } else isUnlocked = true;

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    } else {
      setOpen(false);
    }
  };

  useEffect(() => {
    if(!codeName){
      setProjectExists(false);
      return;
    }
    const timer = setTimeout(async () => {
      const check = await checkProjectName(codeName);
      setProjectExists(check);
    }, 400);

    return () => clearTimeout(timer);
  }, [codeName]);

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);

    if (!isOpen) {
      setCurrentStep(1);
      setTitle("");
      setDescription("");
      setSelected(null);
      setLanguage("Javascript");
      setPackMan("npm");
    }
  };

  const FRAMEWORKMATCHER = [
    { value: "react", label: "React" },
    { value: "next", label: "Next.js" },
    { value: "node", label: "Node.js" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "web", label: "HTML, CSS & JS" },
    { value: "go", label: "Go" },
  ];

  const sendDataToBackend = async () => {
    if (!selected) return;
    const starterFolder = getStarterFolderName({
      framework: selected as Framework,
      language: language as Language,
      packageManager: packMan as PackageManager,
    });
    setFramework(starterFolder);
    const payload = {
      title,
      description,
      codeName,
      userCodeName: session?.user.userCodeName,
      framework: starterFolder,
    };
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:8000/api/submit-data",
        payload,
      );
      // console.log("Response from backend:", response.data);
      const newProject = await prismaProjectCreation({
        projectCodeName: codeName,
        name: title,
        description: description,
        path: response.data,
        techStack: selected,
        admin: session?.user.id || "userAdmin",
        packageManager: packMan,
      });
      console.log("Created Post: ", newProject);
    } catch (error) {
      console.error("Error sending data:", error);
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <form>
          <DialogTrigger
            render={
              <Button className="cursor-pointer">
                <SquarePlus />
                Create Project
              </Button>
            }
          />
          <DialogContent className="sm:max-w-3xl p-0 gap-0 overflow-hidden [&>button]:hidden">
            <DialogHeader className="flex flex-row items-center justify-between border-b px-6 py-4 space-y-0">
              <div className="flex flex-col">
                <DialogTitle className="text-lg font-semibold">
                  Create a Project
                </DialogTitle>
                <DialogDescription>
                  {currentStep === 1 && "Enter some basic details."}
                  {currentStep === 2 && "Choose your Stack & Language."}
                  {currentStep === 3 &&
                    "Invite other members to collab and code."}
                  {currentStep === 4 && "Review your details."}
                </DialogDescription>
              </div>
              <div className="flex items-center gap-2">
                {currentStep === 1 &&
                title === "" &&
                description === "" &&
                codeName === "" ? (
                  <>
                    <Button
                      onClick={() => handleOpenChange(false)}
                      variant="secondary"
                      className="cursor-pointer"
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          className="cursor-pointer"
                          size="default"
                          disabled={loading}
                        />
                      }
                    >
                      Cancel
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Discard unsaved changes ?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          You have unsaved project details. Closing this window
                          will reset your progress.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel
                          onClick={() => handleOpenChange(true)}
                          className="cursor-pointer"
                        >
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleOpenChange(false)}
                          variant={"destructive"}
                          className="cursor-pointer"
                        >
                          Continue
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    className="cursor-pointer"
                    disabled={loading}
                    onClick={() => setCurrentStep((prev) => prev - 1)}
                  >
                    <ChevronLeft /> Back
                  </Button>
                )}
                {currentStep === STEPS.length ? (
                  <Button
                    type="button"
                    size="default"
                    onClick={sendDataToBackend}
                    className="cursor-pointer text-black"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner /> Creating Project
                      </>
                    ) : (
                      <>Create Project</>
                    )}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="default"
                    onClick={handleNext}
                    className="cursor-pointer text-black"
                    disabled={loading || !isUnlocked}
                  >
                    Next <ChevronRight />
                  </Button>
                )}
              </div>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] h-110">
              <aside className="border-r bg-muted/20 p-6">
                <nav aria-label="Progress">
                  <ol className="space-y-6">
                    {STEPS.map((step, index) => {
                      const isCompleted = currentStep > step.id;
                      const isCurrent = currentStep === step.id;

                      return (
                        <li
                          key={step.id}
                          className="relative flex items-center gap-3.5"
                        >
                          {index !== STEPS.length - 1 && (
                            <span
                              className={`absolute left-4 top-8 -ml-px h-6 w-0.5 ${
                                isCompleted ? "bg-white" : "bg-border"
                              }`}
                            />
                          )}

                          <button
                            type="button"
                            // onClick={() => setCurrentStep(step.id)}
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-colors ${
                              isCurrent
                                ? "border-white bg-white text-black font-semibold"
                                : isCompleted
                                  ? "border-white bg-white/15 text-white"
                                  : "border-muted-foreground/30 bg-background text-muted-foreground"
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              step.id
                            )}
                          </button>

                          <span
                            className={`text-sm font-medium ${
                              isCurrent
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {step.label}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </aside>
              <main className="p-6 overflow-y-auto scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {currentStep === 1 && (
                  <FieldGroup>
                    <Field>
                      <div className="flex justify-between">
                        <Label htmlFor="project-title">Project Title</Label>
                        <FieldDescription className={`text-red-400 ${projectExists ? `` : `hidden`}`}>
                          Project name is already used.
                        </FieldDescription>
                      </div>
                      <Input
                        id="project-title"
                        name="project-title"
                        placeholder="e.g. Blogging App"
                        required={true}
                        value={title}
                        onChange={(e) => {
                          setTitle(e.target.value)
                        }}
                      />
                      <FieldDescription>
                        Make sure the project name is new and unique.
                      </FieldDescription>
                    </Field>
                    <Field>
                      <Label htmlFor="project-desc">Project Description</Label>
                      <Textarea
                        id="project-desc"
                        name="project-desc"
                        placeholder="Describe your project in brief..."
                        className="resize-none h-27"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required={true}
                      />
                    </Field>
                    <Field>
                      <Label htmlFor="name-1">Project Code Name</Label>
                      <Input
                        id="name-1"
                        name="name"
                        placeholder="e.g. aditpr-blopp-2xjs7w"
                        disabled={true}
                        value={codeName}
                      />
                      <Alert className="mt-2">
                        <InfoIcon />
                        <AlertTitle>Important Note</AlertTitle>
                        <AlertDescription>
                          Unlike the title, the Project Code Name is the actual
                          folder name and is automatically formatted to match
                          folder syntax.
                        </AlertDescription>
                      </Alert>
                    </Field>
                  </FieldGroup>
                )}
                {currentStep === 2 && (
                  <div>
                    <Alert className="mb-3 text-yellow-400">
                      <TriangleExclamationPoint />
                      <AlertTitle>Important Note</AlertTitle>
                      <div className="flex flex-col">
                        <AlertDescription className="text-yellow-400">
                          1. JavaScript and npm are selected by default for
                          JS/TS frameworks. Scroll down to customize them.
                        </AlertDescription>
                        <AlertDescription className="text-yellow-400">
                          2. IMPORTANT: Run "npm install" after creating any
                          node js application in order to install node_modules
                        </AlertDescription>
                      </div>
                    </Alert>

                    <div>
                      <FieldLabel className="pb-2 text-lg font-medium">
                        Choose Framework
                      </FieldLabel>
                      <FrameworkSearch
                        setSelected={setSelected}
                        selected={selected}
                      />
                    </div>

                    {selected && ["react", "next"].includes(selected) && (
                      <>
                        {/* Choose Language */}
                        <div className="pb-1">
                          <FieldLabel className="pt-3 pb-2 text-lg font-medium">
                            Choose Language
                          </FieldLabel>
                          <RadioGroup
                            defaultValue="Javascript"
                            className="w-fit flex gap-6"
                            required
                            value={language}
                            onValueChange={setLanguage}
                          >
                            <div className="flex items-center gap-1.5">
                              <RadioGroupItem value="Javascript" id="lang-js" />
                              <Label htmlFor="lang-js">JavaScript</Label>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <RadioGroupItem value="Typescript" id="lang-ts" />
                              <Label htmlFor="lang-ts">TypeScript</Label>
                            </div>
                          </RadioGroup>
                        </div>

                        {/* Choose Package Manager */}
                        <div className="pb-4">
                          <FieldLabel className="pt-3 pb-2 text-lg font-medium">
                            Choose Package Manager
                          </FieldLabel>
                          <RadioGroup
                            defaultValue="npm"
                            className="w-fit flex gap-6"
                            required
                            value={packMan}
                            onValueChange={setPackMan}
                          >
                            <div className="flex items-center gap-1.5">
                              <RadioGroupItem value="npm" id="pm-npm" />
                              <Label htmlFor="pm-npm">npm</Label>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <RadioGroupItem
                                value="pnpm"
                                id="pm-yarn"
                                disabled={true}
                              />
                              <Label
                                htmlFor="pm-pnpm"
                                className="text-zinc-400"
                              >
                                pnpm
                              </Label>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <RadioGroupItem
                                value="bun"
                                id="pm-bun"
                                disabled={true}
                              />
                              <Label htmlFor="pm-bun" className="text-zinc-400">
                                bun
                              </Label>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <RadioGroupItem
                                value="yarn"
                                id="pm-yarn"
                                disabled={true}
                              />
                              <Label
                                htmlFor="pm-yarn"
                                className="text-zinc-400"
                              >
                                yarn
                              </Label>
                            </div>
                          </RadioGroup>
                        </div>
                      </>
                    )}

                    <Alert className="mt-2">
                      <InfoIcon />
                      <AlertTitle>Important Note</AlertTitle>
                      <AlertDescription>
                        In all the versions, Redis comes pre-installed. You can
                        directly start accessing it from the terminal in the
                        Console.
                      </AlertDescription>
                    </Alert>
                  </div>
                )}
                {currentStep === 3 && (
                  <div>
                    <Alert variant={"destructive"}>
                      <InfoIcon />
                      <AlertTitle>Important Note</AlertTitle>
                      <AlertDescription>
                        This feature is currently under-development, though you
                        can experience it after creating and entering the
                        project console.
                      </AlertDescription>
                    </Alert>
                  </div>
                )}
                {currentStep === 4 && (
                  <div>
                    <Alert variant={"destructive"}>
                      <InfoIcon />
                      <AlertTitle>Important Note</AlertTitle>
                      <AlertDescription>
                        Make sure to review each and every detail properly as
                        you won't be able to make any sort of changes after you
                        create the project. The changes are irreversible once
                        you hit "Create Project"
                      </AlertDescription>
                    </Alert>
                    <FieldLabel className="pb-3 pt-3 text-lg font-medium">
                      Review your Details
                    </FieldLabel>
                    <div className="flex flex-col gap-5">
                      <Field>
                        <Label htmlFor="project-title">Project Title</Label>
                        <Input
                          id="project-title"
                          name="project-title"
                          placeholder="e.g. Blogging App"
                          disabled={true}
                          required={true}
                          value={title}
                        />
                      </Field>
                      <Field>
                        <Label htmlFor="project-desc">
                          Project Description
                        </Label>
                        <Textarea
                          id="project-desc"
                          name="project-desc"
                          disabled={true}
                          placeholder="Describe your project in brief..."
                          className="resize-none h-27"
                          required={true}
                          value={description}
                        />
                      </Field>
                      <Field>
                        <Label htmlFor="project-title">Project Code Name</Label>
                        <Input
                          id="project-title"
                          name="project-title"
                          placeholder="e.g. Blogging App"
                          disabled={true}
                          required={true}
                          value={codeName}
                        />
                      </Field>
                      <div className="flex justify-between text-zinc-400">
                        <FieldLabel className="text-md">
                          Selected Techstack: {selected}
                        </FieldLabel>
                        <FieldLabel className="text-md">
                          Language: {language}
                        </FieldLabel>
                        <FieldLabel className="text-md">
                          Package Manager: {packMan}
                        </FieldLabel>
                      </div>
                    </div>
                  </div>
                )}
              </main>
            </div>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
};
