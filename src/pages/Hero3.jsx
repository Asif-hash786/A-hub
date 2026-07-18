import React from 'react'
import {
  RiArrowRightLongLine,
  RiArrowRightUpLongLine,
  RiBookmarkLine,
} from "@remixicon/react";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/all';
gsap.registerPlugin(ScrollTrigger);
const Hero3 = () => {
  useGSAP(() => {
    gsap.from(".main .heading", {
      x: "-20",
      opacity: 0,
      duration: 0.3,
      stagger: 0.2,
      ease: "circ.out",
      scrollTrigger: {
        trigger: ".main .heading",
        scroller: "body",
        start: "top 75%",
        end: "bottom 10%",
        scrub: 2,
        toggleActions: "play reverse play reverse",
      },
    });
    gsap.from(".main .img", {
      y: "80",
      opacity: 0,
      duration: 1,
      ease: "circ.out",
      stagger:0.3,
      scrollTrigger: {
        trigger: ".main .img",
        scroller: "body",
        start: "top 90%",
        end: "bottom 40%",
        scrub: 2,
      },
    });
  },[])
  return (
    <div className="text-secondary pt-15 lg:pt-30 bg-[#F8F8F8] main">
      <div className="lg:ml-8 px-4 heading">
        <h3>Winners</h3>
      </div>
      <div className="px-4 lg:ml-8 text-3xl lg:text-5xl mt-4 font-bold">
        <h1 className='heading'>Recent Sites</h1>
        <h1 className='heading'>of the Day .</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center mt-6">
        <div className="px-4 lg:ml-8 img">
          <div className="relative group overflow-hidden rounded-xl w-fit">
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/04/69d4c97ce83ab289966333.png"
              className="rounded-xl block"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500"></div>
            <div
              className="absolute bottom-8 left-0 w-full px-8 z-10
             opacity-0 translate-y-6
             group-hover:opacity-100
             group-hover:translate-y-0
             transition-all duration-500"
            >
              <h3 className="text-white uppercase text-sm mb-2">Website</h3>

              <div className="flex items-center justify-between w-full">
                <h2 className="text-white text-2xl font-bold">CoffeeTech</h2>

                <div className="flex gap-3">
                  <RiArrowRightUpLongLine className="text-white" size={30} />
                  <RiBookmarkLine className="text-white" size={30} />
                </div>
              </div>
            </div>
          </div>

          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">CoffeeTech</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/1422151/62133622816ab576808687.jpg"
              className="w-10 h-10 rounded-full"
            />

            <span className="text-[18px] font-medium underline relative">
              Or Halevi
              <span className="absolute top-1 -right-6 text-xs">PRO</span>
            </span>
          </h3>
        </div>
        <div className="px-4 lg:px-8 mt-4 lg:mt-0 img">
          <div className="relative group overflow-hidden rounded-xl w-fit">
            <img
              src="  https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/06/6a2eb6410a040408732665.jpg"
              className="rounded-xl block"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500"></div>
            <div
              className="absolute bottom-8 left-0 w-full px-8 z-10
             opacity-0 translate-y-6
             group-hover:opacity-100
             group-hover:translate-y-0
             transition-all duration-500"
            >
              <h3 className="text-white uppercase text-sm mb-2">Website</h3>

              <div className="flex items-center justify-between w-full">
                <h2 className="text-white text-2xl font-bold">RISK</h2>

                <div className="flex gap-3">
                  <RiArrowRightUpLongLine className="text-white" size={30} />
                  <RiBookmarkLine className="text-white" size={30} />
                </div>
              </div>
            </div>
          </div>
          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">Risk</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/563761/67877d510e08a059379887.jpg"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-[18px] font-medium relative underline">
              FLOT NOIR
              <span className="absolute top-1 -right-6 text-xs font-mono">
                PRO
              </span>
            </span>
          </h3>
        </div>
        <div className="px-4 py-5 lg:mr-8 img">
          <div className="relative group overflow-hidden rounded-xl w-fit">
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/05/6a1c09bf6c5f3457361940.jpg"
              className="rounded-xl block"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500"></div>
            <div
              className="absolute bottom-8 left-0 w-full px-8 z-10
             opacity-0 translate-y-6
             group-hover:opacity-100
             group-hover:translate-y-0
             transition-all duration-500"
            >
              <h3 className="text-white uppercase text-sm mb-2">Website</h3>

              <div className="flex items-center justify-between w-full">
                <h2 className="text-white text-2xl font-bold">
                  HOUSE OF HONEY
                </h2>

                <div className="flex gap-3">
                  <RiArrowRightUpLongLine className="text-white" size={30} />
                  <RiBookmarkLine className="text-white" size={30} />
                </div>
              </div>
            </div>
          </div>
          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">House of Honey</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/933079/68a08dc14cd44876593619.jpg"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-[18px] font-medium relative underline">
              Edoardo Lunardi
              <span className="absolute top-1 -right-6 text-xs font-mono">
                PRO
              </span>
            </span>
          </h3>
        </div>
        <div className="px-4 lg:ml-8 img">
          <div className="relative group overflow-hidden rounded-xl w-fit">
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/06/6a1dce6173488395542922.jpg"
              className="rounded-xl block"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500"></div>
            <div
              className="absolute bottom-8 left-0 w-full px-8 z-10
             opacity-0 translate-y-6
             group-hover:opacity-100
             group-hover:translate-y-0
             transition-all duration-500"
            >
              <h3 className="text-white uppercase text-sm mb-2">Website</h3>

              <div className="flex items-center justify-between w-full">
                <h2 className="text-white text-2xl font-bold">
                  PP NEUE MONTREAL
                </h2>

                <div className="flex gap-3">
                  <RiArrowRightUpLongLine className="text-white" size={30} />
                  <RiBookmarkLine className="text-white" size={30} />
                </div>
              </div>
            </div>
          </div>
          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">PP Neue</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/921100/692760d8d95de562888419.png"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-[18px] font-medium relative underline">
              Demande Speciale
              <span className="absolute top-1 -right-6 text-xs font-mono">
                PRO
              </span>
            </span>
          </h3>
        </div>
        <div className="px-4 lg:px-8 mt-4 lg:mt-0 img">
          <div className="relative group overflow-hidden rounded-xl w-fit">
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/05/6a0c2a3bc1997573123192.png"
              className="rounded-xl block"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500"></div>
            <div
              className="absolute bottom-8 left-0 w-full px-8 z-10
             opacity-0 translate-y-6
             group-hover:opacity-100
             group-hover:translate-y-0
             transition-all duration-500"
            >
              <h3 className="text-white uppercase text-sm mb-2">Website</h3>

              <div className="flex items-center justify-between w-full">
                <h2 className="text-white text-2xl font-bold">LONGBOW</h2>

                <div className="flex gap-3">
                  <RiArrowRightUpLongLine className="text-white" size={30} />
                  <RiBookmarkLine className="text-white" size={30} />
                </div>
              </div>
            </div>
          </div>
          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">Longbow</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/1584875/69a54b29aec67966769900.png"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-[18px] font-medium relative underline">
              Digital Butlers
              <span className="absolute top-1 -right-6 text-xs font-mono">
                PRO
              </span>
            </span>
          </h3>
        </div>
        <div className="px-4 py-5 lg:mr-8 img">
          <div className="relative group overflow-hidden rounded-xl w-fit">
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/05/6a1555824c703667376942.png"
              className="rounded-xl block"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500"></div>
            <div
              className="absolute bottom-8 left-0 w-full px-8 z-10
             opacity-0 translate-y-6
             group-hover:opacity-100
             group-hover:translate-y-0
             transition-all duration-500"
            >
              <h3 className="text-white uppercase text-sm mb-2">Website</h3>

              <div className="flex items-center justify-between w-full">
                <h2 className="text-white text-2xl font-bold">Vectr</h2>

                <div className="flex gap-3">
                  <RiArrowRightUpLongLine className="text-white" size={30} />
                  <RiBookmarkLine className="text-white" size={30} />
                </div>
              </div>
            </div>
          </div>
          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">Vectr</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/1094693/6753abc24f0a4344602862.png"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-[18px] font-medium relative underline">
              Utsubo
              <span className="absolute top-1 -right-6 text-xs font-mono">
                PRO
              </span>
            </span>
          </h3>
        </div>
      </div>
      <div className="lg:flex justify-center items-center mt-5 px-3 py-5 txt-2">
        <h3 className="flex justify-center items-center text-[16px]">
          Check out all submitted websites
        </h3>
        <h3 className="flex justify-center items-center text-[16px] font-semibold mt-5 lg:mt-0 underline">
          <span className="px-2">
            <RiArrowRightLongLine />
          </span>
          View Winners
        </h3>
      </div>
    </div>
  );
}

export default Hero3