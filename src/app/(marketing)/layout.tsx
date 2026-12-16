import { Footer } from "@/components/site/general/navigations/footer";
import { Navbar } from "@/components/site/general/navigations/navbar";
import type { ReactNode } from "react";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a> */}


      <main id="main-content" className="flex-1">
        <Navbar/>
        {children}
        <Footer/>
      </main>

    </div>
  );
}