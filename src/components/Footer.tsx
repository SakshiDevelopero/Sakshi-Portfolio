import { Github, Linkedin, Mail, Heart ,Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 border-t border-white/10" data-aos="fade-up">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold gradient-text mb-2">Sakshi Otari</h3>
            <p className="text-muted-foreground">
              Full-Stack Developer | MERN Stack Developer
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/SakshiDevelopero "
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-3 rounded-full hover:scale-110 transition-transform duration-300"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/sakshi-otari-252105293"
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-3 rounded-full hover:scale-110 transition-transform duration-300"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:sakshiotari080@gmail.com"
              className="glass p-3 rounded-full hover:scale-110 transition-transform duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
            href="tel:8010364270"
            className="glass p-3 rounded-full hover:scale-110 transition-transform duration-300 glow-hover"
          >
            <Phone className="w-6 h-6" />
          </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            © {currentYear} Sakshi Otari. Made with <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" /> using React & Node.js & MongoDB & Express & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
