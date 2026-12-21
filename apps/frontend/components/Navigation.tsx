import { auth } from "@/lib/auth";
import { Navbar } from "./navbar";
import NavBarSecond from "./navbarSecond";

type Session = typeof auth.$Infer.Session;

const Navigation = ({session}: {session: Session | null}) => {
    return (
        <>
            {session ? <NavBarSecond/> : <Navbar/>}
        </>
    )
};

export default Navigation;