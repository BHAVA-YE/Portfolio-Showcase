import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import avatarImage from "@assets/generated_images/professional_developer_avatar_illustration.png";

const roles = ["MERN Stack Developer", "Frontend Specialist", "Creative Coder"];

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-[#020617]">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px]" 
        />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              type: "spring",
              damping: 20,
              stiffness: 100,
              duration: 1
            }}
            className="flex-1 space-y-8 text-center lg:text-left"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-bold border border-primary/30 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
            >
              🚀 Available for Hire
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-black font-heading leading-tight tracking-tighter">
              Hi, I'm <br />
              <motion.span 
                initial={{ filter: "blur(10px)", opacity: 0 }}
                animate={{ filter: "blur(0px)", opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-blue-400 bg-[length:200%_auto] animate-gradient"
              >
                Alex Developer
              </motion.span>
            </h1>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center justify-center lg:justify-start gap-3"
            >
              <span className="h-[2px] w-12 bg-primary/50 hidden md:block" />
              <span className="text-2xl md:text-3xl text-muted-foreground font-light tracking-widest uppercase">
                MERN Stack <span className="text-primary font-bold">Expert</span>
              </span>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              I build high-performance, visually stunning web applications with the 
              latest tech stacks. Specializing in crafting <span className="text-foreground border-b-2 border-primary/50">immersive digital experiences</span>.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 }}
              className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4"
            >
              <Button size="lg" className="rounded-full gap-2 text-lg h-14 px-10 bg-primary hover:bg-primary/90 hover:scale-105 transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                Visit Resume <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full gap-2 text-lg h-14 px-10 border-primary/30 hover:bg-primary/10 hover:border-primary transition-all">
                Contact Me <Mail className="w-5 h-5" />
              </Button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="flex justify-center lg:justify-start gap-6 pt-8 text-muted-foreground"
            >
              {[Github, Linkedin, Mail].map((Icon, i) => (
                <motion.a 
                  key={i}
                  whileHover={{ y: -5, color: "var(--color-primary)" }}
                  href="#" 
                  className="p-3 bg-secondary/50 rounded-xl hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all"
                >
                  <Icon className="w-7 h-7" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring",
              damping: 15,
              stiffness: 80,
              duration: 1.2 
            }}
            className="flex-1 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-80 h-80 md:w-[450px] md:h-[450px]">
              {/* Spinning Ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20px] rounded-full border border-dashed border-primary/30"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-40px] rounded-full border border-dotted border-purple-500/20"
              />
              
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-full opacity-30 blur-[100px] animate-pulse" />
              
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative w-full h-full rounded-full border-8 border-primary/20 p-4 overflow-hidden bg-secondary/20 backdrop-blur-xl shadow-[0_0_50px_rgba(139,92,246,0.3)] z-10 group"
              >
                <img 
                  src={avatarImage} 
                  alt="Developer Avatar" 
                  className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                />
              </motion.div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-10 -right-10 p-4 bg-background/80 backdrop-blur-md border border-border rounded-2xl shadow-2xl z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-ping" />
                  <span className="text-sm font-bold">Coding Now</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
