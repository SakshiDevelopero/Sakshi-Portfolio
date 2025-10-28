const About = () => {
  return (
    <section className="pt-8 pb-20 px-4 relative overflow-hidden">
      {/* Floating bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute bubble"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${12 + Math.random() * 8}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8" data-aos="fade-up">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="glass p-10 md:p-12 rounded-3xl space-y-6 animate-slide-up glow-hover hover:scale-[1.01] transition-all duration-500" data-aos="fade-up" data-aos-delay="100">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            <span className="text-primary font-semibold text-sm">Introduction</span>
          </div>

          <p className="text-lg text-foreground/90 leading-relaxed hover:text-foreground transition-colors duration-300">
            I'm a <span className="gradient-text font-semibold">B.Tech Computer Science and Design graduate</span> with 
            a passion for building innovative web applications. With expertise in the MERN stack and modern frontend 
            technologies, I create seamless, user-centric digital experiences.
          </p>

          <p className="text-lg text-foreground/90 leading-relaxed hover:text-foreground transition-colors duration-300">
            During my internships at <span className="text-accent font-semibold">Acrylic Solutions</span> and 
            <span className="text-secondary font-semibold"> Paarsh Infotech</span>, I worked on live projects 
            including corporate websites, ERP systems, and AI-driven applications. I excel in collaborative 
            environments and take initiative in guiding teams and delivering quality solutions.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
            {[
              { label: "Projects", value: "10+" },
              { label: "Technologies", value: "15+" },
              { label: "Experience", value: "1+ Year" },
              { label: "CGPA", value: "8.85" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-5 glass rounded-2xl hover:scale-110 hover:glow transition-all duration-500 group cursor-default"
                data-aos="zoom-in"
                style={{ transitionDelay: `${index * 75}ms` }}
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
