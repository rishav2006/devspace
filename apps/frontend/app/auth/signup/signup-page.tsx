"use client";

import Image from "next/image";
import Link from "next/link";
import authImage from "@/public/auth-image.png";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Geist_Mono } from "next/font/google";
import { useState } from "react";
import { signInSocialAuth, signUp } from "@/lib/actions/auth-actions";
import { redirect, useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const SignUpPageClient = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();


  const onEmailSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await signUp(name, email, password);
      if (!result.user) {
        setError("Error Signing Up. Please try again later.");
        return;
      }
      router.push("/dashboard");
    } catch (err) {
      setError(
        `Authentication error: ${
          err instanceof Error ? err.message : "Unknown error"
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSocialAuth = async (provider: "github" | "google") => {
    setLoading(true);
    setError("");
    try{
      const url = await signInSocialAuth(provider);
      if(url) window.location.href = url;
    }catch(err){
      setError(
        `Error authenticating with ${provider}: ${
          err instanceof Error ? err.message : "Unknown error"
        }`
      );
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-5.0625rem)] w-full flex-col lg:flex-row">
      {/* Left Form Section */}
      <div className="flex w-full flex-col items-center justify-center border-zinc-800 bg-zinc-950 px-6 py-10 text-white lg:w-1/2 lg:border-r">
        <div className={cn("flex w-full max-w-sm flex-col gap-6")}>
          <Card className="border-zinc-800 bg-zinc-950 text-white">
            <CardHeader className="space-y-1.5 text-center">
              <CardTitle className={`text-xl ${geistMono.className}`}>
                Create an account
              </CardTitle>
              <CardDescription className="text-sm text-zinc-400">
                Sign up with your Google or GitHub account
              </CardDescription>
            </CardHeader>

            <CardContent>
              <FieldGroup className="gap-5">
                <Field className="flex flex-col gap-2.5">
                  <Button
                    variant="outline"
                    type="button"
                    className="w-full border-zinc-800 bg-zinc-900 text-white hover:bg-zinc-800 hover:text-white"
                    onClick={() => handleSocialAuth("google")}
                    disabled={loading}
                  >
                    <svg
                      xmlns="http://w3.org"
                      viewBox="0 0 24 24"
                      className="mr-2 size-4"
                    >
                      <path
                        d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                        fill="currentColor"
                      />
                    </svg>
                    {loading ? <><Spinner/> Signing up with Google</> : <>Sign up with Google</>}
                  </Button>
                  <Button
                    variant="outline"
                    type="button"
                    className="w-full border-zinc-800 bg-zinc-900 text-white hover:bg-zinc-800 hover:text-white"
                    onClick={() => handleSocialAuth("github")}
                    disabled={loading}
                  >
                    <svg
                      xmlns="http://w3.org"
                      viewBox="0 0 24 24"
                      className="mr-2 size-4"
                    >
                      <path
                        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                        fill="currentColor"
                      />
                    </svg>
                    {loading ? <><Spinner/> Signing up with Github</> : <>Sign up with Github</>}
                  </Button>
                </Field>

                {/* Divider */}
                <FieldSeparator className="my-1 *:data-[slot=field-separator-content]:bg-zinc-950 *:data-[slot=field-separator-content]:px-2 *:data-[slot=field-separator-content]:text-zinc-400">
                  Or continue with
                </FieldSeparator>

                {/* Email Form with Proper Vertical Gap */}
                <form
                  onSubmit={onEmailSubmitHandler}
                  className="flex flex-col gap-4"
                >
                  <Field className="flex flex-col gap-2">
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      required
                      suppressHydrationWarning
                      onChange={(e) => setName(e.target.value)}
                      value={name}
                      className="border-zinc-800 bg-zinc-900 text-white placeholder:text-zinc-500"
                    />
                  </Field>

                  <Field className="flex flex-col gap-2">
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                      suppressHydrationWarning
                      onChange={(e) => setEmail(e.target.value)}
                      value={email}
                      className="border-zinc-800 bg-zinc-900 text-white placeholder:text-zinc-500"
                    />
                  </Field>

                  <Field className="flex flex-col gap-2">
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      required
                      suppressHydrationWarning
                      placeholder="Your Password..."
                      onChange={(e) => setPassword(e.target.value)}
                      value={password}
                      className="border-zinc-800 bg-zinc-900 text-white placeholder:text-zinc-500"
                    />
                  </Field>

                  {error && (
                    <p className="text-center text-sm text-red-400">{error}</p>
                  )}

                  <Field className="mt-2 flex flex-col gap-3">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full cursor-pointer bg-white text-black hover:bg-zinc-200"
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <Spinner /> Creating Account...
                        </span>
                      ) : (
                        "Create Account"
                      )}
                    </Button>
                    <FieldDescription className="text-center text-sm text-zinc-400">
                      Already have an account?{" "}
                      <Link
                        href="/auth/signin"
                        className="text-white underline underline-offset-4 hover:text-zinc-200"
                      >
                        Login
                      </Link>
                    </FieldDescription>
                  </Field>
                </form>
              </FieldGroup>
            </CardContent>
          </Card>

          <FieldDescription className="px-6 text-center text-xs leading-relaxed text-zinc-500">
            By clicking continue, you agree to our{" "}
            <Link href="/terms" className="underline hover:text-zinc-300">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline hover:text-zinc-300">
              Privacy Policy
            </Link>
            .
          </FieldDescription>
        </div>
      </div>

      {/* Right Image Section */}
      <div className="relative hidden bg-zinc-900 text-white lg:block lg:w-1/2">
        <Image
          src={authImage}
          alt="Devspace authentication background"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
};
