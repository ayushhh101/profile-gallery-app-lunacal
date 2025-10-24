import { ProfileWidget } from "@/components/profile-widget";
import { GalleryWidget } from "@/components/gallery-widget";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-4 sm:py-6 lg:py-8">
        {/* Mobile: Single column, Desktop: Two columns with empty left side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 min-h-screen">
          {/* Left side - Empty for laptop, hidden for mobile */}
          <div className="hidden lg:flex lg:items-center lg:justify-center">
          
          </div>

          {/* Right side - Widgets */}
          <div className="flex flex-col gap-4 sm:gap-6 animate-slide-in-right">
            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <ProfileWidget />
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <GalleryWidget />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}