import { ExternalLink, Github } from "lucide-react";
import { Button } from "./ui/button";
import projectFullstack from "@/assets/project-fullstack.jpg";
import projectErp from "@/assets/project-erp.jpg";
import projectAi from "@/assets/project-ai.jpg";
import projectAdmin from "@/assets/project-admin.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Corporate Website Development",
      company: "Acrylic Solutions Pvt. Ltd.",
      description: "Developed the official corporate website using React.js and Tailwind CSS with a strong emphasis on clean UI, responsiveness, and smooth animations. Integrated interactive sections using AOS to enhance user experience across all devices and improve visual engagement. Implemented a full-stack contact form using Node.js and Nodemailer to send real-time form submissions and popup notifications, with all alerts also delivered via email for instant acknowledgment ",
      technologies: ["React.js", "Node.js", "Tailwind ", "Nodemailer", "AOS"],
      gradient: "from-primary to-accent",
      image: projectFullstack,
    },
    {
      title: "ERP System",
      company: "Acrylic Solutions Pvt. Ltd.",
      description: "Designed the complete Timetable module and Home Page frontend using React.js, Tailwind CSS, and AOS, delivering smooth animations, dynamic UI, graphs , charts and real-time updates based on user roles. Developed backend functionalities for key modules including Assessment Management, TPO Timetable, and Leave Management using Node.js, Express.js, and MongoDB, implementing RESTful APIs for seamless frontend integration.",
      technologies: ["MERN Stack", "JWT", "Chart.js", "RESTful APIs"],
      gradient: "from-accent to-secondary",
      image: projectErp,
    },
    {
      title: "AI Document Rating System",
      company: "Acrylic Solutions Pvt. Ltd.",
      description: "AI-powered document analysis system integrating machine learning models with modern web technologies for intelligent document evaluation and rating.",
      technologies: ["AI/ML", "Python", "React.js", "TensorFlow"],
      gradient: "from-secondary to-primary",
      image: projectAi,
    },
    {
      title: "Pickup & Parcel Admin Panel",
      company: "Paarsh Infotech Pvt. Ltd.",
      description: "Responsive admin panel frontend for order management and payment modules. Focused on clean UI, cross-device compatibility, and user-friendly interface design.",
      technologies: ["React.js", "Tailwind CSS", "Bootstrap"],
      gradient: "from-primary to-secondary",
      image: projectAdmin,
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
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
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A showcase of my best work in MERN stack and full‑stack development
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass rounded-3xl hover:scale-[1.03] transition-all duration-500 group glow-hover relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              
              <div className="relative z-10">
                {/* Project Image with creative frame/shine and overlay tags */}
                <div className="project-frame project-shine project-tilt relative h-56 overflow-hidden rounded-t-3xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>

                  {/* Top-right company chip */}
                  <div className="absolute top-3 right-3">
                    <span className="project-chip">
                      {project.company}
                    </span>
                  </div>

                  {/* Bottom-left floating tech chips (first 3) */}
                  <div className="absolute bottom-3 left-3 flex gap-2 flex-wrap">
                    {project.technologies.slice(0, 5).map((t, tIdx) => (
                      <span key={tIdx} className="project-chip" style={{ animationDelay: `${tIdx * 150}ms` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="p-8 md:p-10">
                  <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${project.gradient} mb-6 group-hover:w-32 transition-all duration-500`} />
                  
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-primary font-semibold text-sm mb-4">{project.company}</p>
                  
                  <p className="text-foreground/80 mb-6 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {project.description}
                  </p>
                  
                  {/* Technologies inline chips removed; shown as floating chips over image */}
                  
                  {/* <div className="flex gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      className="glass hover:bg-gradient-to-r hover:from-primary/20 hover:to-accent/20 hover:scale-110 transition-all duration-300 border-muted hover:border-primary/50"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-primary to-accent hover:opacity-90 hover:scale-110 transition-all duration-300 shadow-lg glow-hover"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
