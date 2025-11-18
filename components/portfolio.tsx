"use client";

import Link from "next/link";

const projects = [
  {
    title: "Growth Nations",
    tags: ["Web App", "React", "API"],
    description:
      "An online course selling platform designed to empower learners and educators. It features a modern UI, secure payments, and an intuitive experience for browsing, purchasing, and accessing courses with ease.",
    link: "https://www.growthnations.in",
  },
  {
    title: "Quick Chat App",
    tags: ["Web App", "React", "API"],
    description:
      "A chat app allows users to send and receive real-time messages, either one-on-one or in group conversations, through text, images, and sometimes video. It often includes features like notifications, user profiles, and chat history. Perfect for seamless communication between individuals or groups.",
    link: "https://quickchat-app-w2sy.onrender.com/",
  },
  {
    title: "Brainwave Landing Page",
    tags: ["Web App", "React", "API"],
    description:
      "A sleek and modern landing page designed for Brainwave, featuring clean UI, engaging animations, and a responsive layout. Built to showcase AI-powered solutions while providing an intuitive user experience.",
    link: "https://brain-waise.netlify.app/",
  },
  {
    title: "Freenzei Landing Page",
    tags: ["Web App", "Dashboard", "Analytics"],
    description:
      "Freenzei is a modern and engaging landing page designed to capture attention and drive conversions. With a sleek design, smooth animations, and a user-friendly interface, it effectively showcases your brand, product, or service.",
      link:"https://freenzei.netlify.app/",
  },
  {
    title: "Mobile Fitness App",
    tags: ["Mobile App", "iOS", "Android"],
    description: "Foodize.com is your go-to online platform for hassle-free food ordering. Explore a wide variety of cuisines, discover local favorites, and enjoy delicious meals delivered right to your doorstep. Satisfy your cravings with ease and convenience",
  },
  {
    title: "Brand Identity",
    tags: ["Design", "Branding"],
    description: "Complete visual identity system",
  },
];

export default function Portfolio() {
  return (
    <section className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
            Featured Work
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Showcasing our best projects and what we&apos;ve built for clients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10 hover:border-primary/60 transition-all duration-300 cursor-pointer"
            >
              {/* Placeholder image */}
              <div className="w-full aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative overflow-hidden group-hover:shadow-lg group-hover:shadow-primary/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-4xl opacity-40 group-hover:opacity-60 transition-opacity">
                  {["🌐", "📱", "💻"][idx % 3]}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-foreground/60 text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs rounded-md bg-primary/20 text-primary border border-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={project.link || "#"}
                  target={project.link ? "_blank" : "_self"}
                  className="mt-4 text-primary font-medium flex items-center gap-2 group-hover:gap-3 transition-all text-sm"
                >
                  View Project
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
