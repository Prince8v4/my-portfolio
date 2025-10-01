"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with payment integration, inventory management, and real-time analytics.",
    image: "/modern-ecommerce-interface.png",
    demo: "#",
    github: "#",
  },
  {
    id: 2,
    title: "AI Content Generator",
    description:
      "An intelligent content creation tool powered by GPT models, helping users generate high-quality articles and marketing copy.",
    image: "/ai-artificial-intelligence-interface.jpg",
    demo: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Task Management App",
    description:
      "A collaborative project management tool with real-time updates, team chat, and advanced filtering capabilities.",
    image: "/task-management-dashboard.png",
    demo: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Portfolio Builder",
    description:
      "A drag-and-drop portfolio builder that helps developers showcase their work with customizable templates and themes.",
    image: "/portfolio-website-builder.png",
    demo: "#",
    github: "#",
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">My Work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of projects that showcase my skills in web development and AI integration
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className="flex justify-center mb-6">
                  <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors duration-300">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:rotate-360"
                      style={{
                        animation: "none",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.animation = "spin 3s linear infinite"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.animation = "none"
                      }}
                    />
                  </div>
                </div>
                <CardTitle className="text-2xl text-center">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-center text-base leading-relaxed">
                  {project.description}
                </CardDescription>
                <div className="flex gap-3 justify-center pt-2">
                  <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90" asChild>
                    <a href={project.demo} className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.github} className="flex items-center gap-2">
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  )
}
