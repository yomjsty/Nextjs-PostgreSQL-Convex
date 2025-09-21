"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon, Loader2Icon, LockIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import {
    type ChangePasswordSchemaType,
    changePasswordSchema,
} from "@/lib/schema";

export function ChangePasswordCard({
    isPasswordSet,
}: {
    isPasswordSet: boolean;
}) {
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <LockIcon className="size-4" />{" "}
                    {isPasswordSet ? "Change Password" : "Set Password"}
                </CardTitle>
                <CardDescription>
                    {isPasswordSet
                        ? "Update your password."
                        : "Set your password."}
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isPasswordSet ? (
                    <ChangePasswordForm />
                ) : (
                    <p className="">
                        You just logged in with social login. To set a password,
                        please logout and do the forgot password flow.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}

function ChangePasswordForm() {
    const [isVisibleCurrentPassword, setIsVisibleCurrentPassword] =
        useState<boolean>(false);
    const toggleVisibilityCurrentPassword = () =>
        setIsVisibleCurrentPassword((prevState) => !prevState);
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const toggleVisibility = () => setIsVisible((prevState) => !prevState);
    const [loading, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const form = useForm<ChangePasswordSchemaType>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmNewPassword: "",
            revokeOtherSessions: false,
        },
    });

    function onSubmit(values: ChangePasswordSchemaType) {
        setError(null);
        setSuccess(null);

        startTransition(async () => {
            try {
                const { error: changePasswordError } =
                    await authClient.changePassword({
                        newPassword: values.newPassword,
                        currentPassword: values.currentPassword,
                        revokeOtherSessions: values.revokeOtherSessions,
                    });
                if (changePasswordError) {
                    setError(
                        changePasswordError.message || "Something went wrong"
                    );
                } else {
                    setSuccess("Password changed successfully");
                    form.reset();
                }
            } catch {
                setError("Something went wrong");
            }
        });
    }

    return (
        <Form {...form}>
            <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                <FormField
                    control={form.control}
                    name="currentPassword"
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center">
                                <FormLabel htmlFor="currentPassword">
                                    Current Password
                                </FormLabel>
                            </div>
                            <FormControl>
                                <div className="relative">
                                    <Input
                                        className="pe-9 text-sm shadow-none"
                                        {...field}
                                        placeholder="Enter current password"
                                        type={
                                            isVisibleCurrentPassword
                                                ? "text"
                                                : "password"
                                        }
                                    />
                                    <button
                                        aria-controls="password"
                                        aria-label={
                                            isVisibleCurrentPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        aria-pressed={isVisibleCurrentPassword}
                                        className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:text-foreground focus:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                                        onClick={
                                            toggleVisibilityCurrentPassword
                                        }
                                        type="button"
                                    >
                                        {isVisibleCurrentPassword ? (
                                            <EyeOffIcon
                                                aria-hidden="true"
                                                size={16}
                                            />
                                        ) : (
                                            <EyeIcon
                                                aria-hidden="true"
                                                size={16}
                                            />
                                        )}
                                    </button>
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center">
                                <FormLabel htmlFor="password">
                                    New Password
                                </FormLabel>
                            </div>
                            <FormControl>
                                <div className="relative">
                                    <Input
                                        className="pe-9 text-sm shadow-none"
                                        {...field}
                                        placeholder="Enter new password"
                                        type={isVisible ? "text" : "password"}
                                    />
                                    <button
                                        aria-controls="password"
                                        aria-label={
                                            isVisible
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        aria-pressed={isVisible}
                                        className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:text-foreground focus:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                                        onClick={toggleVisibility}
                                        type="button"
                                    >
                                        {isVisible ? (
                                            <EyeOffIcon
                                                aria-hidden="true"
                                                size={16}
                                            />
                                        ) : (
                                            <EyeIcon
                                                aria-hidden="true"
                                                size={16}
                                            />
                                        )}
                                    </button>
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="confirmNewPassword"
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center">
                                <FormLabel htmlFor="password">
                                    Confirm New Password
                                </FormLabel>
                            </div>
                            <FormControl>
                                <div className="relative">
                                    <Input
                                        className="pe-9 text-sm shadow-none"
                                        {...field}
                                        placeholder="Enter confirm new password"
                                        type={isVisible ? "text" : "password"}
                                    />
                                    <button
                                        aria-controls="password"
                                        aria-label={
                                            isVisible
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        aria-pressed={isVisible}
                                        className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:text-foreground focus:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                                        onClick={toggleVisibility}
                                        type="button"
                                    >
                                        {isVisible ? (
                                            <EyeOffIcon
                                                aria-hidden="true"
                                                size={16}
                                            />
                                        ) : (
                                            <EyeIcon
                                                aria-hidden="true"
                                                size={16}
                                            />
                                        )}
                                    </button>
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="revokeOtherSessions"
                    render={({ field }) => (
                        <FormItem className="flex items-center gap-2">
                            <FormControl>
                                <Checkbox
                                    checked={field.value}
                                    id="revokeOtherSessions"
                                    name={field.name}
                                    onCheckedChange={field.onChange}
                                    ref={field.ref}
                                />
                            </FormControl>
                            <FormLabel
                                className="text-muted-foreground"
                                htmlFor="revokeOtherSessions"
                            >
                                Revoke Other Sessions
                            </FormLabel>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                {success && <p className="text-green-500 text-sm">{success}</p>}
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <Button disabled={loading} type="submit">
                    {loading ? (
                        <>
                            <Loader2Icon className="animate-spin" />
                            Changing password...
                        </>
                    ) : (
                        "Change Password"
                    )}
                </Button>
            </form>
        </Form>
    );
}
