import { Resend } from 'resend';

export const emailConfig = {
    RESEND_API_KEY: process.env.RESEND_API_KEY as string,
    EMAIL_FROM: process.env.EMAIL_FROM as string,
    EMAIL_FROM_NAME: process.env.EMAIL_FROM_NAME as string,
    CLIENT_URL: process.env.CLIENT_URL as string,
    CLIENT_URL_LOCAL: process.env.CLIENT_URL_LOCAL as string,
    BRAND_NAME: "Only Vibes",
}

export const resendClient = new Resend(emailConfig.RESEND_API_KEY);

