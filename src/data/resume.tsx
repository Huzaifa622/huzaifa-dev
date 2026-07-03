import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, Building2, Briefcase, Code2, Terminal } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";

export const DATA = {
  name: "Muhammad Huzaifa Tanveer",
  initials: "MH",
  url: "https://github.com/huzaifa622",
  location: "Karachi, Pakistan",
  locationLink: "https://www.google.com/maps/place/Karachi",
  description:
    "Full stack Developer. Eager to grow and make measurable impact in a dynamic organization.",
  summary:
    "Results-driven professional with a track record of delivering 10+ production-ready projects, consistently meeting deadlines and quality standards. Skilled in problem-solving, cross team collaboration, and reducing development bottlenecks by up to 30% through efficient solutions and modern technologies.",
  avatarUrl: "/me.png",
  skills: [
    { name: "NextJs", icon: NextjsIconDark },
    { name: "ReactJs", icon: ReactLight },
    { name: "NodeJs", icon: Nodejs },
    { name: "ExpressJs" },
    { name: "Typescript", icon: Typescript },
    { name: "Supabase" },
    { name: "NestJs" },
    { name: "Firebase" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "thuzaifa07@gmail.com",
    tel: "+92 318 8369689",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/huzaifa622",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/huzaifa-tanveer-a81533249/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "#",
        icon: Icons.x,
        navbar: false,
      },
      Youtube: {
        name: "Youtube",
        url: "#",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:thuzaifa07@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "LaunchBox Pakistan",
      href: "",
      badges: [],
      location: "Karachi",
      title: "Web Developer",
      logoUrl: "",
      icon: Briefcase,
      start: "FEB 2025",
      end: "PRESENT",
      description:
        "Developed responsive and interactive user interfaces using React, TypeScript, and Tailwind CSS. Optimized UI performance, improved accessibility, and implemented reusable components to enhance scalability. Collaborated with designers and backend teams to deliver vendor management and client profile platforms with a seamless user experience.",
    },
    {
      company: "HNH Tech Solutions",
      href: "",
      badges: [],
      location: "Karachi",
      title: "Full Stack Developer",
      logoUrl: "",
      icon: Code2,
      start: "JAN 2024",
      end: "FEB 2025",
      description:
        "Developed and deployed full-stack web applications using Next.js and TypeScript, leveraging server-side rendering (SSR) and API routes for backend functionality. Built responsive, SEO-friendly interfaces and optimized performance, ensuring scalable and maintainable code.",
    },
  ],
  education: [
    {
      school: "Sindh Madressatul Islam University",
      href: "https://smiu.edu.pk/",
      degree: "Bachelors in Computer Science (4.0 / 3.3)",
      logoUrl: "https://www.google.com/s2/favicons?sz=64&domain=smiu.edu.pk",
      start: "2022",
      end: "2026",
    },
    {
      school: "DJ Sindh Govt Science College",
      href: "",
      degree: "Pre-Engineering",
      logoUrl: "",
      icon: Building2,
      start: "2020",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "Bid the Bezel",
      href: "https://bidthebezel.com",
      dates: "",
      active: true,
      description:
        "Developed a MERN-based e-commerce platform featuring fixed-price listings and real-time auctions. Implemented secure authentication, bidding workflows, RESTful APIs, and MongoDB-based data management with a responsive React.js UI. Focused on performance optimization and clean, scalable architecture for a smooth user experience.",
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
      ],
      links: [
        {
          type: "Website",
          href: "https://bidthebezel.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/bidthebezel.png",
      video: "",
    },
    {
      title: "Epic Rides",
      href: "https://admin.epicridesapp.com",
      dates: "",
      active: true,
      description:
        "Developed a comprehensive Epic Rides Admin Panel to manage riders, drivers, trips, payments, and platform operations from a centralized dashboard. Implemented real-time analytics, ride monitoring, and user tracking to provide actionable business insights. Built a role-based access control system with customizable sub-admin permissions for secure and efficient management.",
      technologies: [
        "React.js",
        "Node.js",
      ],
      links: [
        {
          type: "Website",
          href: "https://admin.epicridesapp.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/epic.png",
      video: "",
    },
    {
      title: "Games4fun",
      href: "https://www.game4funpcs.com",
      dates: "",
      active: true,
      description:
        "Developed Game4FunPCs — a full-stack eCommerce platform for custom PC building using Next.js, Node.js, Express.js, and MongoDB. Built responsive UI, backend APIs, and dynamic product management features for a smooth user experience. Deployed and maintained the platform on Vercel for scalable and reliable production delivery.",
      technologies: [
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Vercel"
      ],
      links: [
        {
          type: "Website",
          href: "https://www.game4funpcs.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/game4funpcs.png",
      video: "",
    },
    {
      title: "Dexnive",
      href: "https://dexnive.com",
      dates: "",
      active: true,
      description:
        "Designed and developed Dexnive — a responsive brand website built with Next.js 16 and TypeScript. Implemented Tailwind CSS for clean, utility-first styling and Framer Motion for smooth animations, with SSR-based performance optimization and SEO best practices. Integrated APIs for dynamic content and deployed on Vercel.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Vercel"
      ],
      links: [
        {
          type: "Website",
          href: "https://dexnive.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/dexnive.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "SMIT Hackathon",
      dates: "August 9th, 2025",
      location: "",
      description: "Attended the SMIT Hackathon.",
      icon: Terminal,
      image: "",
      links: [],
    },
    {
      title: "Google Hackathon",
      dates: "February 3rd, 2024",
      location: "",
      description: "Participated in the Google Hackathon.",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
      links: [],
    },
  ],
} as const;
