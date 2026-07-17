import React, { useEffect } from 'react'
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { RiArrowRightLongLine } from '@remixicon/react'
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger);
const Hero2 = () => {
    useGSAP(() => {
    let tl = gsap.timeline();
    tl.from(".page .txt", {
      y: 60,
      opacity: 0, 
      duration: 2,
      stagger:0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".page .txt",
        scroller: "body",
        start: "top 75%",
        end: "bottom 30%",
        scrub: 2,
      },
    });
    tl.from(".page .img", {
      y: 80,
      opacity: 0,
      ease: "circ.out",
      stagger:0.1,
      scrollTrigger: {
        trigger: ".page .img",
        scroller: "body",
        start: "top 90%",
        end: "bottom 40%",
        scrub: 2,
      },
    });
    tl.from(".page .txt-2", {
      x: '-70',
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".page .txt-2",
        scroller: "body",
        start: "top 75%",
        end: "bottom 30%",
        scrub: 1,
      },
    });
  }, []);
  return (
    <div className="h-auto w-full text-secondary bg-[#F8F8F8] page">
      <div className="flex justify-center items-center pt-3 lg:pt-20 txt">
        <h3>Latest</h3>
      </div>
      <div className="flex justify-center items-center mt-3 txt">
        <h1 className="text-5xl md:text-6xl lg:text-9xl font-bold">NOMINEES</h1>
      </div>
      <div className="flex flex-col justify-center items-center mt-3">
        <h3 className="lg:text-xl txt">Vote for the latest websites on</h3>
        <h3 className="lg:text-xl txt">Awwwards</h3>
      </div>
      <div className="grid-cols-1 lg:flex justify-center items-center gap-3 mt-6">
        <div className="px-4 lg:ml-8 img">
          <img
            src="https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/06/6a3e98331ce4d715437463.png"
            className="w-auto h-auto rounded-xl"
          />
          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">Patch Ai</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/359670/654be4d6925ec286473249.png"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-[18px] font-medium relative underline">
              Rogue Studio
              <span className="absolute top-1 -right-6 text-xs font-mono">
                PRO
              </span>
            </span>
          </h3>
        </div>
        <div className="px-4 mt-4 lg:mt-0 img">
          <img
            src="https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/07/6a454747c6f52882904593.png"
            className="w-auto h-auto rounded-xl"
          />
          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">Micheal Gatt</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/250950/538c4ed159b91.jpeg"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-[18px] font-medium relative underline">
              Merci Micheal
              <span className="absolute top-1 -right-6 text-xs font-mono">
                PRO
              </span>
            </span>
          </h3>
        </div>
        <div className="px-4 py-5 lg:mr-8 img">
          <img
            src="https://assets.awwwards.com/awards/media/cache/thumb_880_660/submissions/2026/07/6a450f252d19e357644605.jpg"
            className="w-auto h-auto rounded-xl"
          />
          <h3 className="flex items-center gap-3 pt-3">
            <span className="text-[18px] font-medium">LIKOVA</span>
            <span className="text-[10px]">by</span>
            <img
              src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/688266/61e6a1eaed23a178058347.png"
              className="w-10 h-10 rounded-full"
            />
            <span className="text-[18px] font-medium relative underline">
              Vide Infra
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
          View Nominees
        </h3>
      </div>
    </div>
  );
}

export default Hero2