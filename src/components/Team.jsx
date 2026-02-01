import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Team = () => {
  const sectionRef = useRef();

  useGSAP(
    () => {
      gsap.to(".employee-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%", // Trigger earlier
          toggleActions:"play none none resume"
        },
        rotateY: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power1",
      });
      
      // Simple Tilt Effect using MouseMove
      const cards = document.querySelectorAll(".employee-card");
      cards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;

          const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg
          const rotateY = ((x - centerX) / centerX) * 10;

          gsap.to(card, {
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            duration: 0.2,
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            transform: `perspective(1000px) rotateX(0deg) rotateY(0deg)`,
            duration: 0.5,
          });
        });
      });
    },
    { scope: sectionRef }
  );


  const employees = [
    { name: "Omar Fouad", role: "Robotics engineer", img: "/wigles.jpg" },
    { name: "Eyad Ahmed", role: "CEO & Founder", img: "/wigles.jpg", isCeo: true },
    { name: "Mohamed Ahmed", role: "Lead Designer", img: "/wigles.jpg" },
  ];

  return (
    <section
      id="employees"
      ref={sectionRef}
      className="py-24 max-w-7xl mx-auto px-6"
    >
      <h2 className="font-orbitron text-4xl md:text-5xl text-center mb-16 px-4">
        The <span className="text-primary">Crew</span>
      </h2>

      <div className="flex flex-wrap justify-center gap-8 px-4">
        {employees.map((member, index) => (
          <div
            key={index}
            className="employee-card glass-card w-[280px] text-center overflow-hidden flex flex-col items-center p-6 rotate-y-90 opacity-0"
          >
            <div className="mb-4">
              <img
                src={member.img}
                alt={member.role}
                className="w-[100px] h-[100px] rounded-full border-4 border-primary object-cover mx-auto"
              />
            </div>
            <div className="info">
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <span className="text-secondary text-sm font-medium">
                {member.role}
              </span>
              <div className="flex justify-center gap-4 mt-4 text-xl text-text-muted">
                <i className="fa-brands fa-linkedin hover:text-primary transition-colors cursor-pointer"></i>
                <i
                  className={`fa-brands ${index === 2 ? "fa-behance" : "fa-github"} hover:text-primary transition-colors cursor-pointer`}
                ></i>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
