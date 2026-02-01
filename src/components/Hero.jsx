import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "../context/LanguageContext";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const containerRef = useRef(null);
  const glitchRef = useRef(null);
  const textRef = useRef(null);
  const cursorRef = useRef(null);
  const { t, language } = useLanguage();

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
      const text = t("hero.subtitle");
      const chars = text.split("");
      const textContainer = textRef.current;

      if (textContainer) {
        textContainer.innerHTML = "";
        chars.forEach((char, index) => {
          const span = document.createElement("span");
          span.textContent = char;
          span.style.opacity = 0;
          // Simple highlighting logic adapted for translated text availability
          // We'll simplisticly highlight the last word or specific keywords if we knew them
          // For now, let's keep it simple or just highlight "Code" equivalent or remove highlighting logic to avoid breaking
          // The original logic: if (text.substring(index).startsWith("Future"))
          // Let's just highlight if it matches the 'Future' or 'Code' equivalent if we can,
          // but simpler is to just remove the specific complex highlighting condition for now to avoid errors,
          // or just Apply it to everything for effect? No.
          // Let's try to preserve highlighting for "Future"/ "المستقبل"

          if (language === "en" && text.substring(index).startsWith("Future")) {
            span.className = "text-primary";
          }
          // Arabic highlight approximate
          if (
            language === "ar" &&
            text.substring(index).startsWith("المستقبل")
          ) {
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
    { scope: containerRef, dependencies: [language] },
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
            {t("hero.title")}
          </h1>
        </div>

        <h4 className="text-xl md:text-2xl font-mono mb-6 h-8" dir="ltr">
          {/* Force LTR for typewriter container to keep cursor at end if mixed? 
              Actually if dir=rtl, logic mirrors. 
              Let's inherit dir but maybe wrapper needs attention. 
          */}
          <span ref={textRef}></span>
          <span
            ref={cursorRef}
            className="inline-block w-2 h-6 bg-primary ml-1 align-middle"
          ></span>
        </h4>

        <p className="text-text-muted text-lg max-w-2xl mx-auto mb-8">
          {t("hero.description")}
        </p>

        <div className="flex gap-4 justify-center">
          <button onClick={scrollToProjects} className="btn-primary">
            {t("hero.viewWork")}
          </button>
          <button onClick={scrollToContact} className="btn-secondary">
            {t("hero.getInTouch")}
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="w-5 h-5 border-b-2 border-r-2 border-text-main rotate-45 animate-bounce"></span>
        <span className="w-5 h-5 border-b-2 border-r-2 border-text-main rotate-45 animate-bounce delay-75"></span>
      </div>
    </section>
  );
};

export default Hero;
