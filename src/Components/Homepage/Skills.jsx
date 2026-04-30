import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, FreeMode } from "swiper/modules";
import Blur from "../../assets/Images/Gradient+Blur.svg"
import Border4 from "../../assets/Images/linesbg.svg"
import image1 from "../../assets/Images/TypeScript.svg"
import image2 from "../../assets/Images/skillsimage (1).svg"
import image3 from "../../assets/Images/skillsimage (2).svg"
import image4 from "../../assets/Images/skillsimage (3).svg"
import image5 from "../../assets/Images/skillsimage (4).svg"
import image6 from "../../assets/Images/skillsimage (5).svg"
import image7 from "../../assets/Images/skillsimage (6).svg"
import image8 from "../../assets/Images/skillsimage (7).svg"
import image9 from "../../assets/Images/skillsimage (8).svg"
import image10 from "../../assets/Images/skillsimage (9).svg"
import image11 from "../../assets/Images/skillsimage (10).svg"
import image12 from "../../assets/Images/skillsimage (11).svg"
import image13 from "../../assets/Images/skillsimage (12).svg"
import image14 from "../../assets/Images/skillsimage (13).svg"
import image15 from "../../assets/Images/skillsimage (14).svg"
import magnifying from "../../assets/Images/magnifying.svg"

function Skills() {

  return (
    <>


      <div className=' relative bg-[#000000] inline-block xl:w-[40%] firsts_slider group '>
        <img src={Blur} alt='blur effect' className='  absolute right-0 -z-0 opacity-85 transition-all duration-400 group-hover:opacity-100 ' />
        <div className='border border-[#292929] bg-[#000000] rounded-[8px] pt-[15px] lg:pt-[53px] pb-[37px] lg:pb-[85px]'>
          <div className='text-center py-4'>
            <h1 className='text-[#FFFFFF] text-[24px] font-bold'>Skills / Tech Stack</h1>
            <p className='text-[#BDBDBD]   text-[12px] xl:text-[16px] '>Tools and Technologies I Work With</p>
          </div>
            <div className="relative">
          <div className="  absolute z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-[6px] sm:mt-2">
              <img src={magnifying} alt="magnifying image" className="h-12  sm:h-[80px]" />
            </div>
          {/* <div className='flex flex-col  space-y-[27px] lg:space-y-[40px]   mt-6 relative'> */}
          <div className="space-y-[27px] lg:space-y-[40px]">

            
            <div className='slider'>
              <Swiper
                modules={[Autoplay, FreeMode]}
                spaceBetween={5}
                slidesPerView="auto"
                loop={true}
                allowTouchMove={false}
                freeMode={{
                  enabled: true,
                  momentum: false,
                }}
                loopAdditionalSlides={10}
                autoplay={{
                  delay: 1,
                  disableOnInteraction: false,
                }}
                speed={5000}
                onSwiper={(swiper) => {
                  setTimeout(() => swiper.autoplay.start(), 100);

                  // Touch completely disable karo
                  swiper.el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: false });
                  swiper.el.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
                }}
              >
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image1} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image2} alt="Next.js" className=" skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image3} alt="pnpm" className=" skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image4} alt="Docker" className=" skill_slider" />
                  </div>


                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image5} alt="Next.js" className=" skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image1} alt="Docker" className=" skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image2} alt="Next.js" className=" skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image3} alt="pnpm" className=" skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image4} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image5} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image1} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image2} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image3} alt="pnpm" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image4} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image5} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>


              </Swiper>
            </div>
            <div className='slider'>
              <Swiper
                modules={[Autoplay, FreeMode]}
                spaceBetween={5}
                slidesPerView="auto"
                loop={true}
                freeMode={{
                  enabled: true,
                  momentum: false,
                }}
                allowTouchMove={false}
                loopAdditionalSlides={10}
                autoplay={{
                  delay: 1,
                  disableOnInteraction: false,
                }}
                dir="rtl"
                speed={5000}
                onSwiper={(swiper) => {
                  setTimeout(() => swiper.autoplay.start(), 100);

                  // Touch completely disable karo
                  swiper.el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: false });
                  swiper.el.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
                }}

              >

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image6} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image7} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image8} alt="pnpm" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image9} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image10} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image6} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image7} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image8} alt="pnpm" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image9} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image10} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image6} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image7} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image8} alt="pnpm" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image9} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image10} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
            <div className='slider'>
              <Swiper
                modules={[Autoplay, FreeMode]}
                spaceBetween={5}
                slidesPerView="auto"
                loop={true}
                allowTouchMove={false}
                freeMode={{
                  enabled: true,
                  momentum: false,
                }}
                loopAdditionalSlides={10}
                autoplay={{
                  delay: 1,
                  disableOnInteraction: false,
                }}
                speed={5000}
                onSwiper={(swiper) => {
                  setTimeout(() => swiper.autoplay.start(), 100);

                  // Touch completely disable karo
                  swiper.el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: false });
                  swiper.el.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
                }}
              >
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image11} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image12} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image13} alt="pnpm" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image14} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image15} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image11} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image12} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image13} alt="pnpm" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image14} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image15} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image11} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image12} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image13} alt="pnpm" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image14} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image15} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image11} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image12} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image13} alt="pnpm" className="skill_slider" />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="main-class">
                    <img src={image14} alt="Docker" className="skill_slider" />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="main-class">
                    <img src={image15} alt="Next.js" className="skill_slider" />
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>


          </div>
          </div>
          <div className='absolute bottom-0 left-0 w-[100%] -z-0 '>
            <img src={Border4} alt='border line' className="w-full" />

          </div>
        </div>

      </div >

    </>
  )
}

export default Skills





















// import { useRef, useCallback, useEffect } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import { Autoplay, FreeMode } from "swiper/modules";
// import Blur from "../../assets/Images/Gradient+Blur.svg";
// import Border4 from "../../assets/Images/linesbg.svg";
// import image1 from "../../assets/Images/TypeScript.svg";
// import image2 from "../../assets/Images/skillsimage (1).svg";
// import image3 from "../../assets/Images/skillsimage (2).svg";
// import image4 from "../../assets/Images/skillsimage (3).svg";
// import image5 from "../../assets/Images/skillsimage (4).svg";
// import image6 from "../../assets/Images/skillsimage (5).svg";
// import image7 from "../../assets/Images/skillsimage (6).svg";
// import image8 from "../../assets/Images/skillsimage (7).svg";
// import image9 from "../../assets/Images/skillsimage (8).svg";
// import image10 from "../../assets/Images/skillsimage (9).svg";
// import image11 from "../../assets/Images/skillsimage (10).svg";
// import image12 from "../../assets/Images/skillsimage (11).svg";
// import image13 from "../../assets/Images/skillsimage (12).svg";
// import image14 from "../../assets/Images/skillsimage (13).svg";
// import image15 from "../../assets/Images/skillsimage (14).svg";
// import magnifying from "../../assets/Images/magnifying.svg";

// // ─── Tune karo apni SVG ke hisaab se ──────────────────────────
// // SVG image render size (CSS mein jo height set karo)
// const SVG_H        = 80;   // sm:h-[80px] ke barabar
// // SVG ka aspect ratio (apni file ka width/height dekho)
// const SVG_ASPECT   = 0.85; // width = SVG_H * SVG_ASPECT
// const SVG_W        = SVG_H * SVG_ASPECT;
// // Glass circle ka diameter (SVG ke andar kitna bada hai circle)
// const LENS_D       = 56;   // ← isko adjust karo
// const LENS_R       = LENS_D / 2;
// // Glass circle ka top-left corner (SVG image ke andar relative position)
// const LENS_TOP     = 2;    // ← isko adjust karo
// const LENS_LEFT    = 2;    // ← isko adjust karo
// // Zoom level
// const ZOOM         = 2.3;
// // ─────────────────────────────────────────────────────────────

// function Skills() {
//   const slidersAreaRef = useRef(null);
//   const magRef         = useRef(null);
//   const canvasRef      = useRef(null);
//   const rafRef         = useRef(null);
//   const mouseRef       = useRef({ x: 0, y: 0 });

//   const drawLens = useCallback(() => {
//     rafRef.current = null;
//     const area   = slidersAreaRef.current;
//     const mag    = magRef.current;
//     const canvas = canvasRef.current;
//     if (!area || !mag || !canvas) return;

//     const { x: mx, y: my } = mouseRef.current;

//     // Move SVG wrapper so that lens circle center = cursor position
//     mag.style.left = `${mx - LENS_LEFT - LENS_R}px`;
//     mag.style.top  = `${my - LENS_TOP  - LENS_R}px`;

//     // Draw zoomed content on canvas
//     const ctx  = canvas.getContext("2d");
//     const srcX = mx - LENS_R / ZOOM;
//     const srcY = my - LENS_R / ZOOM;
//     const srcW = LENS_D / ZOOM;
//     const srcH = LENS_D / ZOOM;

//     ctx.clearRect(0, 0, LENS_D, LENS_D);
//     ctx.save();
//     ctx.beginPath();
//     ctx.arc(LENS_R, LENS_R, LENS_R, 0, Math.PI * 2);
//     ctx.clip();
//     ctx.fillStyle = "#111";
//     ctx.fillRect(0, 0, LENS_D, LENS_D);

//     const areaRect = area.getBoundingClientRect();
//     area.querySelectorAll("img.skill_slider").forEach((img) => {
//       const br = img.getBoundingClientRect();
//       const bx = br.left - areaRect.left;
//       const by = br.top  - areaRect.top;
//       if (bx + br.width < srcX || bx > srcX + srcW) return;
//       if (by + br.height < srcY || by > srcY + srcH) return;
//       try {
//         ctx.drawImage(
//           img,
//           (bx - srcX) * ZOOM,
//           (by - srcY) * ZOOM,
//           br.width  * ZOOM,
//           br.height * ZOOM
//         );
//       } catch (_) {}
//     });
//     ctx.restore();

//     rafRef.current = requestAnimationFrame(drawLens);
//   }, []);

//   useEffect(() => {
//     const area = slidersAreaRef.current;
//     if (!area) return;
//     const t = setTimeout(() => {
//       mouseRef.current = { x: area.offsetWidth / 2, y: area.offsetHeight / 2 };
//       if (magRef.current) magRef.current.style.display = "block";
//       rafRef.current = requestAnimationFrame(drawLens);
//     }, 150);
//     return () => { clearTimeout(t); if (rafRef.current) cancelAnimationFrame(rafRef.current); };
//   }, [drawLens]);

//   const handleMouseMove = useCallback((e) => {
//     const rect = slidersAreaRef.current.getBoundingClientRect();
//     mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
//   }, []);

//   const handleMouseLeave = useCallback(() => {
//     const area = slidersAreaRef.current;
//     if (!area) return;
//     const tx = area.offsetWidth / 2, ty = area.offsetHeight / 2;
//     const sx = mouseRef.current.x, sy = mouseRef.current.y;
//     const t0 = performance.now();
//     const step = (now) => {
//       const p = Math.min((now - t0) / 450, 1);
//       const ease = 1 - Math.pow(1 - p, 3);
//       mouseRef.current = { x: sx + (tx - sx) * ease, y: sy + (ty - sy) * ease };
//       if (p < 1) requestAnimationFrame(step);
//     };
//     requestAnimationFrame(step);
//   }, []);

//   const swiperCfg = (dir = "ltr") => ({
//     modules: [Autoplay, FreeMode],
//     spaceBetween: 5,
//     slidesPerView: "auto",
//     loop: true,
//     allowTouchMove: false,
//     freeMode: { enabled: true, momentum: false },
//     loopAdditionalSlides: 10,
//     autoplay: { delay: 1, disableOnInteraction: false },
//     dir,
//     speed: 5000,
//     onSwiper: (swiper) => {
//       setTimeout(() => swiper.autoplay.start(), 100);
//       swiper.el.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: false });
//       swiper.el.addEventListener("touchmove",  (e) => e.preventDefault(),  { passive: false });
//     },
//   });

//   const slides = (imgs) =>
//     [...imgs, ...imgs, ...imgs].map((src, i) => (
//       <SwiperSlide key={i}>
//         <div className="main-class">
//           <img src={src} alt="skill" className="skill_slider" crossOrigin="anonymous" />
//         </div>
//       </SwiperSlide>
//     ));

//   return (
//     <>
//       <div className="relative bg-[#000000] inline-block xl:w-[40%] firsts_slider group">
//         <img src={Blur} alt="blur effect" className="absolute right-0 -z-0 opacity-85 transition-all duration-400 group-hover:opacity-100" />

//         <div className="border border-[#292929] bg-[#000000] rounded-[8px] pt-[15px] lg:pt-[53px] pb-[37px] lg:pb-[85px]">
//           <div className="text-center py-4">
//             <h1 className="text-[#FFFFFF] text-[24px] font-bold">Skills / Tech Stack</h1>
//             <p className="text-[#BDBDBD] text-[12px] xl:text-[16px]">Tools and Technologies I Work With</p>
//           </div>

//           <div
//             className="relative"
//             ref={slidersAreaRef}
//             onMouseMove={handleMouseMove}
//             onMouseLeave={handleMouseLeave}
//           >
//             {/* ── Magnifying glass wrapper ── */}
//             <div
//               ref={magRef}
//               style={{
//                 position:      "absolute",
//                 display:       "none",
//                 pointerEvents: "none",
//                 zIndex:        50,
//                 width:         SVG_W,
//                 height:        SVG_H,
//               }}
//             >
//               {/* Canvas — sits exactly where the glass circle is in the SVG */}
//               <canvas
//                 ref={canvasRef}
//                 width={LENS_D}
//                 height={LENS_D}
//                 style={{
//                   position:     "absolute",
//                   top:          LENS_TOP,
//                   left:         LENS_LEFT,
//                   borderRadius: "50%",
//                   zIndex:       1,
//                   display:      "block",
//                 }}
//               />

//               {/* Your magnifying SVG on top — glass is transparent so canvas shows through */}
//               <img
//                 src={magnifying}
//                 alt=""
//                 style={{
//                   position: "absolute",
//                   top:      0,
//                   left:     0,
//                   width:    SVG_W,
//                   height:   SVG_H,
//                   zIndex:   2,
//                 }}
//               />
//             </div>

//             <div className="space-y-[27px] lg:space-y-[40px]">
//               <div className="slider">
//                 <Swiper {...swiperCfg("ltr")}>{slides([image1,image2,image3,image4,image5])}</Swiper>
//               </div>
//               <div className="slider">
//                 <Swiper {...swiperCfg("rtl")}>{slides([image6,image7,image8,image9,image10])}</Swiper>
//               </div>
//               <div className="slider">
//                 <Swiper {...swiperCfg("ltr")}>{slides([image11,image12,image13,image14,image15])}</Swiper>
//               </div>
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 w-[100%] -z-0">
//             <img src={Border4} alt="border line" className="w-full" />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Skills;


// real code 










































// import { useRef, useCallback, useEffect } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import { Autoplay, FreeMode } from "swiper/modules";
// import Blur from "../../assets/Images/Gradient+Blur.svg";
// import Border4 from "../../assets/Images/linesbg.svg";
// import image1 from "../../assets/Images/TypeScript.svg";
// import image2 from "../../assets/Images/skillsimage (1).svg";
// import image3 from "../../assets/Images/skillsimage (2).svg";
// import image4 from "../../assets/Images/skillsimage (3).svg";
// import image5 from "../../assets/Images/skillsimage (4).svg";
// import image6 from "../../assets/Images/skillsimage (5).svg";
// import image7 from "../../assets/Images/skillsimage (6).svg";
// import image8 from "../../assets/Images/skillsimage (7).svg";
// import image9 from "../../assets/Images/skillsimage (8).svg";
// import image10 from "../../assets/Images/skillsimage (9).svg";
// import image11 from "../../assets/Images/skillsimage (10).svg";
// import image12 from "../../assets/Images/skillsimage (11).svg";
// import image13 from "../../assets/Images/skillsimage (12).svg";
// import image14 from "../../assets/Images/skillsimage (13).svg";
// import image15 from "../../assets/Images/skillsimage (14).svg";
// import magnifying from "../../assets/Images/magnifying.svg";

// // ─── Tune karo apni SVG ke hisaab se ──────────────────────────
// const SVG_H        = 90;
// const SVG_ASPECT   = 0.90;
// const SVG_W        = SVG_H * SVG_ASPECT;
// const LENS_D       = 56;
// const LENS_R       = LENS_D / 2;
// const LENS_TOP     = 2;
// const LENS_LEFT    = 2;
// const ZOOM         = 2.3;
// // ─────────────────────────────────────────────────────────────

// function Skills() {
//   const slidersAreaRef = useRef(null);
//   const magRef         = useRef(null);
//   const canvasRef      = useRef(null);
//   const rafRef         = useRef(null);
//   const mouseRef       = useRef({ x: 0, y: 0 });
  
//   // 🆕 IMPROVED MOBILE DRAG STATE
//   const isDragging = useRef(false);
//   const dragStartPos = useRef({ x: 0, y: 0 });
//   const lastTouchPos = useRef({ x: 0, y: 0 });

//   const drawLens = useCallback(() => {
//     rafRef.current = null;
//     const area = slidersAreaRef.current;
//     const mag = magRef.current;
//     const canvas = canvasRef.current;
//     if (!area || !mag || !canvas) return;

//     const { x: mx, y: my } = mouseRef.current;
//     mag.style.left = `${mx - LENS_LEFT - LENS_R}px`;
//     mag.style.top = `${my - LENS_TOP - LENS_R}px`;

//     const ctx = canvas.getContext("2d");
//     const srcX = mx - LENS_R / ZOOM;
//     const srcY = my - LENS_R / ZOOM;
//     const srcW = LENS_D / ZOOM;
//     const srcH = LENS_D / ZOOM;

//     ctx.clearRect(0, 0, LENS_D, LENS_D);
//     ctx.save();
//     ctx.beginPath();
//     ctx.arc(LENS_R, LENS_R, LENS_R, 0, Math.PI * 2);
//     ctx.clip();
//     ctx.fillStyle = "#111";
//     ctx.fillRect(0, 0, LENS_D, LENS_D);

//     const areaRect = area.getBoundingClientRect();
//     area.querySelectorAll("img.skill_slider").forEach((img) => {
//       const br = img.getBoundingClientRect();
//       const bx = br.left - areaRect.left;
//       const by = br.top - areaRect.top;
//       if (bx + br.width < srcX || bx > srcX + srcW) return;
//       if (by + br.height < srcY || by > srcY + srcH) return;
//       try {
//         ctx.drawImage(
//           img,
//           (bx - srcX) * ZOOM,
//           (by - srcY) * ZOOM,
//           br.width * ZOOM,
//           br.height * ZOOM
//         );
//       } catch (_) {}
//     });
//     ctx.restore();

//     rafRef.current = requestAnimationFrame(drawLens);
//   }, []);

//   // 🆕 IMPROVED DRAG START
//   const handleDragStart = useCallback((e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
//     isDragging.current = true;
//     const clientX = e.clientX || e.touches?.[0]?.clientX || 0;
//     const clientY = e.clientY || e.touches?.[0]?.clientY || 0;
    
//     dragStartPos.current = { x: clientX, y: clientY };
//     lastTouchPos.current = { x: clientX, y: clientY };
    
//     document.body.style.cursor = 'grabbing';
//     document.body.style.userSelect = 'none';
//   }, []);

//   // 🆕 SMOOTH MOBILE DRAG WITH BOUNDS CHECKING
//   const handleDragMove = useCallback((e) => {
//     if (!isDragging.current) return;
    
//     e.preventDefault();
//     e.stopPropagation();
    
//     const clientX = e.clientX || e.touches?.[0]?.clientX;
//     const clientY = e.clientY || e.touches?.[0]?.clientY;
    
//     if (!clientX || !clientY) return;
    
//     const area = slidersAreaRef.current;
//     if (!area) return;
    
//     const rect = area.getBoundingClientRect();
//     const padding = 25;
    
//     // 🆕 Smooth movement with bounds
//     const deltaX = clientX - lastTouchPos.current.x;
//     const deltaY = clientY - lastTouchPos.current.y;
    
//     let newX = mouseRef.current.x + deltaX * 0.8; // 🆕 Smooth factor
//     let newY = mouseRef.current.y + deltaY * 0.8;
    
//     // 🆕 Clamp to bounds
//     newX = Math.max(padding, Math.min(newX, rect.width - padding));
//     newY = Math.max(padding, Math.min(newY, rect.height - padding));
    
//     mouseRef.current = { x: newX, y: newY };
//     lastTouchPos.current = { x: clientX, y: clientY };
//   }, []);

//   // 🆕 IMPROVED DRAG END WITH SMOOTH SNAPBACK
//   const handleDragEnd = useCallback(() => {
//     if (!isDragging.current) return;
    
//     isDragging.current = false;
//     document.body.style.cursor = 'default';
//     document.body.style.userSelect = '';

//     // 🆕 Ultra smooth snap back
//     const area = slidersAreaRef.current;
//     if (!area) return;
    
//     const targetX = area.offsetWidth / 2;
//     const targetY = area.offsetHeight / 2;
//     const startX = mouseRef.current.x;
//     const startY = mouseRef.current.y;
//     const startTime = performance.now();
    
//     const animateSnap = (currentTime) => {
//       const elapsed = currentTime - startTime;
//       const duration = 600; // 🆕 Longer smooth duration
//       const progress = Math.min(elapsed / duration, 1);
      
//       // 🆕 Ultra smooth easing (easeOutQuart)
//       const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
//       mouseRef.current.x = startX + (targetX - startX) * easeOutQuart;
//       mouseRef.current.y = startY + (targetY - startY) * easeOutQuart;
      
//       if (progress < 1) {
//         requestAnimationFrame(animateSnap);
//       }
//     };
    
//     requestAnimationFrame(animateSnap);
//   }, []);

//   useEffect(() => {
//     const area = slidersAreaRef.current;
//     if (!area) return;
    
//     const t = setTimeout(() => {
//       mouseRef.current = { x: area.offsetWidth / 2, y: area.offsetHeight / 2 };
//       if (magRef.current) magRef.current.style.display = "block";
//       rafRef.current = requestAnimationFrame(drawLens);
//     }, 150);

//     // 🆕 BETTER EVENT HANDLING
//     const handlePointerDown = (e) => {
//       if (e.pointerType === 'mouse') {
//         handleDragStart(e);
//       }
//     };

//     const handlePointerMove = (e) => {
//       if (e.pointerType === 'mouse') {
//         handleDragMove(e);
//       }
//     };

//     // 🆕 Pointer events for better mobile support
//     area.addEventListener('pointerdown', handlePointerDown, { passive: false });
//     document.addEventListener('pointermove', handlePointerMove, { passive: false });
//     document.addEventListener('pointerup', handleDragEnd, { passive: false });
//     document.addEventListener('pointercancel', handleDragEnd, { passive: false });

//     return () => {
//       clearTimeout(t);
//       area.removeEventListener('pointerdown', handlePointerDown);
//       document.removeEventListener('pointermove', handlePointerMove);
//       document.removeEventListener('pointerup', handleDragEnd);
//       document.removeEventListener('pointercancel', handleDragEnd);
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     };
//   }, [drawLens, handleDragMove, handleDragEnd]);

//   const handleMouseMove = useCallback((e) => {
//     if (isDragging.current) return;
//     const rect = slidersAreaRef.current?.getBoundingClientRect();
//     if (rect) {
//       mouseRef.current = { 
//         x: Math.max(25, Math.min(e.clientX - rect.left, rect.width - 25)),
//         y: Math.max(25, Math.min(e.clientY - rect.top, rect.height - 25))
//       };
//     }
//   }, []);

//   const handleMouseLeave = useCallback(() => {
//     if (isDragging.current) return;
//     const area = slidersAreaRef.current;
//     if (!area) return;
//     const targetX = area.offsetWidth / 2;
//     const targetY = area.offsetHeight / 2;
//     const startX = mouseRef.current.x;
//     const startY = mouseRef.current.y;
//     const startTime = performance.now();
    
//     const animateSnap = (currentTime) => {
//       const elapsed = currentTime - startTime;
//       const progress = Math.min(elapsed / 450, 1);
//       const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
//       mouseRef.current.x = startX + (targetX - startX) * easeOutQuart;
//       mouseRef.current.y = startY + (targetY - startY) * easeOutQuart;
      
//       if (progress < 1) {
//         requestAnimationFrame(animateSnap);
//       }
//     };
    
//     requestAnimationFrame(animateSnap);
//   }, []);

//   const swiperCfg = (dir = "ltr") => ({
//     modules: [Autoplay, FreeMode],
//     spaceBetween: 5,
//     slidesPerView: "auto",
//     loop: true,
//     allowTouchMove: false, // 🆕 Disable swiper touch
//     freeMode: { enabled: true, momentum: false },
//     loopAdditionalSlides: 10,
//     autoplay: { delay: 1, disableOnInteraction: false },
//     dir,
//     speed: 5000,
//     onSwiper: (swiper) => {
//       setTimeout(() => swiper.autoplay.start(), 100);
//       // 🆕 Completely disable swiper touch events
//       swiper.el.style.touchAction = 'none';
//       swiper.el.style.webkitTouchCallout = 'none';
//       swiper.el.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: false });
//       swiper.el.addEventListener("touchmove", (e) => {
//         e.preventDefault();
//         e.stopPropagation();
//       }, { passive: false });
//     },
//   });

//   const slides = (imgs) => [...imgs, ...imgs, ...imgs].map((src, i) => (
//     <SwiperSlide key={i}>
//       <div className="main-class">
//         <img src={src} alt="skill" className="skill_slider" crossOrigin="anonymous" />
//       </div>
//     </SwiperSlide>
//   ));

//   return (
//     <>
//       <div className="relative bg-[#000000] inline-block xl:w-[40%] firsts_slider group overflow-hidden">
//         {/* 🆕 Overflow hidden parent */}
//         <img src={Blur} alt="blur effect" className="absolute right-0 -z-0 opacity-85 transition-all duration-400 group-hover:opacity-100" />

//         <div className="border border-[#292929] bg-[#000000] rounded-[8px] pt-[15px] lg:pt-[53px] pb-[37px] lg:pb-[85px]">
//           <div className="text-center py-4">
//             <h1 className="text-[#FFFFFF] text-[24px] font-bold">Skills / Tech Stack</h1>
//             <p className="text-[#BDBDBD] text-[12px] xl:text-[16px]">Tools and Technologies I Work With</p>
//           </div>

//           {/* 🆕 Overflow hidden + smooth drag container */}
//           <div
//             className="relative overflow-hidden" // 🆕 Overflow hidden
//             ref={slidersAreaRef}
//             onMouseMove={handleMouseMove}
//             onMouseLeave={handleMouseLeave}
//             style={{
//               touchAction: 'none', // 🆕 Prevent default touch scroll
//               WebkitTouchCallout: 'none',
//               WebkitUserSelect: 'none',
//               userSelect: 'none',
//             }}
//           >
//             {/* 🆕 Magnifying glass */}
//             <div
//               ref={magRef}
//               style={{
//                 position: "absolute",
//                 display: "none",
//                 pointerEvents: "auto",
//                 zIndex: 50,
//                 width: SVG_W,
//                 height: SVG_H,
//                 cursor: "grab",
//                 touchAction: 'none',
//               }}
//               className="select-none shadow-lg"
//             >
//               <canvas
//                 ref={canvasRef}
//                 width={LENS_D}
//                 height={LENS_D}
//                 style={{
//                   position: "absolute",
//                   top: LENS_TOP,
//                   left: LENS_LEFT,
//                   borderRadius: "50%",
//                   zIndex: 1,
//                   pointerEvents: "none",
//                   display: "block",
//                 }}
//               />

//               <img
//                 src={magnifying}
//                 alt=""
//                 style={{
//                   position: "absolute",
//                   top: -3,
//                   left: -1,
//                   width: SVG_W,
//                   height: SVG_H,
//                   zIndex: 2,
//                   pointerEvents: "none",
//                 }}
//               />
//             </div>

//             <div className="space-y-[27px] lg:space-y-[40px]">
//               <div className="slider">
//                 <Swiper {...swiperCfg("ltr")}>{slides([image1,image2,image3,image4,image5])}</Swiper>
//               </div>
//               <div className="slider">
//                 <Swiper {...swiperCfg("rtl")}>{slides([image6,image7,image8,image9,image10])}</Swiper>
//               </div>
//               <div className="slider">
//                 <Swiper {...swiperCfg("ltr")}>{slides([image11,image12,image13,image14,image15])}</Swiper>
//               </div>
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 w-[100%] -z-0">
//             <img src={Border4} alt="border line" className="w-full" />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Skills;