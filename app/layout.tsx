import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
const robotoHeading = Roboto({subsets:['latin'],variable:'--font-heading'});

const inter = Inter({subsets:['latin'],variable:'--font-sans'});


export const metadata: Metadata = {
  title: "Productor | Your personal productivity operating system.",
  description: "Track. Reflect. Improve.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased",  inter.variable,  "font-sans", robotoHeading.variable)}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
        {children}
        <Toaster />
        </TooltipProvider></body>
    </html>
  );
}
