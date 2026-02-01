import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Projects = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.2)",
      });
    },
    { scope: sectionRef },
  );

  const projects = [
    {
      title: "AI Chatbot",
      desc: "Next Gen AI Assistant",
      gradient: "linear-gradient(45deg, #ff00cc, #333399)",
    },
    {
      title: "E-Commerce",
      desc: "Global Shopping Platform",
      gradient: "linear-gradient(45deg, #00dbde, #fc00ff)",
    },
    {
      title: "Mobile App",
      desc: "Fitness Tracking System",
      gradient: "linear-gradient(45deg, #f857a6, #ff5858)",
    },
  ];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 max-w-7xl mx-auto px-6"
    >
      <h2 className="font-orbitron text-4xl md:text-5xl text-center mb-16">
        Featured <span className="text-primary">Projects</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-card h-[300px] rounded-2xl relative overflow-hidden cursor-pointer group"
          >
            {/* Background */}
            <div
              className="absolute inset-0 w-full h-full transition-all duration-500 opacity-80 group-hover:scale-110 group-hover:opacity-100"
              style={{ background: project.gradient }}
            ></div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black to-transparent z-10 translate-y-12 transition-all duration-500 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
              <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.desc}</p>
              <a
                href="#"
                className="text-primary font-bold flex items-center gap-2"
              >
                View Case <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
