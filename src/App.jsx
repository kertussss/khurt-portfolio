import { useEffect, useState } from "react"
import BorrowBuddies from "./BorrowBuddies"
import RgrCaseStudy from "./RgrCaseStudy"

function App() {
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
          }
        })
      },
      { threshold: 0.15 }
    )

    const elements = document.querySelectorAll(".reveal")

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  const currentPath = window.location.pathname.replace(/\/+$/, "")

  if (currentPath.endsWith("/borrow-buddies")) {
    return <BorrowBuddies />
  }

  if (currentPath.endsWith("/rgr-case-study")) {
    return <RgrCaseStudy />
  }
  return (
    <div className="min-h-screen overflow-hidden bg-[#050805] text-white">
      <div className="pointer-events-none fixed left-[-180px] top-[120px] h-[420px] w-[420px] rounded-full bg-lime-500/20 blur-[140px]" />
      <div className="pointer-events-none fixed right-[-180px] top-[300px] h-[420px] w-[420px] rounded-full bg-green-500/20 blur-[140px]" />

      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#home" className="text-xl font-bold tracking-tight">
          Khurt Ghenesys M. Vasquez<span className="text-lime-400"></span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
  <a href="#home" className="nav-link text-lime-400">
    Home
  </a>

  <a href="#works" className="nav-link transition hover:text-lime-400">
    Works
  </a>

  <a href="#services" className="nav-link transition hover:text-lime-400">
    Expertise
  </a>

  <a href="#skills" className="nav-link transition hover:text-lime-400">
    Skills
  </a>
</div>

        <a
          href="#contact"
          className="rounded-full bg-lime-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-lime-300"
        >
          Contact Me
        </a>
      </nav>

      <main className="relative z-10">
        <section
  id="home"
  className="mx-auto grid min-h-[calc(100vh-88px)] max-w-6xl items-center px-6 py-16 lg:grid-cols-[1fr_0.8fr] lg:px-10"
>
  <div className="hero-content relative z-10 max-w-3xl">
    <p className="mb-6 text-sm font-medium text-lime-400">
      Hi! I’m Khurt Vasquez — BSIT-WMA Student
    </p>

    <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
      I design and build
      <span className="block text-lime-400">digital experiences.</span>
    </h1>

    <p className="mt-8 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
      I am a BSIT-WMA student passionate about building responsive websites,
      mobile applications, and practical digital solutions.
    </p>

    <div className="mt-10 flex flex-wrap gap-4">
      <a
        href="#works"
        className="action-button rounded-full bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300"
      >
        View My Works
      </a>

      <a
        href="#contact"
        className="action-button rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-lime-400 hover:text-lime-400"
      >
        Contact Me
      </a>
    </div>
  </div>

  <div className="relative flex h-[620px] items-end justify-center">
    <div className="absolute bottom-20 h-72 w-72 rounded-full bg-lime-400/20 blur-[110px]" />

    <img
      src={`${import.meta.env.BASE_URL}khurt-portrait.png`}
      alt="Khurt Vasquez"
className="hero-photo relative z-10 h-[420px] max-w-full object-contain object-bottom drop-shadow-[0_0_35px_rgba(163,230,53,0.18)] sm:h-[500px] lg:h-full"    />
  </div>
</section>

        <section
  id="works"
  className="mx-auto max-w-6xl px-6 py-24"
>
  <p className="mb-3 text-sm font-medium text-lime-400">Selected Projects</p>

  <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
    My Works
  </h2>

  <div className="mt-10 grid gap-6 md:grid-cols-2">
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-lime-400/50">
      <img
  src={`${import.meta.env.BASE_URL}aether-logo.png`}
  alt="Aether Foundation"
  className="mb-6 h-52 w-full rounded-2xl object-cover"
/>

      <p className="text-sm text-lime-400">Web Development</p>

      <h3 className="mt-2 text-2xl font-semibold">
        Aether Foundation Website
      </h3>

      <p className="mt-3 text-gray-400">
        A responsive website developed for the Aether Foundation with a clean
        layout and user-focused design.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {["HTML", "CSS", "JavaScript"].map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
          >
            {technology}
          </span>
        ))}
      </div>

      <a
        href="https://aetherfoundation5.github.io/"
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-block rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
      >
        View Project
      </a>
    </div>

    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-lime-400/50">
      <div className="mb-6 flex h-52 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-950/70 to-black">
        <img
          src={`${import.meta.env.BASE_URL}borrow-buddies-logo.png`}
          alt="Borrow Buddies Logo"
          className="h-40 w-40 object-contain"
        />
      </div>

      <p className="text-sm text-lime-400">PHP Web Application</p>

      <h3 className="mt-2 text-2xl font-semibold">
        Borrow Buddies: Inventory Borrowing Tracker System
      </h3>

      <p className="mt-3 text-gray-400">
        A web-based system that manages inventory items, borrowing requests,
        returns, student records, and borrowing history.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {["PHP", "MySQL", "HTML", "CSS"].map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
          >
            {technology}
          </span>
        ))}
      </div>

      <a
        href={`${import.meta.env.BASE_URL}borrow-buddies/`}
        className="mt-6 inline-block rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
      >
        View Project
      </a>
    </div>
  </div>
</section>

<section id="thesis" className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
  <div className="mb-10 max-w-3xl">
    <p className="text-sm font-medium text-lime-400">Thesis Project</p>

    <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
      RGR+: Clinic Management Platform
    </h2>

    <p className="mt-5 leading-7 text-gray-400">
      An integrated web and mobile platform developed to support patient
      management, appointments, queue monitoring, transactions, notifications,
      and clinical operations at RGR Diagnostic Center.
    </p>
  </div>

  <div className="rounded-3xl border border-lime-400/30 bg-white/[0.04] p-4 transition hover:border-lime-400/70">
    <img
  src={`${import.meta.env.BASE_URL}rgr-logo.png`}
  alt="RGR+ Clinic Management Platform"
  className="h-52 w-full rounded-2xl object-cover"
/>

    <div className="p-4">
      <div className="flex flex-wrap gap-2">
        {["React", "Laravel", "PostgreSQL", "Kotlin", "Android Studio"].map(
          (technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
            >
              {technology}
            </span>
          )
        )}
      </div>

      <p className="mt-4 text-sm text-gray-400">
        Screenshots and information shown in the case study use modified or
        generalized data for confidentiality.
      </p>

      <a
        href={`${import.meta.env.BASE_URL}rgr-case-study/`}
        className="mt-6 inline-block rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
      >
        View Thesis Case Study
      </a>
    </div>
  </div>
</section>

       <section id="services" className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
  <p className="text-sm font-medium text-lime-400">How I Work</p>

  <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
    Professional Strengths
  </h2>

  <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {[
      ["Communication", "Advanced", "w-[82%]"],
      ["Problem-Solving", "Advanced", "w-[78%]"],
      ["Teamwork", "Advanced", "w-[84%]"],
      ["Time Management", "Developing", "w-[68%]"],
    ].map(([skill, level, width]) => (
      <div
        key={skill}
        className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
      >
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-gray-200">{skill}</span>
          <span className="text-gray-400">{level}</span>
        </div>

        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10">
          <div className={`h-full rounded-full bg-lime-400 ${width}`} />
        </div>
      </div>
    ))}
  </div>
</section>

        <section id="skills" className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
          <p className="mb-3 text-sm font-medium text-lime-400">My Toolkit</p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Technical Skills</h2>

          <div className="mt-10 flex flex-wrap gap-3">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Tailwind CSS",
              "PHP",
              "MySQL",
              "Git",
              "GitHub",
              "Responsive Design",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

       <section id="contact" className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
  <div className="rounded-3xl border border-lime-400/30 bg-lime-400/[0.08] p-8 sm:p-10">
    <p className="text-sm font-medium text-lime-400">
      Open to Opportunities
    </p>

    <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
      Let&apos;s Connect
    </h2>

    <p className="mt-5 max-w-2xl leading-7 text-gray-400">
      I&apos;m currently open to OJT opportunities where I can learn,
      contribute, and grow as a developer.
    </p>

    <a
      href="mailto:kmvasquez@fit.edu.ph"
      className="mt-7 inline-block rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
    >
      Get in Touch
    </a>
  </div>
</section>
        {selectedImage && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
    onClick={() => setSelectedImage(null)}
  >
    <div
      className="relative max-h-[90vh] w-full max-w-5xl"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        onClick={() => setSelectedImage(null)}
        className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-2xl text-white transition hover:bg-lime-400 hover:text-black"
      >
        ×
      </button>

      <img
        src={selectedImage.image}
        alt={selectedImage.title}
        className="max-h-[82vh] w-full rounded-2xl object-contain"
      />

      <p className="mt-4 text-center text-lg font-medium text-white">
        {selectedImage.title}
      </p>
    </div>
  </div>
)}
      </main>

      <footer className="relative z-10 mx-auto max-w-6xl px-6 py-8 text-sm text-gray-500 lg:px-10">
        © 2027 Khurt Vasquez. All rights reserved.
      </footer>
    </div>
  )
}

export default App