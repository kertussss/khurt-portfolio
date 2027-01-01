import { Link } from "react-router-dom"
import { useState } from "react"

function BorrowBuddies() {
  const [selectedImage, setSelectedImage] = useState(null)
  const screenshots = [
  {
    image: `${import.meta.env.BASE_URL}bb-Dashboard.png`,
    title: "Dashboard",
  },
  {
    image: `${import.meta.env.BASE_URL}bb-Storage Inventory.png`,
    title: "Storage Inventory",
  },
  {
    image: `${import.meta.env.BASE_URL}bb-Borrow Items.png`,
    title: "Borrow Items",
  },
  {
    image: `${import.meta.env.BASE_URL}bb-Returned Items.png`,
    title: "Returned Items",
  },
  {
    image: `${import.meta.env.BASE_URL}bb-Registered Students.png`,
    title: "Registered Students",
  },
  {
    image: `${import.meta.env.BASE_URL}bb-Borrow History.png`,
    title: "Borrow History",
  },
]
  return (
    <div className="min-h-screen bg-[#050805] px-6 py-10 text-white lg:px-10">
      <div className="mx-auto max-w-6xl">
        <a
  href={import.meta.env.BASE_URL}
          className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-sm text-gray-300 transition hover:border-lime-400 hover:text-lime-400"
        >
          ← Back to Portfolio
        </a>

        <div className="mt-12 max-w-3xl">
          <p className="text-sm font-medium text-lime-400">Project Case Study</p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            Inventory Borrowing Tracker System
          </h1>

          <p className="mt-6 leading-7 text-gray-400">
            A web-based inventory borrowing system developed to manage equipment,
            borrowing requests, returns, student records, and borrowing history
            in a centralized platform.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["PHP", "MySQL", "HTML", "CSS"].map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {screenshots.map((screen) => (
            <figure
  key={screen.title}
  onClick={() => setSelectedImage(screen)}
  className="cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 transition hover:scale-[1.02] hover:border-lime-400/50"
>
              <img
                src={screen.image}
                alt={screen.title}
                className="h-72 w-full rounded-2xl object-cover"
              />

              <figcaption className="px-2 pb-2 pt-4 text-sm font-medium text-gray-300">
                {screen.title}
              </figcaption>
            </figure>
          ))}
        </div>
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
      </div>
    </div>
  )
}

export default BorrowBuddies