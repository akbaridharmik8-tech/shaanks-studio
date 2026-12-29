import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { ProjectBrief } from "@/components/ui/ProjectBrief";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className="studio-page">
      <Header />
      <ProjectBrief>
        <main id="main" className="min-h-svh pt-24">{children}</main>
      </ProjectBrief>
      <Footer />
    </div>
  );
}
