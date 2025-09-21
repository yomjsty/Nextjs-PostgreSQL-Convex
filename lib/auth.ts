import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { fetchMutation } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import prisma from "@/lib/prisma";
import { sendEmail } from "./email";
import { envServer } from "./env/server";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
        async sendResetPassword({ user, url }) {
            await sendEmail({
                to: user.email,
                subject: "Reset your password",
                text: `Click the link below to reset your password: ${url}`,
            });
        },
    },
    emailVerification: {
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        async sendVerificationEmail({ user, url }) {
            await sendEmail({
                to: user.email,
                subject: "Verify your account",
                text: `Click the link below to verify your account: ${url}`,
            });
        },
    },
    session: {
        cookieCache: {
            enabled: true,
            maxAge: 12 * 60 * 60,
        },
    },
    socialProviders: {
        github: {
            clientId: envServer.GITHUB_CLIENT_ID,
            clientSecret: envServer.GITHUB_CLIENT_SECRET,
        },
    },
    databaseHooks: {
        user: {
            create: {
                after: async (user) => {
                    await fetchMutation(api.users.add, {
                        userId: user.id,
                    });
                },
            },
        },
    },
    plugins: [nextCookies()],
});
