import Link from "next/link";
import { Suspense } from "react";
import { SignoutButton } from "@/components/SignoutButton";
import { VerifyEmailCard } from "@/components/verify-email-card";

export default function DashboardPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center space-y-4">
            <h1 className="font-bold text-2xl">Dashboard</h1>
            <Suspense>
                <VerifyEmailCard />
            </Suspense>
            <Link href="/profile">Profile</Link>
            <SignoutButton description="Sign out" />
        </div>
    );
}
