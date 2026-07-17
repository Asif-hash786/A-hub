import React, { useEffect } from 'react'
import { gsap } from "gsap";
const Hero1 = () => {
  useEffect(() => {
    let tl = gsap.timeline();
    tl.from('.txt', {
      y: "30",
      duration: 1,
      opacity: 0,
      stagger: 0.2,
      ease:"circ.out"
    })
  })
  return (
    <div className="h-auto w-full bg-[#E9E9E9]">
      <div className="flex justify-center items-center pt-8 gap-3 text-[14px] font-semibold text-[#222222]">
        <h3 className='txt'>Site of the day</h3>
        <h3 className="outline rounded px-2 txt">Jul 16,2026</h3>
        <h3 className='txt'>Score 7.18 of 10</h3>
      </div>
      <div className="flex justify-center items-center uppercase font-semibold pt-4 text-[#222222]">
        <h1 className="text-4xl md:text-6xl lg:text-[150px] relative txt">
          Coffeetech
          <span className="absolute lg:text-[150px] font-mono tracking-wider txt">
            ®
          </span>
        </h1>
      </div>
      <div className="flex justify-center items-center gap-12 pt-4 text-[#222222]">
        <div className="flex justify-center items-center gap-2">
          <img
            src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/1422151/62133622816ab576808687.jpg"
            alt=""
            className="h-8 w-8 rounded-full txt"
          />
          <h3 className="hidden lg:flex underline text-xl font-medium relative txt">
            Or Halevi
            <span className="absolute top-1.5 -right-7 text-xs font-mono">
              PRO
            </span>
          </h3>
        </div>
        <div className="flex justify-center items-center gap-2 uppercase">
          <img
            src="https://assets.awwwards.com/awards/media/cache/thumb_user_70/avatar/2198402/6570113d458f3006587200.jpg"
            alt=""
            className="h-8 w-8 rounded-full txt"
          />
          <h3 className="hidden lg:flex underline text-xl font-semibold tracking-wide relative txt">
            makethecut
            <span className="absolute -right-4 text-2xl font-mono">®</span>
          </h3>
        </div>
      </div>
      <div className="pt-12 lg:pt-18 pb-14">
        <img
          src="https://assets.awwwards.com/awards/submissions/2026/04/69d4c97ce83ab289966333.png"
          alt=""
          className="w-full sm:h-40 md:h-150 lg:h-auto lg:px-3 lg:py-3 lg:rounded-[20px]"
        />
      </div>
    </div>
  );
}

export default Hero1