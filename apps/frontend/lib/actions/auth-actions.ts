"use server"

import { headers } from "next/headers";
import { auth } from "../auth";
import { redirect } from "next/navigation";

export const signUp = async (name: string, email: string, password: string) => {
    const result = await auth.api.signUpEmail({
        body: {
            name,
            email,
            password,
            callbackURL: '/dashboard',
        },
    });
    return result;
};

export const signIn = async (email: string, password: string) => {
  const result = await auth.api.signInEmail({
    body: {
      email,
      password,
      callbackURL: "/dashboard",
    },
  });
  return result;
};

export const signOut = async () => {
    const result = await auth.api.signOut({
        headers: await headers()
    });
    return result;
};

export const signInSocialAuth = async (provider: "google" | "github") => {
    const {url} = await auth.api.signInSocial({
        body: {
            provider,
            callbackURL: "/dashboard",
        },
    });
    return url;
};