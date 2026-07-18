import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom"
import { gsap } from "gsap";
import { useGSAP } from '@gsap/react';
import {
  RiMenuLine,
  RiSearchLine,
  RiUserFollowLine,
  RiCloseLine,
  RiArrowDownSLine,
} from "@remixicon/react";
const Navbar1 = () => {
  const [isopen, setIsOpen] = useState(false);
  const links = [
    {
      labels: "Explore",
      href: "explore",
    },
    {
      labels: "Awards",
      href: "awards",
    },
    {
      labels: "By Category",
      href: "category",
    },
    {
      labels: "By Technology",
      href: "technology",
    },
    {
      labels: "Collections",
      href: "collections",
    },
    {
      labels: "Blog",
      href: "blog",
    },
    {
      labels: "Directory",
      href: "directory",
    },
    {
      labels: "Academy",
      href: "academy",
    },
    {
      labels: "Jobs",
      href: "jobs",
    },
    {
      labels: "Market",
      href: "market",
    },
  ];
  useGSAP(() => {
    let tl = gsap.timeline();
    tl.from(".logo", {
      y: "-30",
      duration: 0.5,
      opacity: 0,
      ease: "circ.out",
    });
    tl.from(".link", {
      y: "-30",
      duration: 0.5,
      opacity: 0,
      stagger: 0.2,
      ease:'circ.out'
    });
    tl.from(".auth", {
      y: "-30",
      duration: 0.5,
      opacity: 0,
      stagger: 0.2,
      ease: "circ.out",
    });
  },[])
  return (
    <nav className="h-auto w-full bg-primary">
      <div className="flex items-center justify-between px-4 md:px-8 lg:px-14 py-3">
        <div onClick={() => setIsOpen(!isopen)} className="lg:hidden">
          <RiMenuLine size={22} color="#222222" className="cursor-pointer" />
        </div>
        <div className="logo flex items-center cursor-pointer">
          <h1
            className=" text-2xl font-bold text-secondary
          "
          >
            W
          </h1>
          <h1 className="text-3xl font-bold mb-2 text-secondary">.</h1>
        </div>
        <div className=" hidden lg:flex gap-5">
          <Link to="/explore" className="flex items-center link">
            Explore
            <RiArrowDownSLine size={16} color="#222222" />
          </Link>
          <Link to="/directory" className="link">
            Directory
          </Link>
          <Link to="/academy" className="link">
            Academy
          </Link>
          <Link to="/jobs" className="link">
            Jobs
          </Link>
          <Link to="/market" className="link">
            Market
          </Link>
        </div>
        <div className="flex items-center rounded-lg px-3 py-2 bg-[#DDDDDD] w-60 md:w-100 lg:w-130 text-secondary">
          <RiSearchLine
            size={16}
            color="#222222"
            className="text-fray-500 mr-2"
          />
          <input
            type="text"
            placeholder="Search by inspiration"
            className="flex-1 outline-none bg-[#DDDDDD] text-secondary"
          />
        </div>
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-5">
            <Link to="/login" className="cursor-pointer auth">
              Login
            </Link>
            <Link to="/sign-up" className="cursor-pointer auth">
              Sign Up
            </Link>
          </div>
          <div className="lg:flex gap-5 items-center md:hidden ">
            <Link
              to="/pro"
              className="bg-black text-[#DDDDDD] px-4 py-2 rounded-[10px] cursor-pointer auth"
            >
              Be Pro
            </Link>
            <Link
              to="/submit"
              className="border rounded-[10px] px-4 py-2 hover:text-[#DDDDDD] hover:bg-secondary cursor-pointer auth"
            >
              Submit Website
            </Link>
          </div>
        </div>
        <div className="md:hidden">
          <RiUserFollowLine size={26} className="cursor-pointer" />
        </div>
      </div>
      <div className="lg:hidden">
        {isopen && (
          <ul className="font-semibold text-secondary h-auto w-full">
            {links.map((link) => (
              <li
                key={link.href}
                to={link.href}
                className="leading-15.5 hover:bg-white px-5"
              >
                {link.labels}
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}

export default Navbar1