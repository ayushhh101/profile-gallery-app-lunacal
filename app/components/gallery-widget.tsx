"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, HelpCircle, Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const initialImages = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=300&fit=crop",
];

export function GalleryWidget() {
  const [images, setImages] = useState<string[]>(initialImages);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth < 640 ? 200 : 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newImageUrls = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      setImages([...images, ...newImageUrls]);
      toast({
        title: "Images added",
        description: `${files.length} image(s) added to gallery`,
      });
    }
  };

  const removeImage = (indexToRemove: number) => {
    setImages(images.filter((_, index) => index !== indexToRemove));
    toast({
      title: "Image removed",
      description: "Image has been removed from gallery",
    });
  };

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-widget rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-widget-lg"
      >
        {/* Header */}
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
        </div>

        {/* Controls - responsive layout */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
          <div className="bg-tab-inactive rounded-xl sm:rounded-2xl px-4 sm:px-8 py-2 sm:py-3">
            <span className="text-foreground font-medium text-sm sm:text-base">
              Gallery ({images.length})
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-end">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleImageUpload}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fileInputRef.current?.click()}
              className="bg-secondary hover:bg-secondary/80 text-foreground px-3 sm:px-6 py-2 sm:py-3 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 flex items-center gap-1 sm:gap-2 shadow-widget-sm"
            >
              <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">ADD IMAGE</span>
              <span className="xs:hidden">ADD</span>
            </motion.button>
            
            {/* Navigation buttons - hide on very small screens when no overflow */}
            <div className="hidden xs:flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => scroll("left")}
                className="bg-secondary hover:bg-secondary/80 text-foreground p-2 sm:p-3 rounded-full transition-all duration-300 shadow-widget-sm"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => scroll("right")}
                className="bg-secondary hover:bg-secondary/80 text-foreground p-2 sm:p-3 rounded-full transition-all duration-300 shadow-widget-sm"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Image gallery - responsive sizing */}
        <div
          ref={scrollContainerRef}
          className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent pb-2"
        >
          <AnimatePresence>
            {images.map((image, index) => (
              <motion.div
                key={`${image}-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0 w-40 h-40 xs:w-48 xs:h-48 sm:w-64 sm:h-64 rounded-xl sm:rounded-2xl overflow-hidden shadow-widget-md hover:shadow-widget-lg transition-all duration-300 group relative"
              >
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                />
                
                {/* Remove button - appears on hover */}
                <motion.button
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute top-2 right-2 bg-destructive/80 hover:bg-destructive text-destructive-foreground p-1.5 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(index);
                  }}
                >
                  <X className="w-3 h-3 sm:w-4 sm:h-4" />
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty state */}
          {images.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex items-center justify-center h-40 xs:h-48 sm:h-64 border-2 border-dashed border-muted rounded-xl sm:rounded-2xl"
            >
              <div className="text-center">
                <Plus className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-2 text-muted-foreground" />
                <p className="text-muted-foreground text-sm sm:text-base">
                  Click "ADD IMAGE" to get started
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Image lightbox modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Enlarged view"
                className="w-full h-full object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}