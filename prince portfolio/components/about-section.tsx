"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { useState } from "react"

export default function AboutSection() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20 bg-background">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Column - Profile Picture */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full opacity-20 blur-2xl animate-pulse" />
            <img
              src="/professional-developer-portrait.png"
              alt="Profile"
              className="relative w-full h-full object-cover rounded-full border-4 border-primary shadow-2xl transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Right Column - Bio */}
        <div className="space-y-6 text-center md:text-left">
          <div className="space-y-2">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">Your Name</h1>
            <p className="text-xl md:text-2xl text-primary font-medium">Web Developer & AI Prompt Engineer</p>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
            I am a passionate developer with expertise in creating modern web applications and crafting intelligent AI
            prompts. I love turning complex problems into simple, beautiful, and intuitive designs.
          </p>

          <Button
            size="lg"
            className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <span className="relative z-10 flex items-center gap-2">
              Download Resume
              <Download className={`w-4 h-4 transition-transform duration-300 ${isHovered ? "translate-y-1" : ""}`} />
            </span>
            <div className="absolute inset-0 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </Button>
        </div>
      </div>
    </section>
  )
}
