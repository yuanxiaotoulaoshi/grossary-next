'use client';
import "@/styles/globals.css";
import { ReduxProvider } from '@/store/Provider';
import { I18nextProvider } from "react-i18next";
import { GoogleOAuthProvider } from '@react-oauth/google';
import i18n from "@/locales";
import AppLayout from '@/components/AppLayout';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const clientId = '194654843404-ti5e6v4it68kr3dksjdmnqf08tthqti0.apps.googleusercontent.com'
    return (
            <html lang="en">
                <body>
                    <GoogleOAuthProvider clientId={clientId}>
                        <ReduxProvider>
                            <I18nextProvider i18n={i18n}>
                                <AppLayout>
                                    {children}
                                </AppLayout>
                            </I18nextProvider>
                        </ReduxProvider>
                    </GoogleOAuthProvider>
                </body>
            </html>
    );
}
