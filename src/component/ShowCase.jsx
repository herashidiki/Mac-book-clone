import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Showcase = () => {
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  useGSAP(
    () => {
      if (isTablet) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#showcase",
          start: "top top",
          end: "+=1200",
          scrub: true,
          pin: true,
          markers: false,
        },
      });

      timeline
        .to(".mask img", {
          scale: 1.1,
          ease: "none",
        })
        .to(
          ".content",
          {
            opacity: 1,
            y: 0,
            ease: "power1.inOut",
          },
          "<"
        );
    },
    [isTablet]
  );

  return (
    <section id="showcase" className="relative min-h-[150vh]">
      {/* Media container */}
      <div className="media relative w-full h-screen overflow-hidden">
        <video
          src="/videos/game.mp4"
          loop
          muted
          autoPlay
          playsInline
          className="w-full h-full object-cover block"
          onEnded={(e) => e.currentTarget.play()}
        />
        <div className="mask absolute top-0 left-0 w-full h-full overflow-hidden">
          <img
            src="/mask-logo.svg"
            alt="mask"
            className="w-full h-full object-cover block"
          />
        </div>
      </div>

      {/* Content */}
      <div className="content opacity-0 translate-y-10 px-5 sm:px-10 flex justify-center items-center text-center min-h-screen">
        <div className="wrapper max-w-3xl w-full">
          <div className="lg:max-w-md mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Rocket Chip
            </h2>
            <div className="space-y-5 mt-7 pe-0 sm:pe-10">
              <p>
                Introducing{" "}
                <span className="text-white">
                  M4, the next generation of Apple silicon
                </span>
                . M4 powers
              </p>
              <p>
                It drives Apple Intelligence on iPad Pro, so you can write,
                create, and accomplish more with ease. All in a design that’s
                unbelievably thin, light, and powerful.
              </p>
              <p>
                A brand-new display engine delivers breathtaking precision,
                color accuracy, and brightness. And a next-gen GPU with
                hardware-accelerated ray tracing brings console-level graphics
                to your fingertips.
              </p>
              <p className="text-primary cursor-pointer">
                Learn more about Apple Intelligence
              </p>
            </div>
          </div>

          <div className="max-w-xs sm:max-w-md space-y-14 mt-10 mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
            <div className="space-y-2">
              <p>Up to</p>
              <h3 className="text-2xl sm:text-3xl font-semibold">4x faster</h3>
              <p>pro rendering performance than M2</p>
            </div>
            <div className="space-y-2">
              <p>Up to</p>
              <h3 className="text-2xl sm:text-3xl font-semibold">1.5x faster</h3>
              <p>CPU performance than M2</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
