// Smooth scrolling for navigation links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault()
    const targetId = this.getAttribute("href")
    const targetSection = document.querySelector(targetId)

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Navbar scroll effect
const navbar = document.querySelector(".navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Observe project cards
document.querySelectorAll(".project-card").forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.1}s`
  observer.observe(card)
})

// Observe service cards
document.querySelectorAll(".service-card").forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.15}s`
  observer.observe(card)
})

// Observe skill circles
document.querySelectorAll(".skill-circle").forEach((circle, index) => {
  circle.style.transitionDelay = `${index * 0.08}s`
  observer.observe(circle)
})



// Active navigation link based on scroll position
const sections = document.querySelectorAll(".section")
const navLinks = document.querySelectorAll(".nav-link")

window.addEventListener("scroll", () => {
  let current = ""

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight

    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})

// Add parallax effect to profile image
window.addEventListener("scroll", () => {
  const profileContainer = document.querySelector(".profile-image-container")
  if (profileContainer) {
    const scrolled = window.pageYOffset
    const rate = scrolled * 0.3
    profileContainer.style.transform = `translateY(${rate}px)`
  }
})

// Theme toggle functionality
const themeToggle = document.getElementById("themeToggle")
const htmlElement = document.documentElement

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem("theme") || "light"
htmlElement.setAttribute("data-theme", currentTheme)

// Theme toggle event listener
themeToggle.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-theme")
  const newTheme = currentTheme === "light" ? "dark" : "light"

  htmlElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)

  console.log(`[v0] Theme switched to ${newTheme} mode`)
})

// Console log for debugging
console.log("[v0] Portfolio website loaded successfully")
console.log("[v0] All animations and interactions initialized")
console.log(`[v0] Current theme: ${currentTheme}`)
