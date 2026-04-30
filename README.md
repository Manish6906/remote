# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.






ov






import { useRef, useCallback, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, FreeMode } from "swiper/modules";
import Blur from "../../assets/Images/Gradient+Blur.svg";
import Border4 from "../../assets/Images/linesbg.svg";
import image1 from "../../assets/Images/TypeScript.svg";
import image2 from "../../assets/Images/skillsimage (1).svg";
import image3 from "../../assets/Images/skillsimage (2).svg";
import image4 from "../../assets/Images/skillsimage (3).svg";
import image5 from "../../assets/Images/skillsimage (4).svg";
import image6 from "../../assets/Images/skillsimage (5).svg";
import image7 from "../../assets/Images/skillsimage (6).svg";
import image8 from "../../assets/Images/skillsimage (7).svg";
import image9 from "../../assets/Images/skillsimage (8).svg";
import image10 from "../../assets/Images/skillsimage (9).svg";
import image11 from "../../assets/Images/skillsimage (10).svg";
import image12 from "../../assets/Images/skillsimage (11).svg";
import image13 from "../../assets/Images/skillsimage (12).svg";
import image14 from "../../assets/Images/skillsimage (13).svg";
import image15 from "../../assets/Images/skillsimage (14).svg";

const LENS_D = 100;
const LENS_R = LENS_D / 2;
const ZOOM   = 2.2;

function Skills() {
  const slidersAreaRef = useRef(null);
  const lensRef        = useRef(null);
  const canvasRef      = useRef(null);
  const rafRef         = useRef(null);
  const mouseRef       = useRef({ x: 0, y: 0 });

  const drawLens = useCallback(() => {
    rafRef.current = null;
    const area   = slidersAreaRef.current;
    const lens   = lensRef.current;
    const canvas = canvasRef.current;
    if (!area || !lens || !canvas) return;

    const { x: mx, y: my } = mouseRef.current;

    // Position entire lens group (circle + handle) centered on cursor
    lens.style.left = `${mx - LENS_R}px`;
    lens.style.top  = `${my - LENS_R}px`;

    // Draw zoomed content inside canvas
    const ctx  = canvas.getContext("2d");
    const srcX = mx - LENS_R / ZOOM;
    const srcY = my - LENS_R / ZOOM;
    const srcW = LENS_D / ZOOM;
    const srcH = LENS_D / ZOOM;

    ctx.clearRect(0, 0, LENS_D, LENS_D);
    ctx.save();
    ctx.beginPath();
    ctx.arc(LENS_R, LENS_R, LENS_R, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, LENS_D, LENS_D);

    const areaRect = area.getBoundingClientRect();
    area.querySelectorAll("img.skill_slider").forEach((img) => {
      const br = img.getBoundingClientRect();
      const bx = br.left - areaRect.left;
      const by = br.top  - areaRect.top;
      if (bx + br.width < srcX || bx > srcX + srcW) return;
      if (by + br.height < srcY || by > srcY + srcH) return;
      try {
        ctx.drawImage(img, (bx - srcX) * ZOOM, (by - srcY) * ZOOM, br.width * ZOOM, br.height * ZOOM);
      } catch (_) {}
    });
    ctx.restore();

    rafRef.current = requestAnimationFrame(drawLens);
  }, []);

  // Mount: start at center
  useEffect(() => {
    const area = slidersAreaRef.current;
    if (!area) return;
    const t = setTimeout(() => {
      mouseRef.current = { x: area.offsetWidth / 2, y: area.offsetHeight / 2 };
      if (lensRef.current) lensRef.current.style.display = "block";
      rafRef.current = requestAnimationFrame(drawLens);
    }, 150);
    return () => { clearTimeout(t); if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [drawLens]);

  const handleMouseMove = useCallback((e) => {
    const rect = slidersAreaRef.current.getBoundingClientRect();
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }, []);

  const handleMouseLeave = useCallback(() => {
    const area = slidersAreaRef.current;
    if (!area) return;
    const tx = area.offsetWidth / 2, ty = area.offsetHeight / 2;
    const sx = mouseRef.current.x,  sy = mouseRef.current.y;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / 450, 1);
      const e = 1 - Math.pow(1 - p, 3);
      mouseRef.current = { x: sx + (tx - sx) * e, y: sy + (ty - sy) * e };
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  const swiperCfg = (dir = "ltr") => ({
    modules: [Autoplay, FreeMode],
    spaceBetween: 5,
    slidesPerView: "auto",
    loop: true,
    allowTouchMove: false,
    freeMode: { enabled: true, momentum: false },
    loopAdditionalSlides: 10,
    autoplay: { delay: 1, disableOnInteraction: false },
    dir,
    speed: 5000,
    onSwiper: (swiper) => {
      setTimeout(() => swiper.autoplay.start(), 100);
      swiper.el.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: false });
      swiper.el.addEventListener("touchmove",  (e) => e.preventDefault(),  { passive: false });
    },
  });

  const slides = (imgs) =>
    [...imgs, ...imgs, ...imgs].map((src, i) => (
      <SwiperSlide key={i}>
        <div className="main-class">
          <img src={src} alt="skill" className="skill_slider" crossOrigin="anonymous" />
        </div>
      </SwiperSlide>
    ));

  return (
    <>
      <div className="relative bg-[#000000] inline-block xl:w-[40%] firsts_slider group">
        <img src={Blur} alt="blur effect" className="absolute right-0 -z-0 opacity-85 transition-all duration-400 group-hover:opacity-100" />

        <div className="border border-[#292929] bg-[#000000] rounded-[8px] pt-[15px] lg:pt-[53px] pb-[37px] lg:pb-[85px]">
          <div className="text-center py-4">
            <h1 className="text-[#FFFFFF] text-[24px] font-bold">Skills / Tech Stack</h1>
            <p className="text-[#BDBDBD] text-[12px] xl:text-[16px]">Tools and Technologies I Work With</p>
          </div>

          <div
            className="relative"
            ref={slidersAreaRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* ── Magnifying Glass ── pure CSS, no SVG alignment issues ── */}
            <div
              ref={lensRef}
              style={{
                position:      "absolute",
                display:       "none",
                pointerEvents: "none",
                zIndex:        50,
                width:         LENS_D,
                height:        LENS_D + 36, // circle + handle space
              }}
            >
              {/* Glass circle with canvas inside */}
              <div style={{
                width:        LENS_D,
                height:       LENS_D,
                borderRadius: "50%",
                overflow:     "hidden",
                border:       "3.5px solid rgba(200,200,200,0.85)",
                boxShadow:    "inset 0 0 10px rgba(255,255,255,0.06), 0 2px 16px rgba(0,0,0,0.5)",
                position:     "relative",
              }}>
                <canvas
                  ref={canvasRef}
                  width={LENS_D}
                  height={LENS_D}
                  style={{ display: "block" }}
                />
                {/* Glass shine overlay */}
                <div style={{
                  position:   "absolute",
                  top:        0, left: 0,
                  width:      "100%",
                  height:     "100%",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, transparent 60%)",
                  pointerEvents: "none",
                }} />
              </div>

              {/* Handle */}
              <div style={{
                width:          6,
                height:         34,
                background:     "linear-gradient(to bottom, #aaa, #666)",
                borderRadius:   3,
                margin:         "0 auto",
                marginTop:      -2,
                transform:      "rotate(35deg)",
                transformOrigin:"top center",
                marginLeft:     LENS_D - 14,
                marginTop:      -4,
              }} />
            </div>

            <div className="space-y-[27px] lg:space-y-[40px]">
              <div className="slider">
                <Swiper {...swiperCfg("ltr")}>{slides([image1,image2,image3,image4,image5])}</Swiper>
              </div>
              <div className="slider">
                <Swiper {...swiperCfg("rtl")}>{slides([image6,image7,image8,image9,image10])}</Swiper>
              </div>
              <div className="slider">
                <Swiper {...swiperCfg("ltr")}>{slides([image11,image12,image13,image14,image15])}</Swiper>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-[100%] -z-0">
            <img src={Border4} alt="border line" className="w-full" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Skills;














