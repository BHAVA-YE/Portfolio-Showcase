import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart functionality, user authentication, and payment integration.",
    tags: ["React", "Node.js", "MongoDB", "Redux"],
    demoLink: "#",
    codeLink: "#",
    image: "bg-gradient-to-br from-purple-900 to-indigo-900"
  },
  {
    title: "Task Management App",
    description: "A collaborative task manager with real-time updates, drag-and-drop interface, and team workspaces.",
    tags: ["MERN", "Socket.io", "Tailwind", "JWT"],
    demoLink: "#",
    codeLink: "#",
    image: "bg-gradient-to-br from-blue-900 to-cyan-900"
  },
  {
    title: "Social Media Dashboard",
    description: "Analytics dashboard for tracking social media metrics with interactive charts and data visualization.",
    tags: ["React", "Recharts", "Express", "API"],
    demoLink: "#",
    codeLink: "#",
    image: "bg-gradient-to-br from-orange-900 to-red-900"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I have worked on a wide range of projects. Here are some of my recent MERN stack applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="h-full border-border/50 flex flex-col overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 group">
                <div className={`h-48 w-full ${project.image} relative flex items-center justify-center`}>
                  <Layers className="w-16 h-16 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="bg-secondary text-secondary-foreground text-xs font-normal">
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
                  <Button variant="outline" className="w-full gap-2 text-xs h-9">
                    <ExternalLink className="w-3.5 h-3.5" /> View Site
                  </Button>
                  <Button className="w-full gap-2 text-xs h-9">
                    <Github className="w-3.5 h-3.5" /> View Code
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
