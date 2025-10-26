import { useState } from "react";
import { CircleQuestionMark, Table, ArrowLeft,  ArrowRight, Plus } from "lucide-react";

const defaultImages = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400&h=400&fit=crop",
];

export const GalleryWidget = () => {
  const [images, setImages] = useState(defaultImages);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAddImage = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setImages([...images, event.target?.result as string]);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 3));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(images.length - 3, prev + 3));
  };

  const visibleImages = images.slice(currentIndex, currentIndex + 3);
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex + 3 < images.length;

  return (
    <div className="bg-widget border border-widget-border rounded-[2rem] p-6 shadow-lg">
      <div className="flex items-center gap-4 mb-6">
        <button className="p-3 rounded-full">
          <CircleQuestionMark className="w-5 h-5 text-muted-foreground" />
        </button>
        
        <div className="px-8 py-3 bg-tab-active rounded-[1.5rem]">
          <span className="text-foreground font-medium">Gallery</span>
        </div>

        <div className="flex-1 flex justify-end items-center gap-3">
          <button
            onClick={handleAddImage}
            className="px-6 py-3 bg-card hover:bg-accent rounded-[1.5rem] flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4 text-foreground" />
            <span className="text-foreground font-medium text-sm">ADD IMAGE</span>
          </button>

          <button
            onClick={handlePrevious}
            disabled={!canGoPrev}
            className={`p-3 rounded-full transition-colors ${
              canGoPrev
                ? "bg-card hover:bg-accent"
                : "bg-card/50 cursor-not-allowed"
            }`}
          >
            <ArrowLeft className={`w-5 h-5 ${canGoPrev ? "text-foreground" : "text-muted-foreground/30"}`} />
          </button>

          <button
            onClick={handleNext}
            disabled={!canGoNext}
            className={`p-3 rounded-full transition-colors ${
              canGoNext
                ? "bg-card hover:bg-accent"
                : "bg-card/50 cursor-not-allowed"
            }`}
          >
            <ArrowRight className={`w-5 h-5 ${canGoNext ? "text-foreground" : "text-muted-foreground/30"}`} />
          </button>
        </div>
      </div>

      <div className="flex gap-4">
        <button className="p-3 rounded-full">
          <Table className="w-6 h-6 text-muted-foreground" />
        </button>
        
        <div className="flex-1 grid grid-cols-3 gap-4">
          {visibleImages.map((image, idx) => (
            <div
              key={currentIndex + idx}
              className="aspect-square rounded-2xl overflow-hidden bg-card"
            >
              <img
                src={image}
                alt={`Gallery image ${currentIndex + idx + 1}`}
                className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-110 transition-all duration-300 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
