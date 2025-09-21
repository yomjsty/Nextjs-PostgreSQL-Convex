"use client";

import { Loader2Icon } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "./ui/button";

export function VerifyEmailButton({ email }: { email: string }) {
    const [loading, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [countdown, setCountdown] = useState<number | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    function startCountdown() {
        setCountdown(10);
        intervalRef.current = setInterval(() => {
            setCountdown((prev) => {
                if (prev === null || prev <= 1) {
                    if (intervalRef.current) {
                        clearInterval(intervalRef.current);
                        intervalRef.current = null;
                    }
                    return null;
                }
                return prev - 1;
            });
        }, 1000);
    }

    function handleVerifyEmail() {
        setError(null);
        setCountdown(null);

        startTransition(async () => {
            try {
                const { error: sendVerificationEmailError } =
                    await authClient.sendVerificationEmail({
                        email,
                        callbackURL: "/email-verified",
                    });

                if (sendVerificationEmailError) {
                    setError(
                        sendVerificationEmailError.message ||
                            "Something went wrong"
                    );
                } else {
                    toast.success("Verification email sent");
                }

                // Start countdown after any result (success or error)
                startCountdown();
            } catch {
                setError("Something went wrong");
                // Start countdown even on catch error
                startCountdown();
            }
        });
    }

    return (
        <div className="">
            <Button
                disabled={loading || countdown !== null}
                onClick={handleVerifyEmail}
            >
                {(() => {
                    if (loading) {
                        return (
                            <>
                                <Loader2Icon className="animate-spin" />
                                Sending...
                            </>
                        );
                    }
                    if (countdown !== null) {
                        return `Resend in ${countdown}s`;
                    }
                    return "Send verification email";
                })()}
            </Button>
            {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
    );
}
