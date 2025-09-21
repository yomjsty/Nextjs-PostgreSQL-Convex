import { MailIcon } from "lucide-react";
import { getServerSession } from "@/lib/get-session";
import { Card, CardContent } from "./ui/card";
import { VerifyEmailButton } from "./verify-email-button";

export async function VerifyEmailCard() {
    const session = await getServerSession();

    if (!session) {
        return null;
    }

    if (session.user.emailVerified) {
        return null;
    }

    return (
        <div className="flex flex-col items-center justify-center">
            <Card className="bg-amber-500/20 p-0">
                <CardContent className="flex items-center justify-between gap-4 px-4 py-3">
                    <div className="flex items-center gap-4 text-amber-700 text-sm md:text-base">
                        <MailIcon className="size-4 shrink-0" /> You need to
                        verify your email to access all the features.
                    </div>
                    <VerifyEmailButton email={session.user.email} />
                </CardContent>
            </Card>
        </div>
    );
}
