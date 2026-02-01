import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const About = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const timelineRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(contentRef.current, {
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(timelineRef.current, {
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 max-w-7xl mx-auto px-6"
    >
      <h2 className="font-orbitron text-4xl md:text-5xl text-center mb-16">
        About <span className="text-primary">Us</span>
      </h2>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* About Text & Stats */}
        <div ref={contentRef} className="flex-1 glass-card">
          <h3 className="text-2xl font-bold mb-4 font-orbitron">Who We Are?</h3>
          <p className="text-text-muted leading-relaxed mb-8">
            We are not just developers; we are digital architects. Founded in
            2025, Astro Dev has quickly ascended to become a beacon of
            innovation.
          </p>

          <div className="grid grid-cols-3 gap-4 stats-grid">
            <div className="stat-item text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                +5
              </h2>
              <p className="text-sm text-text-muted">Years Exp</p>
            </div>
            <div className="stat-item text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                +50
              </h2>
              <p className="text-sm text-text-muted">Projects</p>
            </div>
            <div className="stat-item text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                +20
              </h2>
              <p className="text-sm text-text-muted">Clients</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="flex-1 glass-card">
          <h3 className="text-2xl font-bold mb-6 font-orbitron">Journey</h3>
          <div className="space-y-8 pl-4 border-l-2 border-glass-border">
            <div className="relative pl-6">
              <div className="absolute -left-[29px] top-1.5 w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_var(--color-primary)]"></div>
              <h4 className="text-lg font-bold">Front-end Era</h4>
              <p className="text-text-muted text-sm">UI-UX • 2025-Present</p>
            </div>
            <div className="relative pl-6">
              <div className="absolute -left-[29px] top-1.5 w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_var(--color-primary)]"></div>
              <h4 className="text-lg font-bold">Full Stack Expansion</h4>
              <p className="text-text-muted text-sm">StartupXYZ • 2025-2026</p>
            </div>
            <div className="relative pl-6">
              <div className="absolute -left-[29px] top-1.5 w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_var(--color-primary)]"></div>
              <h4 className="text-lg font-bold">AI Integration</h4>
              <p className="text-text-muted text-sm">Future Tech • 2027+</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
