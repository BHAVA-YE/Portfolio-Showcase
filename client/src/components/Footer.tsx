import { Github, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";

export default function Footer() {
  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Visionary", href: "#visionary" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
  ];

  const socials = [
    { icon: <Mail className="w-5 h-5" />, href: "mailto:hello@example.com", label: "Email" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
    { icon: <Phone className="w-5 h-5" />, href: "tel:+1234567890", label: "Phone" },
  ];

  return (
    <footer className="bg-background border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-heading bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
              Portfolio.
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Crafting digital experiences with passion and precision. Let's build something amazing together.
            </p>
          </div>
          
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-foreground mb-2">Quick Links</h4>
            {links.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Connect</h4>
            <div className="flex flex-wrap gap-4">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Alex Developer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
