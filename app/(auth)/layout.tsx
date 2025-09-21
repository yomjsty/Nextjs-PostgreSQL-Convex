import Image from "next/image";
import Link from "next/link";
import logo from "@/public/next.svg";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen font-sans">
            <div className="relative hidden overflow-hidden bg-accent lg:flex lg:w-1/2">
                <div className="relative z-10 flex w-full flex-col justify-between gap-y-12 px-12 py-12">
                    <Link className="flex items-center" href="/">
                        <Image
                            alt="Next.js"
                            height={72}
                            src={logo}
                            width={72}
                        />
                    </Link>

                    <div className="flex flex-1 flex-col justify-center">
                        <h2 className="mb-4 text-4xl leading-tight">
                            Effortlessly manage your team and operations.
                        </h2>
                        <p className="text-lg leading-relaxed">
                            Log in to access your CRM dashboard and manage your
                            team.
                        </p>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <span>Copyright © 2025 Frello Enterprises LTD.</span>
                        <span className="cursor-pointer">Privacy Policy</span>
                    </div>
                </div>
            </div>

            <div className="flex w-full items-center justify-center p-8 lg:w-1/2">
                <div className="w-full max-w-md space-y-8">
                    <div className="mb-4 text-center lg:hidden">
                        <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-lg">
                            <Image
                                alt="Next.js"
                                height={72}
                                src={logo}
                                width={72}
                            />
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
