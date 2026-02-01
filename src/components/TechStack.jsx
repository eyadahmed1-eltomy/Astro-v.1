import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TechStack = () => {
  const gridRef = useRef(null);

  useGSAP(
    () => {
      gsap.to(".tech-card", {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
      });
    },
    { scope: gridRef },
  );

  const techs = [
    { icon: "fa-react", title: "Frontend", desc: "React, Tailwind, gsap, CSS3" },
    { icon: "fa-node", title: "Backend", desc: "Node.js, Python, MongoDB" },
    { icon: "fa-android", title: "Mobile", desc: "Flutter, React Native" },
    {
      icon: "fa-brain",
      title: "AI / ML",
      desc: "TensorFlow, PyTorch",
      isSolid: true,
    },
  ];

  return (
    <section id="usedLangs" className="py-24 max-w-7xl mx-auto px-6">
      <h2 className="font-orbitron text-4xl md:text-5xl text-center mb-16">
        Tech <span className="text-primary">Stack</span>
      </h2>

      <div
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 tech-grid"
      >
        {techs.map((tech, index) => (
          <div
            key={index}
            className="tech-card translate-y-50 opacity-0 glass-card text-center group hover:bg-glass/20"
          >
            <i
              className={`${tech.isSolid ? "fa-solid" : "fa-brands"} ${tech.icon} text-5xl text-secondary mb-6 transition-all duration-500 group-hover:text-primary group-hover:rotate-y-360 inline-block`}
            ></i>
            <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
            <p className="text-text-muted">{tech.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
