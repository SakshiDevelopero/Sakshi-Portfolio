import { Code2, Database, Globe, Layers, Palette, Terminal } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Globe,
      title: "Frontend",
      skills: ["React.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "JavaScript", "Bootstrap"],
      color: "from-primary to-accent",
    },
    {
      icon: Terminal,
      title: "Backend",
      skills: ["Node.js", "Express.js", "Flask", "RESTful APIs"],
      color: "from-accent to-secondary",
    },
    {
      icon: Database,
      title: "Databases",
      skills: ["MongoDB", "MySQL", "SQLite3"],
      color: "from-secondary to-primary",
    },
    {
      icon: Code2,
      title: "Languages",
      skills: ["Python", "JavaScript", "SQL"],
      color: "from-primary to-secondary",
    },
    {
      icon: Layers,
      title: "Tools",
      skills: ["Git/GitHub", "VS Code", "Postman", "Jupyter", "phpMyAdmin"],
      color: "from-accent to-primary",
    },
    {
      icon: Palette,
      title: "Soft Skills",
      skills: ["Leadership", "Problem Solving", "Team Coordination", "Adaptability"],
      color: "from-secondary to-accent",
    },
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4" data-aos="fade-up">
          <span className="gradient-text">Skills</span> & Expertise
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
          A comprehensive toolkit of modern technologies and frameworks
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="150">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="skill-card glass p-6 rounded-2xl hover:scale-105 transition-all duration-500 group glow-hover relative overflow-hidden"
              style={{ 
                animationDelay: `${index * 100}ms`,
                animation: 'slide-up 0.6s ease-out forwards'
              }}
              data-aos="zoom-in"
              data-aos-delay={`${index * 120}` as unknown as number}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
              
              <div className="relative z-10">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${category.color} mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">{category.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="skill-badge px-3 py-2 text-sm bg-muted/50 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-primary/20 hover:to-accent/20 hover:scale-110 transition-all duration-300 border border-muted hover:border-primary/50 cursor-default inline-flex items-center gap-2 hover-lift"
                      style={{ animationDelay: `${(index * 100) + (skillIndex * 50)}ms` }}
                    >
                      {/* small dot/icon prefix */}
                      <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
