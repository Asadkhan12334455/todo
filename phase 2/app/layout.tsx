import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Todo App - Production Grade',
    description: 'A production-grade todo application built with spec-driven development using Next.js, TypeScript, Tailwind CSS, and Zod',
    keywords: ['todo', 'task management', 'productivity', 'next.js', 'typescript'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
