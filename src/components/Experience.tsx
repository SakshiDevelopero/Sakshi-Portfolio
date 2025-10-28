import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Software Developer Intern",
      company: "Acrylic Solutions Pvt. Ltd.",
      period: "March 2025 – September 2025",
      description: [
        "Designed and developed corporate websites using MERN stack, improving client engagement and brand presence",
        "Contributed to College ERP System with MongoDB integration, enhancing data management and workflow automation",
        "Built AI-based Document Rating System integrating machine learning models with web technologies",
        "Gained hands-on experience in REST APIs, Git ",
      ],
      gradient: "from-primary to-accent",
    },
    {
      title: "Web Development Intern",
      company: "Paarsh Infotech Pvt. Ltd.",
      period: "October 2024 – March 2025",
      description: [
        "Developed complete frontend of Pickup and Parcel Admin Panel using React.js and Tailwind CSS",
        "Implemented dynamic UI components for order dashboard and payment management modules",
        "Ensured responsive design and cross-device compatibility with clean, user-friendly interface",
      ],
      gradient: "from-accent to-secondary",
    },
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Floating bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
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
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" data-aos="fade-up">
          Work <span className="gradient-text">Experience</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8" data-aos="fade-up" data-aos-delay="100">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass p-6 md:p-8 rounded-3xl hover:scale-[1.02] transition-all duration-500 glow-hover group relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 200}ms` }}
              data-aos="zoom-in"
              data-aos-delay={`${index * 150}` as unknown as number}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              
              <div className="relative z-10">
              <div className="flex flex-col mb-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-4 rounded-xl bg-gradient-to-r ${exp.gradient} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold group-hover:gradient-text transition-all duration-300">{exp.title}</h3>
                    <p className="text-primary font-semibold text-base">{exp.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm group-hover:text-foreground/80 transition-colors duration-300 ml-16">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-3 ml-6 md:ml-16">
                {exp.description.map((point, pointIndex) => (
                  <li key={pointIndex} className="text-foreground/80 text-sm flex items-start hover:text-foreground transition-colors duration-300 group/item">
                    <span className="text-primary mr-3 text-lg group-hover/item:scale-125 transition-transform duration-300">•</span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
