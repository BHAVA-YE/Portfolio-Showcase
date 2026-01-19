import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import avatarImage from "@assets/generated_images/professional_developer_avatar_illustration.png";
import { useEffect, useState } from "react";

const Sparkle = ({ delay }: { delay: number }) => (
  <motion.div
    initial={{ scale: 0, opacity: 0 }}
    animate={{ 
      scale: [0, 1, 0], 
      opacity: [0, 1, 0],
      rotate: [0, 180, 360] 
    }}
    transition={{ 
      duration: 2, 
      repeat: Infinity, 
      delay,
      ease: "easeInOut" 
    }}
    className="absolute text-yellow-400 pointer-events-none"
    style={{
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
    }}
  >
    <Sparkles size={Math.random() * 16 + 8} />
  </motion.div>
);

export default function Hero() {
  const [sparkles, setSparkles] = useState<number[]>([]);

  useEffect(() => {
    setSparkles(Array.from({ length: 12 }, (_, i) => i * 0.5));
  }, []);

  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {sparkles.map((delay, i) => (
          <Sparkle key={i} delay={delay} />
        ))}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            opacity: [0.05, 0.08, 0.05]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px]" 
        />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-row items-center justify-center gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              type: "spring",
              damping: 20,
              stiffness: 100,
              duration: 1
            }}
            className="flex-1 space-y-6 text-left relative"
          >
            {/* Contextual Sparkles */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -left-10 text-primary opacity-20"
            >
              <Sparkles size={40} />
            </motion.div>

            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] md:text-sm font-bold border border-primary/30 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
            >
              🚀 Available
            </motion.div>
            
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-black font-heading leading-tight tracking-tighter">
              Hi, I'm <br />
              <motion.span 
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-blue-400 bg-[length:200%_auto] animate-gradient flex items-center gap-2"
              >
                Alex
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ✨
                </motion.span>
              </motion.span>
            </h1>

            <motion.p 
              className="text-sm md:text-lg text-muted-foreground max-w-md leading-relaxed font-light line-clamp-3 md:line-clamp-none"
            >
              I build high-performance web applications with modern
              technologies.
            </motion.p>

            <div className="flex flex-wrap gap-3 md:gap-4 pt-2">
              <Button size="sm" className="rounded-full gap-2 md:h-12 md:px-6 relative group overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Resume <ArrowRight className="w-4 h-4" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              type: "spring",
              duration: 1.2 
            }}
            className="shrink-0 relative flex justify-center"
          >
            {/* Orbital Sparkles */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-40px] pointer-events-none"
            >
              <Sparkles className="absolute top-0 left-1/2 text-primary/40" size={24} />
              <Sparkles className="absolute bottom-0 left-1/2 text-purple-400/40" size={20} />
            </motion.div>

            <div className="relative w-40 h-40 md:w-64 md:h-64 lg:w-80 lg:h-80">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-full opacity-30 blur-[60px] animate-pulse" />
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="relative w-full h-full rounded-full border-4 md:border-8 border-primary/20 p-2 md:p-4 overflow-hidden bg-secondary/20 backdrop-blur-xl shadow-2xl z-10"
              >
                <img 
                  src={avatarImage} 
                  alt="Developer Avatar" 
                  className="w-full h-full object-cover rounded-full"
                />
              </motion.div>
              
              {/* Floating Sparkle on Image */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-2 right-2 text-yellow-300 z-20"
              >
                <Sparkles size={24} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
