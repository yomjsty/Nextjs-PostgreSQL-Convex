"use client";

import Image from "next/image";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import logo from "@/public/next.svg";
// import { ModeToggle } from "@/components/mode-toggle";
import { UserButton } from "./UserButton";
import { buttonVariants } from "./ui/button";

const navbarLinks = [
    {
        name: "Home",
        href: "/",
    },
    {
        name: "Dashboard",
        href: "/dashboard",
    },
];

export function Navbar() {
    const { data: session, isPending } = authClient.useSession();

    return (
        <div className="sticky top-0 z-50 w-full border-border border-b backdrop-blur-3xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
                <div>
                    <Link className="flex items-center gap-2" href="/">
                        <Image
                            alt="logo"
                            className="h-auto w-8 dark:invert"
                            height={100}
                            priority
                            src={logo}
                            width={100}
                        />
                    </Link>
                </div>
                <div className="hidden items-center gap-2 md:flex">
                    {navbarLinks.map((link) => (
                        <Link
                            className={cn(buttonVariants({ variant: "link" }))}
                            href={link.href}
                            key={link.name}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
                <div className="flex items-center gap-4">
                    {session && <UserButton user={session.user} />}
                    {!(isPending || session) && (
                        <Link
                            className={cn(
                                buttonVariants({ variant: "default" })
                            )}
                            href="/login"
                        >
                            Get Started
                        </Link>
                    )}
                    {/* <ModeToggle /> */}
                </div>
            </div>
        </div>
    );
}
