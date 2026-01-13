import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import avatarImage from "@assets/generated_images/professional_developer_avatar_illustration.png";

const roles = ["MERN Stack Developer", "Frontend Specialist", "Creative Coder"];

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            Available for Hire
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
              Alex Developer
            </span>
          </h1>

          <div className="h-8">
            <span className="text-xl md:text-2xl text-muted-foreground">
              I am a{" "}
              <span className="text-foreground font-semibold">
                MERN Stack Developer
              </span>
            </span>
          </div>

          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            A passionate developer crafting beautiful, functional web applications. 
            I specialize in the MERN stack and love turning complex problems into simple, elegant solutions.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="rounded-full gap-2 text-base h-12 px-8">
              Visit Resume <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg" className="rounded-full gap-2 text-base h-12 px-8">
              Contact Me <Mail className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex gap-4 pt-8 text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors"><Github className="w-6 h-6" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Mail className="w-6 h-6" /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-full opacity-20 blur-3xl animate-pulse" />
            <div className="relative w-full h-full rounded-full border-4 border-primary/30 p-2 overflow-hidden bg-secondary/50 backdrop-blur-sm shadow-2xl z-10">
              <img 
                src={avatarImage} 
                alt="Developer Avatar" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
