import { motion } from "framer-motion";
import { X, Download, User, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

interface PhotoViewerProps {
  photo: Photo;
  onClose: () => void;
}

const PhotoViewer = ({ photo, onClose }: PhotoViewerProps) => {
  const handleDownload = () => {
    // Create a temporary anchor element to trigger download
    const link = document.createElement('a');
    link.href = photo.url;
    link.download = `photo-${photo.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Download started",
      description: "Your photo is being downloaded",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-7xl max-h-[90vh] w-full"
      >
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:bg-white/10 z-10"
        >
          <X className="w-6 h-6" />
        </Button>

        {/* Photo */}
        <div className="glass-dark rounded-3xl overflow-hidden shadow-2xl">
          <img
            src={photo.url}
            alt={`Photo uploaded by ${photo.uploadedBy}`}
            className="w-full h-auto max-h-[70vh] object-contain"
          />

          {/* Info bar */}
          <div className="p-6 flex items-center justify-between border-t border-white/10">
            <div className="flex items-center gap-6 text-white">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{photo.uploadedBy}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-secondary" />
                <span className="text-sm">
                  {new Date(photo.uploadedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
            </div>
            
            <Button
              onClick={handleDownload}
              className="gradient-primary shadow-glow"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Full Resolution
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PhotoViewer;
