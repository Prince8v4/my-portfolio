"use client"

import { useEffect, useRef, useState } from "react"

const skills = [
  { name: "HTML", color: "#e34c26" },
  { name: "CSS", color: "#264de4" },
  { name: "JavaScript", color: "#f0db4f" },
  { name: "React", color: "#61dafb" },
  { name: "Node.js", color: "#68a063" },
  { name: "Python", color: "#306998" },
  { name: "Prompt Engineering", color: "#10b981" },
  { name: "Git", color: "#f34f29" },
]

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="min-h-screen py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">My Technical Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to build amazing digital experiences
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`flex flex-col items-center gap-4 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="group relative">
                <div
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                  style={{
                    backgroundColor: skill.color,
                  }}
                />
                <div
                  className="relative w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center text-white font-bold text-lg border-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 shadow-lg"
                  style={{
                    backgroundColor: skill.color,
                    borderColor: skill.color,
                  }}
                >
                  <div className="absolute inset-0 rounded-full border-4 border-transparent group-hover:border-white/30 group-hover:animate-spin-slow transition-all duration-1000" />
                  <span className="relative z-10 text-center px-2 text-sm md:text-base">{skill.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .group:hover .group-hover\\:animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </section>
  )
}
