import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Code2 className="w-10 h-10 text-primary mb-4" />,
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap", "Tailwind CSS", "Framer Motion"],
    color: "from-blue-500/10 to-blue-500/5"
  },
  {
    title: "Backend Development",
    icon: <Database className="w-10 h-10 text-primary mb-4" />,
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Mongoose", "JWT Auth"],
    color: "from-green-500/10 to-green-500/5"
  },
  {
    title: "Tools & Others",
    icon: <Wrench className="w-10 h-10 text-primary mb-4" />,
    skills: ["Git", "GitHub", "VS Code", "Postman", "Chrome DevTools", "Vercel/Netlify"],
    color: "from-orange-500/10 to-orange-500/5"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Technical Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and the tools I use to build digital products.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
                <CardHeader className="pb-2">
                  <div className="p-3 w-fit rounded-xl bg-primary/10 mb-4">
                    {category.icon}
                  </div>
                  <CardTitle className="text-xl font-bold">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-2">
                    {category.skills.map((skill, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-primary/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
