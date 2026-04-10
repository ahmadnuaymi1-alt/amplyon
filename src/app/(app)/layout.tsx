import { AppSidebar } from "@/components/app-sidebar";
import { TopBar } from "@/components/top-bar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-[#030303]" />

      <div className="relative z-10 flex min-h-screen">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />
          <main className="flex-1 px-8 py-6 overflow-auto">{children}</main>
        </div>
      </div>
    </>
  );
}
