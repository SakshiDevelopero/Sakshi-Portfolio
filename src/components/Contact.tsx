import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "sakshiotari080@gmail.com",
      href: "mailto:sakshiotari080@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8010364270",
      href: "tel:8010364270",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Nashik, Maharashtra",
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 relative overflow-hidden">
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
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4" data-aos="fade-up">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
          Have a project in mind or want to collaborate? I'd love to hear from you!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-aos="fade-up" data-aos-delay="150">
          {/* Contact Form */}
          <div className="glass p-10 rounded-3xl glow-hover hover:scale-[1.01] transition-all duration-500 animate-slide-up" data-aos="zoom-in">
            <form className="space-y-6">
              <div className="group">
                <label htmlFor="name" className="block text-sm font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  Your Name
                </label>
                <Input
                  id="name"
                  placeholder="Sakshi Otari"
                  className="glass border-white/10 focus:border-primary hover:border-primary/50 transition-all duration-300 h-12"
                />
              </div>

              <div className="group">
                <label htmlFor="email" className="block text-sm font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  Your Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="sakshiotari080@gmail.com"
                  className="glass border-white/10 focus:border-primary hover:border-primary/50 transition-all duration-300 h-12"
                />
              </div>

              <div className="group">
                <label htmlFor="message" className="block text-sm font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="glass border-white/10 focus:border-primary hover:border-primary/50 transition-all duration-300 resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-primary via-accent to-secondary hover:opacity-90 hover:scale-[1.02] transition-all duration-500 glow-hover shadow-lg font-semibold text-lg"
              >
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="glass p-8 rounded-3xl hover:scale-[1.05] transition-all duration-500 glow-hover group relative overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                <div className="relative z-10">
                {info.href ? (
                  <a
                    href={info.href}
                    className="flex items-start gap-5"
                  >
                    <div className="p-4 rounded-xl bg-gradient-to-r from-primary to-accent group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1 font-medium">{info.label}</p>
                      <p className="font-semibold text-lg group-hover:gradient-text transition-all duration-300">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-5">
                    <div className="p-4 rounded-xl bg-gradient-to-r from-primary to-accent group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1 font-medium">{info.label}</p>
                      <p className="font-semibold text-lg">{info.value}</p>
                    </div>
                  </div>
                )}
                </div>
              </div>
            ))}

            <div className="glass p-8 rounded-3xl mt-6 hover:scale-[1.02] transition-all duration-500 glow-hover group animate-slide-up" style={{ animationDelay: '300ms' }}>
              <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all duration-300">Let's Create Something Amazing</h3>
              <p className="text-foreground/80 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
