import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { X, Upload, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

interface PhotoUploadProps {
  onClose: () => void;
  onUpload: (files: File[]) => void;
}

const PhotoUpload = ({ onClose, onUpload }: PhotoUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploaderName, setUploaderName] = useState("");

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith("image/")
    );

    if (files.length === 0) {
      toast({
        title: "No images found",
        description: "Please drop image files only",
        variant: "destructive",
      });
      return;
    }

    setSelectedFiles(files);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(files);
  };

  const handleUpload = () => {
    if (selectedFiles.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one photo to upload",
        variant: "destructive",
      });
      return;
    }

    if (!uploaderName.trim()) {
      toast({
        title: "Uploader name required",
        description: "Please enter your name",
        variant: "destructive",
      });
      return;
    }

    onUpload(selectedFiles, uploaderName.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass rounded-3xl p-8 max-w-2xl w-full shadow-2xl border-2"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Upload Photos</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            border-2 border-dashed rounded-2xl p-12 text-center transition-all
            ${
              isDragging
                ? "border-primary bg-primary/5 scale-[1.02]"
                : "border-border hover:border-primary/50"
            }
          `}
        >
          <motion.div
            animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
            className="mb-6"
          >
            <div className="w-20 h-20 mx-auto gradient-primary rounded-full flex items-center justify-center">
              <Upload className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          <h3 className="text-xl font-semibold mb-2">
            Drop your photos here
          </h3>
          <p className="text-muted-foreground mb-6">
            or click to browse your files
          </p>

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload">
            <Button variant="outline" className="cursor-pointer" asChild>
              <span>
                <ImageIcon className="w-4 h-4 mr-2" />
                Browse Files
              </span>
            </Button>
          </label>
        </div>

        {selectedFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <p className="text-sm font-medium mb-3">
              Selected {selectedFiles.length}{" "}
              {selectedFiles.length === 1 ? "file" : "files"}:
            </p>
            <div className="glass rounded-xl p-4 max-h-32 overflow-y-auto">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="text-sm text-muted-foreground py-1"
                >
                  {file.name}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {selectedFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <Label htmlFor="uploader-name" className="text-sm font-medium">
              Your Name
            </Label>
            <Input
              id="uploader-name"
              type="text"
              placeholder="Enter your name"
              value={uploaderName}
              onChange={(e) => setUploaderName(e.target.value)}
              className="mt-2"
            />
          </motion.div>
        )}

        <div className="flex gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            disabled={selectedFiles.length === 0}
            className="flex-1 gradient-primary shadow-glow"
          >
            Upload {selectedFiles.length > 0 && `(${selectedFiles.length})`}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PhotoUpload;
