import { auth } from "@/lib/auth"
import { SignUpPageClient } from "./signup-page"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

const SignUpPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if(!session) return <SignUpPageClient/>
    else redirect("/dashboard");
}

export default SignUpPage