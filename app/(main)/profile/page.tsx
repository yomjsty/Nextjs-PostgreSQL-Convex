import { Loader2Icon } from "lucide-react";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { VerifyEmailCard } from "@/components/verify-email-card";
import { getServerSession } from "@/lib/get-session";
import prisma from "@/lib/prisma";
import { ChangePasswordCard } from "./_components/change-password-card";
import { ProfileCard } from "./_components/profile-card";

export default function ProfileRoute() {
    return (
        <Suspense
            fallback={
                <div className="flex items-center justify-center py-24">
                    <Loader2Icon className="size-12 animate-spin" />
                </div>
            }
        >
            <ProfilePage />
        </Suspense>
    );
}

async function ProfilePage() {
    const session = await getServerSession();

    const user = session?.user;

    if (!user) {
        redirect("/login");
    }

    const isPasswordSet = await prisma.account.findFirst({
        where: {
            userId: user.id,
            password: {
                not: null,
            },
        },
    });

    return (
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center space-y-4 px-4 py-10">
            <VerifyEmailCard />
            <Card className="w-full">
                <CardContent className="flex flex-col items-center justify-center">
                    <Avatar className="mb-4 size-20 lg:size-24">
                        <AvatarImage
                            className="object-cover"
                            src={user.image || ""}
                        />
                        <AvatarFallback className="text-3xl">
                            {user.name.charAt(0)}
                        </AvatarFallback>
                    </Avatar>
                    <h1 className="font-semibold text-xl">{user.name}</h1>
                    <p className="text-muted-foreground text-sm">
                        {user.email}
                    </p>
                </CardContent>
            </Card>
            <ProfileCard
                email={user.email}
                image={user.image}
                name={user.name}
            />
            <ChangePasswordCard isPasswordSet={!!isPasswordSet} />
        </div>
    );
}
