"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, User2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { UploadButton } from "@/lib/uploadthing";

const updateProfileSchema = z.object({
    name: z.string().min(2, {
        message: "Name must be at least 2 characters.",
    }),
    image: z.string().optional(),
});

export function ProfileCard({
    name,
    image,
    email,
}: {
    name: string;
    image?: string | null;
    email: string;
}) {
    const [errorUpload, setErrorUpload] = useState<string | null>(null);
    const [successUpload, setSuccessUpload] = useState<string | null>(null);
    const [loading, startTransition] = useTransition();
    const [errorSave, setErrorSave] = useState<string | null>(null);
    const [successSave, setSuccessSave] = useState<string | null>(null);
    const router = useRouter();
    const form = useForm<z.infer<typeof updateProfileSchema>>({
        resolver: zodResolver(updateProfileSchema),
        defaultValues: {
            name,
            image: image || "",
        },
    });

    function onSubmit(values: z.infer<typeof updateProfileSchema>) {
        setErrorSave(null);
        setSuccessSave(null);

        startTransition(async () => {
            try {
                const { error: updateProfileError } =
                    await authClient.updateUser({
                        name: values.name,
                        image: values.image,
                    });

                if (updateProfileError) {
                    setErrorSave(
                        updateProfileError.message || "Something went wrong"
                    );
                } else {
                    setSuccessSave("Profile updated successfully");
                    router.refresh();
                }
            } catch {
                setErrorSave("Something went wrong");
            }
        });
    }

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <User2Icon className="size-4" /> Profile Information
                </CardTitle>
                <CardDescription>
                    Update your personal information and display name.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form
                        className="space-y-4"
                        onSubmit={form.handleSubmit(onSubmit)}
                    >
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input
                                    className="text-sm shadow-none"
                                    defaultValue={email}
                                    disabled
                                    readOnly
                                />
                            </FormControl>
                            <FormDescription>
                                Your email address cannot be changed.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>

                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input
                                            className="text-sm shadow-none"
                                            placeholder="John Doe"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        This is your public display name.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="name"
                            render={() => (
                                <FormItem>
                                    <FormLabel>Avatar</FormLabel>
                                    <FormControl>
                                        <UploadButton
                                            endpoint="imageUploader"
                                            onClientUploadComplete={(res) => {
                                                form.setValue(
                                                    "image",
                                                    res[0].ufsUrl
                                                );
                                                setSuccessUpload(
                                                    "Avatar uploaded successfully"
                                                );
                                                setErrorUpload(null);
                                            }}
                                            onUploadError={(error: Error) => {
                                                setErrorUpload(error.message);
                                                setSuccessUpload(null);
                                            }}
                                        />
                                    </FormControl>
                                    {errorUpload && (
                                        <FormMessage>{errorUpload}</FormMessage>
                                    )}
                                    {successUpload && (
                                        <FormMessage className="text-green-500">
                                            {successUpload}
                                        </FormMessage>
                                    )}
                                </FormItem>
                            )}
                        />

                        {successUpload && (
                            <Avatar className="mb-4 size-20 lg:size-24">
                                <AvatarImage
                                    className="object-cover"
                                    src={form.watch("image")}
                                />
                            </Avatar>
                        )}

                        {errorSave && <FormMessage>{errorSave}</FormMessage>}
                        {successSave && (
                            <FormMessage className="text-green-500">
                                {successSave}
                            </FormMessage>
                        )}

                        <Button disabled={loading} type="submit">
                            {loading ? (
                                <>
                                    <Loader2Icon className="animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                "Save changes"
                            )}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
