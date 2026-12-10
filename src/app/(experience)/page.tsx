import { FeaturedProjects } from "@/components/dashboard/featured-projects";
import { ModuleGrid } from "@/components/dashboard/module-grid";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { ModulePage } from "@/components/shared/module-page";
import { profile } from "@/data/profile";

export default function DashboardPage() {
  return (
    <ModulePage
      eyebrow="MARY.OS > dashboard"
      title="Welcome to MARY.OS"
      description={`The digital interface of ${profile.name}. Choose a module to start exploring.`}
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <ProfileCard />
        </div>
        <div className="lg:col-span-3">
          <FeaturedProjects />
        </div>
      </div>
      <ModuleGrid />
    </ModulePage>
  );
}
