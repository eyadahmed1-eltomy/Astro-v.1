import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Services = () => {
  const listRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(".stair-step", {
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 85%",
        },
        x: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      }, {
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 85%",
        },
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      });
    },
    { scope: listRef },
  );

  const services = [
    { icon: "fa-brain", text: "AI SOLUTIONS" },
    { icon: "fa-pen-ruler", text: "UI/UX DESIGN" },
    { icon: "fa-shield-halved", text: "CYBER SECURITY" },
    { icon: "fa-code", text: "WEB DEVELOPMENT" },
    { icon: "fa-rocket", text: "DIGITAL MARKETING" },
  ];

  return (
    <section id="services" className="py-24 max-w-7xl mx-auto px-6">
      <h2 className="font-orbitron text-4xl md:text-5xl text-center mb-16">
        Our <span className="text-primary">Services</span>
      </h2>

      <div ref={listRef} className="flex flex-col items-center gap-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="stair-step w-[80%] md:w-[60%] lg:w-[50%] p-6 border border-glass-border font-orbitron text-xl md:text-2xl text-center cursor-pointer transition-all duration-300 hover:bg-primary hover:text-bg-darker hover:w-[90%] md:hover:w-[70%] lg:hover:w-[60%] hover:tracking-widest hover:shadow-[0_0_30px_var(--color-primary)] relative overflow-hidden bg-linear-to-r from-transparent to-primary/10"
          >
            <i className={`fa-solid ${service.icon} mr-4`}></i>
            {service.text}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
