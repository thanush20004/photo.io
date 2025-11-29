import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Key, Image as ImageIcon, Users } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const [roomKey, setRoomKey] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleEnterRoom = async () => {
    if (!roomKey.trim()) {
      setError(true);
      setTimeout(() => setError(false), 500);
      toast({
        title: "Room key required",
        description: "Please enter a room key to continue",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API call to check/create room
    setTimeout(() => {
      setIsLoading(false);
      navigate(`/room/${encodeURIComponent(roomKey.trim())}`);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleEnterRoom();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 animate-pulse" style={{ animationDuration: "8s" }} />
      
      {/* Hero image backdrop */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(40px)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl relative z-10"
      >
        <Card className="glass shadow-glow p-8 md:p-12 border-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 mx-auto gradient-primary rounded-3xl flex items-center justify-center shadow-glow">
                <ImageIcon className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Collaborative Album
            </h1>
            <p className="text-lg text-muted-foreground">
              Share memories with your private room
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Key className="w-4 h-4 text-primary" />
                Enter your Private Room Key
              </label>
              <motion.div
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <Input
                  type="text"
                  placeholder="my-secret-room-key"
                  value={roomKey}
                  onChange={(e) => setRoomKey(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="h-14 text-lg glass border-2 focus:border-primary transition-all"
                  disabled={isLoading}
                />
              </motion.div>
            </div>

            <Button
              onClick={handleEnterRoom}
              disabled={isLoading}
              className="w-full h-14 text-lg gradient-primary hover:opacity-90 transition-all shadow-glow"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Key className="w-5 h-5" />
                </motion.div>
              ) : (
                "Enter Room"
              )}
            </Button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="glass p-4 rounded-xl border"
            >
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <Users className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p>
                  If the room does not exist, it will be created automatically. 
                  Share your room key with others to collaborate!
                </p>
              </div>
            </motion.div>
          </motion.div>
        </Card>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-8 text-sm text-muted-foreground"
        >
          Secure • Private • Collaborative
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Index;
