import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import emailjs from "emailjs-com";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Contact = () => {
  const containerRef = useRef(null);
  const email = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    const SERVICE_ID = "service_u8ka2p8";
    const TEMPLATE_ID = "template_2x15fr8";
    const PUBLIC_KEY = "X150f7SgBlM3QjHRm";

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, email.current, PUBLIC_KEY)
      .then(
        () => {
          alert("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          alert("Failed to send message.");
          console.error(error);
        }
      );
  };

  useGSAP(
    () => {
      gsap.from(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.2)",
      });
    },
    { scope: containerRef },
  );

  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
      <div
        ref={containerRef}
        className="glass-card flex flex-col md:flex-row gap-10"
      >
        <div className="flex-1">
          <h2 className="text-3xl font-orbitron font-bold mb-4">Let's Talk</h2>
          <p className="text-text-muted mb-8">
            Ready to start your next project? We are here to help.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-lg">
              <i className="fa-solid fa-envelope text-primary"></i>
              <span>info@astrodev.com</span>
            </div>
            <div className="flex items-center gap-4 text-lg">
              <i className="fa-solid fa-phone text-primary"></i>
              <span>+1 (123) 456-7890</span>
            </div>
            <div className="flex items-center gap-4 text-lg">
              <i className="fa-solid fa-location-dot text-primary"></i>
              <span>Space Station 5, Orbit City</span>
            </div>
          </div>
        </div>

        <form onSubmit={sendEmail} ref={email} className="flex-1 flex flex-col gap-6">
          <div className="relative group">
            <input
              type="text"
              name="user_name"
              required
              className="w-full p-4 bg-white/5 border border-glass-border rounded-md outline-none text-white focus:border-primary focus:shadow-[0_0_10px_rgba(56,189,248,0.2)] peer transition-all"
            />
            <label className="absolute left-4 top-4 text-text-muted pointer-events-none transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-sm peer-focus:text-primary peer-focus:bg-bg-darker peer-focus:px-1 peer-valid:-top-2.5 peer-valid:left-2 peer-valid:text-sm peer-valid:text-primary peer-valid:bg-bg-darker peer-valid:px-1">
              Your Name
            </label>
          </div>
          <div className="relative group">
            <input
              type="email"
              name="user_email"
              required
              className="w-full p-4 bg-white/5 border border-glass-border rounded-md outline-none text-white focus:border-primary focus:shadow-[0_0_10px_rgba(56,189,248,0.2)] peer transition-all"
            />
            <label className="absolute left-4 top-4 text-text-muted pointer-events-none transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-sm peer-focus:text-primary peer-focus:bg-bg-darker peer-focus:px-1 peer-valid:-top-2.5 peer-valid:left-2 peer-valid:text-sm peer-valid:text-primary peer-valid:bg-bg-darker peer-valid:px-1">
              Your Email
            </label>
          </div>
          <div className="relative group">
            <textarea
              required
              name="message"
              className="w-full p-4 bg-white/5 border border-glass-border rounded-md outline-none text-white h-40 resize-none focus:border-primary focus:shadow-[0_0_10px_rgba(56,189,248,0.2)] peer transition-all"
            ></textarea>
            <label className="absolute left-4 top-4 text-text-muted pointer-events-none transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-sm peer-focus:text-primary peer-focus:bg-bg-darker peer-focus:px-1 peer-valid:-top-2.5 peer-valid:left-2 peer-valid:text-sm peer-valid:text-primary peer-valid:bg-bg-darker peer-valid:px-1">
              Message
            </label>
          </div>

          <button
            type="submit"
            className="btn-primary flex items-center justify-center gap-2"
          >
            Send Message <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
