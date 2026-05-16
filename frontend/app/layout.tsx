import { TelegramProvider } from "./providers/telegram.provider";
import { AppProvider } from "./providers/app.provider";
import "./globals.css";
import { Footer } from "@/widgets/footer";
import { Modal } from "@/shared/components/modal";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <AppProvider>
          <TelegramProvider>
            <div  className="flex flex-col px-7 bg-bg pt-5 pb-[74px]">
            {children}
            </div>
            <Modal/>
            <Footer />
            
          </TelegramProvider>
        </AppProvider>
      </body>
    </html>
  );
}
