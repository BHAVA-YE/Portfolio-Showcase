import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const education = [
  {
    degree: "Master of Science in Artificial Intelligence",
    institution: "Global Institute of Technology",
    year: "2024 - 2026",
    location: "City, State",
    grade: "GPA: 3.9/4.0",
    details: "Specializing in Machine Learning and Natural Language Processing. Researching on LLM optimization techniques."
  },
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Tech University of Engineering",
    year: "2020 - 2024",
    location: "City, State",
    grade: "CGPA: 8.5/10",
    details: "Focused on Data Structures, Algorithms, and Web Development. Lead of the Coding Club."
  },
  {
    degree: "Higher Secondary Education",
    institution: "City Model High School",
    year: "2018 - 2020",
    location: "City, State",
    grade: "Percentage: 90%",
    details: "Specialized in Science with Computer Science. Won regional science fair."
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Education Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My academic background and qualifications.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l border-primary/20 ml-3 md:ml-6 space-y-12 pb-12">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ x: 5 }}
                className="relative pl-8 md:pl-12 group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background group-hover:scale-150 transition-transform" />
                
                <Card className="border-border/50 bg-card hover:bg-card/80 transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                          <GraduationCap className="w-5 h-5 text-primary" />
                          {edu.degree}
                        </h3>
                        <p className="text-lg text-primary/80 font-medium mt-1">{edu.institution}</p>
                      </div>
                      <div className="flex flex-col items-start md:items-end text-sm text-muted-foreground gap-1">
                        <div className="flex items-center gap-1.5 bg-secondary px-2 py-1 rounded">
                          <Calendar className="w-3.5 h-3.5" />
                          {edu.year}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {edu.location}
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-border/50 flex flex-col gap-2">
                      <div className="text-sm font-semibold text-foreground">
                        {edu.grade}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {edu.details}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
