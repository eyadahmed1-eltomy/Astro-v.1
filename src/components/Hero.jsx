import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const containerRef = useRef(null);
  const glitchRef = useRef(null);
  const textRef = useRef(null);
  const cursorRef = useRef(null);

  useGSAP(
    () => {
      // Glitch Effect
      const glitchTl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
      const glitchElement = glitchRef.current;

      if (glitchElement) {
        glitchTl
          .to(glitchElement, { skewX: 70, ease: "power4.inOut", duration: 0.1 })
          .to(glitchElement, {
            skewX: -70,
            ease: "power4.inOut",
            duration: 0.1,
          })
          .to(glitchElement, { skewX: 0, ease: "power4.inOut", duration: 0.1 });
      }

      // Typewriter Effect
      const text = "Building The Future With Code";
      const chars = text.split("");
      const textContainer = textRef.current;

      if (textContainer) {
        textContainer.innerHTML = "";
        chars.forEach((char, index) => {
          const span = document.createElement("span");
          span.textContent = char;
          span.style.opacity = 0;
          if (text.substring(index).startsWith("Future")) {
            span.className = "text-primary";
          }
          textContainer.appendChild(span);
        });

        gsap.to(textContainer.children, {
          opacity: 1,
          duration: 0.05,
          stagger: 0.1,
          ease: "none",
          delay: 0.5,
        });
      }

      // Cursor blink
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          opacity: 0,
          duration: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        });
      }
    },
    { scope: containerRef },
  );

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden px-4"
    >
      <div className="z-10 bg-transparent">
        <div className="mb-4">
          <h1
            ref={glitchRef}
            className="font-orbitron font-black text-5xl md:text-7xl lg:text-8xl bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]"
          >
            Astro Dev
          </h1>
        </div>

        <h4 className="text-xl md:text-2xl font-mono mb-6 h-8">
          <span ref={textRef}></span>
          <span
            ref={cursorRef}
            className="inline-block w-2 h-6 bg-primary ml-1 align-middle"
          ></span>
        </h4>

        <p className="text-text-muted text-lg max-w-2xl mx-auto mb-8">
          We transform ideas into digital reality through cutting-edge
          technology.
        </p>

        <div className="flex gap-4 justify-center">
          <button onClick={scrollToProjects} className="btn-primary">
            View Work
          </button>
          <button onClick={scrollToContact} className="btn-secondary">
            Get in Touch
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="w-5 h-5 border-b-2 border-r-2 border-white rotate-45 animate-bounce"></span>
        <span className="w-5 h-5 border-b-2 border-r-2 border-white rotate-45 animate-bounce delay-75"></span>
      </div>
    </section>
  );
};

export default Hero;
