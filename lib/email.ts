"use server";

import { Resend } from "resend";
import { envClient } from "./env/client";
import { envServer } from "./env/server";

const resend = new Resend(envServer.RESEND_API_KEY);

type SendEmailProps = {
    to: string;
    subject: string;
    text: string;
};

export async function sendEmail({ to, subject, text }: SendEmailProps) {
    await resend.emails.send({
        from: `${envClient.NEXT_PUBLIC_APP_NAME} <do-not-reply@email.captomatic.pro>`,
        to,
        subject,
        text,
    });
}
