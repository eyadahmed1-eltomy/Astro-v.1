import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Background = () => {
  const starRef1 = useRef(null);
  const starRef2 = useRef(null);

  useGSAP(() => {
    const stars1 = starRef1.current;
    const stars2 = starRef2.current;

    if (stars1) {
      gsap.to(stars1, {
        backgroundPosition: "0px -2000px",
        ease: "none",
        duration: 100,
        repeat: -1,
      });
    }

    if (stars2) {
      gsap.to(stars2, {
        backgroundPosition: "0px -2000px",
        ease: "none",
        duration: 150,
        repeat: -1,
      });
    }
  });

  return (
    <>
      <div
        ref={starRef1}
        className="fixed top-0 left-0 w-full h-full opacity-30 z-[-1]"
        style={{
          backgroundImage:
            "radial-gradient(white, rgba(255, 255, 255, .2) 2px, transparent 3px)",
          backgroundSize: "550px 550px",
        }}
      />
      <div
        ref={starRef2}
        className="fixed top-0 left-0 w-full h-full opacity-30 z-[-1]"
        style={{
          backgroundImage:
            "radial-gradient(white, rgba(255, 255, 255, .2) 2px, transparent 3px)",
          backgroundSize: "350px 350px",
          transform: "rotate(45deg)",
        }}
      />
    </>
  );
};

export default Background;
