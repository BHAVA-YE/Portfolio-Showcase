import { motion, useAnimation } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import avatarImage from "@/assets/avatar.jpg";
import { useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float } from "@react-three/drei";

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

function MouseParticles() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      animate={{ x: mousePos.x - 200, y: mousePos.y - 200 }}
      transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
      className="fixed pointer-events-none z-50 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px]"
    />
  );
}

export default function Hero() {
  const [sparkles, setSparkles] = useState<number[]>([]);

  useEffect(() => {
    setSparkles(Array.from({ length: 12 }, (_, i) => i * 0.5));
  }, []);

  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-background">
      <MouseParticles />
      
      {/* Sparkling Background Particles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-primary/40 rounded-full blur-[2px]"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              scale: 0,
              opacity: 0 
            }}
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 0.8, 0],
              y: [null, "-=100"] 
            }}
            transition={{ 
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
            style={{
              width: Math.random() * 4 + 2 + "px",
              height: Math.random() * 4 + 2 + "px",
            }}
          />
        ))}
      </div>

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
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ 
              type: "spring",
              damping: 20,
              stiffness: 100,
              duration: 1
            }}
            className="flex-1 space-y-6 text-left relative"
          >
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
              className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] md:text-sm font-bold border border-primary/30"
            >
              🚀 Available
            </motion.div>
            
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-black font-heading leading-tight tracking-tighter">
              Hi, I'm <br />
              <motion.span 
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-blue-400 bg-[length:200%_auto] animate-gradient flex items-center gap-2"
              >
                BHAVAHARINI I P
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
              <motion.div
                whileHover={{ 
                  scale: 1.1, 
                  rotateY: 25, 
                  rotateX: 15,
                  translateZ: 50,
                  transition: { type: "spring", stiffness: 400, damping: 15 }
                }}
                whileTap={{ scale: 0.9, translateZ: 0 }}
                className="perspective-1000 preserve-3d"
              >
                <Button 
                  size="sm" 
                  className="rounded-full gap-2 md:h-12 md:px-6 relative group overflow-hidden shadow-[0_20px_50px_rgba(139,92,246,0.3)] hover:shadow-[0_25px_60px_rgba(236,72,153,0.4)] transition-all duration-500 bg-primary hover:bg-gradient-to-r hover:from-pink-500 hover:to-rose-500 border-none"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = "/assets/resume.pdf";
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  <motion.div 
                    className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={false}
                  />
                  <span className="relative z-10 flex items-center gap-2 font-black tracking-widest uppercase text-xs md:text-sm">
                    Resume <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{
                      x: ["-100%", "200%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </Button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ 
              type: "spring",
              duration: 1.2 
            }}
            className="shrink-0 relative flex justify-center items-center"
          >
            <div className="absolute w-[150%] h-[150%] -z-10">
              <Canvas camera={ { position: [0, 0, 5] } }>
                <ambientLight intensity={1} />
                <directionalLight position={[2, 2, 2]} />
                <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                  <Sphere args={[1, 100, 200]} scale={2.4}>
                    <MeshDistortMaterial
                      color="#8b5cf6"
                      attach="material"
                      distort={0.4}
                      speed={1.5}
                      roughness={0}
                      transparent
                      opacity={0.1}
                    />
                  </Sphere>
                </Float>
              </Canvas>
            </div>

            <div className="relative w-40 h-40 md:w-64 md:h-64 lg:w-80 lg:h-80">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-full opacity-30 blur-[60px] animate-pulse" />
              
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative w-full h-full rounded-full border-4 md:border-8 border-primary/20 p-2 md:p-4 overflow-hidden bg-secondary/20 backdrop-blur-xl shadow-2xl z-10"
              >
                <img 
                  src={avatarImage} 
                  alt="Developer Avatar" 
                  className="w-full h-full object-cover rounded-full"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
