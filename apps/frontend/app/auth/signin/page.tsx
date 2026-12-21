import { auth } from "@/lib/auth"
import { SignInPageClient } from "./signin-page"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

const SignInPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if(!session) return <SignInPageClient/>
    else redirect("/dashboard");
}

export default SignInPage