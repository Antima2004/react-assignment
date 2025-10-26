import { ProfileWidget } from "../components/ProfileWidget";
import { GalleryWidget } from "../components/GalleryWidget";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left half - empty but responsive */}
          <div className="hidden lg:block"></div>
          
          {/* Right half - widgets */}
          <div className="space-y-6">
            <ProfileWidget />
            <GalleryWidget />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;