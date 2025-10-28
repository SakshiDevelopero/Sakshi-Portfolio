import { ArrowDown } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = ["Full-Stack Developer","MERN Stack Developer"];
    const typingSpeed = isDeleting ? 60 : 120;
    const pauseAtEndMs = 1500;

    if (!isDeleting && typedText === fullText[0]) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseAtEndMs);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && typedText === "") {
      const timeout = setTimeout(() => setIsDeleting(false), 400);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      const nextLength = typedText.length + (isDeleting ? -1 : 1);
      setTypedText(fullText[0].slice(0, nextLength));
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting]);

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden px-4 grid-pattern grid-fade">
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-blob animation-delay-2000" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-4000" style={{ animationDelay: '4s' }} />
        
        {/* Floating bubbles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute bubble"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6 animate-slide-up">
        <div className="space-y-4" data-aos="fade-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Hi, I'm <span className="gradient-text">Sakshi Otari</span>
          </h1>
          <p className="text-2xl md:text-3xl font-light">
            <span className="gradient-text">{typedText}</span>
            <span className="typewriter-caret ml-1 align-middle" />
          </p>
        </div>

       
        <p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          I'm a passionate <span className="font-semibold text-primary">Full Stack Developer</span> specializing in the
          <span className="font-semibold text-primary"> MERN stack (MongoDB, Express, React, and Node.js)</span>. <br /> I love building
          modern, responsive, and user-focused web applications that combine clean design with efficient functionality.
          My mission is to transform innovative ideas into seamless digital experiences that make a real impact.
        </p>

        {/* Tech chips row */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 pt-2" data-aos="fade-up" data-aos-delay="350">
          {['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind'].map((chip, i) => (
            <span key={chip} className="tech-badge !px-4 !py-2 bg-gradient-to-r from-primary/10 to-accent/10" style={{ animationDelay: `${i * 200}ms` }}>
              {chip}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4" data-aos="fade-up" data-aos-delay="450">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary via-accent to-secondary hover:opacity-90 transition-all duration-300 glow-hover text-white font-semibold"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="glass hover:bg-white/5 transition-all duration-300"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </Button>
        </div>

        

        {/* Scroll indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
