import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Canvas } from "@react-three/fiber";
import { Float, MeshWobbleMaterial, Box } from "@react-three/drei";

const projects = [
  {
    title: "Student Management System",
    description: "Developed a Student Management System using Angular, Spring Boot, REST APIs, and MySQL to perform complete CRUD operations. Designed and implemented a responsive UI with seamless backend integration for efficient data handling.",
    tags: ["Angular", "Spring Boot", "MySQL", "REST API"],
    demoLink: "http://localhost:5000",
    codeLink: "https://github.com/BHAVA-YE/Bookmanagement",
    color: "#8b5cf6"
  },
  {
    title: "Wander Woman",
    description: "Built a beginner‑level MERN application called Wander Woman to explore CRUD operations and user interaction. Implemented responsive React UI with Express APIs and MongoDB integration for managing travel experiences.",
    tags: ["React", "Express.js", "MongoDB", "REST API"],
    demoLink: "http://localhost:5000",
    codeLink: "https://github.com/BHAVA-YE/Bookmanagement",
    color: "#06b6d4"
  },
  {
    title: "Travel Now",
    description: "Developed an advanced MERN stack web application Travel Now featuring complete accommodation booking modules. Designed inclusive, user‑centric interfaces with React, integrated Express APIs, and MongoDB for seamless search, booking, and management of travel stays.",
    tags: ["React", "Express.js", "MongoDB", "REST API"],
    demoLink: "http://localhost:5000",
    codeLink: "https://github.com/BHAVA-YE/Travel-Now.git",
    color: "#ef4444"
  }
];

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
    >
      <Card className="h-full border-border/50 flex flex-col overflow-hidden hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/10 group bg-card/50 backdrop-blur-sm relative">
        {/* Sparkling overlay for cards */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                scale: 0 
              }}
              animate={{ 
                scale: [0, 1, 0],
                opacity: [0, 1, 0] 
              }}
              transition={{ 
                duration: 1 + Math.random(),
                repeat: Infinity,
                delay: Math.random()
              }}
              style={{ width: "2px", height: "2px" }}
            />
          ))}
        </div>
        <div className="h-48 w-full relative overflow-hidden bg-secondary/20">
          <Canvas camera={{ position: [0, 0, 3] }}>
            <ambientLight intensity={1} />
            <pointLight position={[10, 10, 10]} />
            <Float speed={5} rotationIntensity={2} floatIntensity={2}>
              <Box args={[1, 1, 1]} scale={1.2}>
                <MeshWobbleMaterial color={project.color} factor={0.6} speed={3} />
              </Box>
            </Float>
          </Canvas>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
        </div>
        
        <CardHeader>
          <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
          <div className="flex flex-wrap gap-2 mt-2">
            {project.tags.map((tag: string, i: number) => (
              <Badge key={i} variant="secondary" className="bg-secondary/50 text-xs font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </CardHeader>
        
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm leading-relaxed">
            {project.description}
          </p>
        </CardContent>
        
        <CardFooter className="grid grid-cols-2 gap-4">
          <Button 
            variant="outline" 
            className="w-full gap-2 text-xs h-9 hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => project.demoLink !== "#" && window.open(project.demoLink, "_blank")}
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Site
          </Button>
          <Button 
            className="w-full gap-2 text-xs h-9 shadow-lg shadow-primary/20"
            onClick={() => project.codeLink !== "#" && window.open(project.codeLink, "_blank")}
          >
            <Github className="w-3.5 h-3.5" /> View Code
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading">Digital Showroom</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Interactive showcase of my latest engineering achievements.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
