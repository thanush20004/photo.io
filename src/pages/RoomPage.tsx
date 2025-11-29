import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Upload } from "lucide-react";
import PhotoGrid from "@/components/PhotoGrid";
import PhotoViewer from "@/components/PhotoViewer";
import PhotoUpload from "@/components/PhotoUpload";
import LoadingState from "@/components/LoadingState";
import { toast } from "@/hooks/use-toast";
import { api, type Photo } from "@/lib/api";

const RoomPage = () => {
  const { roomKey } = useParams<{ roomKey: string }>();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    const fetchPhotos = async () => {
      if (!roomKey) return;
      try {
        const fetchedPhotos = await api.getPhotos(roomKey);
        setPhotos(fetchedPhotos);
        toast({
          title: "Room loaded",
          description: `Welcome to room: ${roomKey}`,
        });
      } catch (error) {
        console.error('Error fetching photos:', error);
        toast({
          title: "Error",
          description: "Failed to load photos",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchPhotos();
  }, [roomKey]);

  const handleUpload = async (files: File[]) => {
    if (!roomKey) return;
    try {
      const uploadedPhotos = await api.uploadPhotos(roomKey, files);
      setPhotos([...uploadedPhotos, ...photos]);
      setShowUpload(false);
      toast({
        title: "Upload successful",
        description: `${files.length} photo${files.length > 1 ? 's' : ''} added to the room`,
      });
    } catch (error) {
      console.error('Error uploading photos:', error);
      toast({
        title: "Upload failed",
        description: "Failed to upload photos",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return <LoadingState message="Loading room..." />;
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass border-b sticky top-0 z-40 backdrop-blur-xl"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/")}
                className="hover:bg-primary/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {roomKey}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {photos.length} {photos.length === 1 ? 'photo' : 'photos'} in this room
                </p>
              </div>
            </div>
            <Button
              onClick={() => setShowUpload(true)}
              className="gradient-primary shadow-glow"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Photos
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {photos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="glass p-12 rounded-3xl inline-block">
              <div className="w-24 h-24 mx-auto mb-6 gradient-primary rounded-full flex items-center justify-center animate-float">
                <Upload className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">No photos yet</h2>
              <p className="text-muted-foreground mb-6">
                Be the first to upload a photo to this room!
              </p>
              <Button
                onClick={() => setShowUpload(true)}
                className="gradient-primary shadow-glow"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload First Photo
              </Button>
            </div>
          </motion.div>
        ) : (
          <PhotoGrid photos={photos} onPhotoClick={setSelectedPhoto} />
        )}
      </div>

      {/* Photo Viewer Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <PhotoViewer
            photo={selectedPhoto}
            onClose={() => setSelectedPhoto(null)}
          />
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <PhotoUpload
            onClose={() => setShowUpload(false)}
            onUpload={handleUpload}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default RoomPage;
