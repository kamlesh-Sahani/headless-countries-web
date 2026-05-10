import Sidebar from "@/components/Sidebar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 md:p-12 max-w-4xl pb-24 bg-[#09090b]">
        <div className="space-y-6">
          {children}
        </div>
      </main>
    </div>
  );
}
