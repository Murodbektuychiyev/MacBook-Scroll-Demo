// Lid component for MacBook screen
function Lid({ scaleX, scaleY, rotate, translate, src, screenScale, screenOpacity }) {
  try {
    const { motion } = window.Motion;
    
    return (
      <div className="relative [perspective:800px]" data-name="lid" data-file="components/MacbookScroll.js">
        <div
          style={{
            transform: "perspective(800px) rotateX(-25deg) translateZ(0px)",
            transformOrigin: "bottom",
            transformStyle: "preserve-3d",
          }}
          className="relative h-[12rem] w-[32rem] rounded-2xl bg-[#010101] p-2"
        >
          <div
            style={{
              boxShadow: "0px 2px 0px 2px #171717 inset",
            }}
            className="absolute inset-0 flex items-center justify-center rounded-lg bg-[#010101]"
          >
            <img 
              src="https://devproto.trickle.so/storage/public/images/usr_0907d21e50000001/189a0f07-ad19-4383-aa3a-19290dacf618.png" 
              alt="Trickle Logo"
              className="h-8 w-auto"
            />
          </div>
        </div>
        <motion.div
          style={{
            scaleX: scaleX,
            scaleY: scaleY,
            rotateX: rotate,
            translateY: translate,
            transformStyle: "preserve-3d",
            transformOrigin: "top",
          }}
          className="absolute inset-0 h-96 w-[32rem] rounded-2xl bg-[#010101] p-2"
        >
          <div className="absolute inset-0 rounded-lg bg-[#272729]" />
          <motion.img
            src={src}
            alt="macbook screen"
            style={{
              scale: screenScale,
              opacity: screenOpacity,
            }}
            className="absolute inset-0 h-full w-full rounded-lg object-cover object-center"
          />
        </motion.div>
      </div>
    );
  } catch (error) {
    console.error('Lid component error:', error);
    return null;
  }
}

// Trackpad component
function Trackpad() {
  try {
    return (
      <div
        className="mx-auto my-1 h-32 w-[40%] rounded-xl"
        style={{
          boxShadow: "0px 0px 1px 1px #00000020 inset",
        }}
        data-name="trackpad"
        data-file="components/MacbookScroll.js"
      ></div>
    );
  } catch (error) {
    console.error('Trackpad component error:', error);
    return null;
  }
}

// SpeakerGrid component
function SpeakerGrid() {
  try {
    return (
      <div
        className="mt-2 flex h-40 gap-[2px] px-[0.5px]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #08080A 0.5px, transparent 0.5px)",
          backgroundSize: "3px 3px",
        }}
        data-name="speaker-grid"
        data-file="components/MacbookScroll.js"
      ></div>
    );
  } catch (error) {
    console.error('SpeakerGrid component error:', error);
    return null;
  }
}

// MacbookScroll main component
function MacbookScroll({ src, showGradient, title, badge }) {
  try {
    const ref = React.useRef(null);
    const { motion, useScroll, useTransform } = window.Motion;
    
    const { scrollYProgress } = useScroll({
      target: ref,
      offset: ["start start", "end end"],
    });

    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
      if (window && window.innerWidth < 768) {
        setIsMobile(true);
      }
    }, []);

    const scaleX = useTransform(
      scrollYProgress,
      [0, 0.3, 0.8, 1],
      [1.2, isMobile ? 1 : 1.5, isMobile ? 1.2 : 1.8, isMobile ? 1.5 : 2.2],
    );
    const scaleY = useTransform(
      scrollYProgress,
      [0, 0.3, 0.8, 1],
      [0.6, isMobile ? 1 : 1.5, isMobile ? 1.2 : 1.8, isMobile ? 1.5 : 2.2],
    );
    const translate = useTransform(scrollYProgress, [0, 0.8, 1], [0, 0, -200]);
    const rotate = useTransform(scrollYProgress, [0.1, 0.12, 0.3], [-28, -28, 0]);
    const textTransform = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    
    // New transforms for the final screen reveal
    const screenScale = useTransform(
      scrollYProgress,
      [0.7, 1],
      [1, 1.3]
    );
    const screenOpacity = useTransform(
      scrollYProgress,
      [0.6, 0.8, 1],
      [0.8, 0.9, 1]
    );

    return (
      <div
        ref={ref}
        className="flex min-h-[300vh] shrink-0 scale-[0.35] transform flex-col items-center justify-start py-0 [perspective:800px] sm:scale-50 md:scale-100 md:py-80 relative"
        data-name="macbook-scroll" 
        data-file="components/MacbookScroll.js"
      >
        {/* Ambient glow beneath laptop */}
        <div className="absolute top-[50%] left-1/2 transform -translate-x-1/2 w-[50rem] h-[20rem] pointer-events-none opacity-60">
          <div 
            className="w-full h-full"
            style={{
              background: 'radial-gradient(ellipse 400px 160px at center, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.18) 30%, rgba(255,255,255,0.08) 60%, transparent 100%)',
              filter: 'blur(30px)'
            }}
          ></div>
        </div>
        {/* Additional intense glow layer */}
        <div className="absolute top-[52%] left-1/2 transform -translate-x-1/2 w-[35rem] h-[12rem] pointer-events-none opacity-40">
          <div 
            className="w-full h-full"
            style={{
              background: 'radial-gradient(ellipse 280px 100px at center, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.2) 40%, transparent 80%)',
              filter: 'blur(15px)'
            }}
          ></div>
        </div>
        <motion.h2
          style={{
            translateY: textTransform,
            opacity: textOpacity,
          }}
          className="mb-20 text-center text-3xl font-bold text-[var(--text-color)] relative z-10"
        >
          {title || React.createElement('span', null, 'This Macbook is built with Trickle. ', React.createElement('br'), ' No kidding.')}
        </motion.h2>
        
        <Lid
          src={src}
          scaleX={scaleX}
          scaleY={scaleY}
          rotate={rotate}
          translate={translate}
          screenScale={screenScale}
          screenOpacity={screenOpacity}
        />
        
        <div className="relative -z-10 h-[22rem] w-[32rem] overflow-hidden rounded-2xl bg-gray-200 dark:bg-[#272729]" style={{
          boxShadow: '0 0 60px rgba(255,255,255,0.25), 0 0 120px rgba(255,255,255,0.18), 0 0 200px rgba(255,255,255,0.12), 0 20px 40px rgba(0,0,0,0.3)'
        }}>
          <div className="relative h-10 w-full">
            <div className="absolute inset-x-0 mx-auto h-4 w-[80%] bg-[#050505]" />
          </div>
          <div className="relative flex">
            <div className="mx-auto h-full w-[10%] overflow-hidden">
              <SpeakerGrid />
            </div>
            <div className="mx-auto h-full w-[80%]">
              <Keypad />
            </div>
            <div className="mx-auto h-full w-[10%] overflow-hidden">
              <SpeakerGrid />
            </div>
          </div>
          <Trackpad />
          <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl bg-gradient-to-t from-[#272729] to-[#050505]" />
          {showGradient && (
            <div className="absolute inset-x-0 bottom-0 z-50 h-40 w-full bg-gradient-to-t from-white via-white to-transparent dark:from-black dark:via-black"></div>
          )}
          {badge && <div className="absolute bottom-4 left-4">{badge}</div>}
        </div>
      </div>
    );
  } catch (error) {
    console.error('MacbookScroll component error:', error);
    return null;
  }
}
