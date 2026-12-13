import { Sidebar } from "@/components/common/Sidebar";
import { Header } from "@/components/common/Header";
import { MobileTabBar } from "@/components/common/MobileTabBar";
import Providers from "@/components/common/Providers";

export function AppFrame({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <div className="min-h-[100dvh] bg-ink">
        <Sidebar />
        <div className="lg:pl-[240px]">
          <Header />
          <main id="main">{children}</main>
        </div>
        <MobileTabBar />
      </div>
    </Providers>
  );
}
