import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Rocket, Target, User } from "lucide-react";

export default function Visionary() {
  return (
    <section id="visionary" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-4">
            <Rocket className="w-4 h-4" />
            <span>Fresher Perspective</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Launching My Career</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My journey as a Developer, driven by passion and a hunger for innovation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Personalization Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -5 }}
          >
            <Card className="h-full border-border/50 bg-gradient-to-br from-card to-card/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <User className="w-6 h-6 text-primary" />
                  <CardTitle className="text-2xl">My Personalization</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  I believe that code is more than just syntax; it's a way to solve real-world problems and create meaningful experiences. As a fresher, I bring:
                </p>
                <div className="grid gap-4 mt-6">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                    <h4 className="font-semibold text-foreground mb-1">Age</h4>
                    <p className="text-sm text-muted-foreground">22 Years</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                    <h4 className="font-semibold text-foreground mb-1">Adaptive Learner</h4>
                    <p className="text-sm text-muted-foreground">Constantly exploring new technologies and best practices in the JS ecosystem.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                    <h4 className="font-semibold text-foreground mb-1">Detail Oriented</h4>
                    <p className="text-sm text-muted-foreground">Focused on writing clean, maintainable code and pixel-perfect UIs.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                    <h4 className="font-semibold text-foreground mb-1">Collaborative Spirit</h4>
                    <p className="text-sm text-muted-foreground">Ready to work in teams, learn from mentors, and contribute effectively.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Reason to Hire Me Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Card className="h-full border-primary/20 bg-primary/5">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-6 h-6 text-primary" />
                  <CardTitle className="text-2xl">Why Hire Me?</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    I am not just looking for a job; I am looking for an opportunity to add value. Here is what I bring to the table:
                  </p>
                  
                  <ul className="space-y-4">
                    {[
                      "Strong foundation in modern web development",
                      "Ability to build full-stack applications from scratch",
                      "Understanding of modern development workflows",
                      "Passion for solving complex logical problems",
                      "Commitment to writing clean and documented code"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6 mt-6 border-t border-primary/10">
                    <div className="flex items-center gap-4">
                      <Lightbulb className="w-8 h-8 text-yellow-500" />
                      <div>
                        <h4 className="font-semibold text-foreground">Innovation Driven</h4>
                        <p className="text-sm text-muted-foreground">Always looking for better, faster, and more efficient ways to build.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
