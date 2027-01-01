import { useState } from "react"

function RgrCaseStudy() {
  const [selectedImage, setSelectedImage] = useState(null)

  const screenshots = [
  {
    image: `${import.meta.env.BASE_URL}rgr-dashboard.png`,
    title: "Clinic Dashboard",
  },
  {
    image: `${import.meta.env.BASE_URL}patient-rec.png`,
    title: "Patient Records",
  },
  {
    image: `${import.meta.env.BASE_URL}app-sched.png`,
    title: "Appointment and Schedule Management",
  },
  {
    image: `${import.meta.env.BASE_URL}patient-manage.png`,
    title: "Patient Management",
  },
  {
    image: `${import.meta.env.BASE_URL}payment-transac.png`,
    title: "Payment and Transactions",
  },
  {
    image: `${import.meta.env.BASE_URL}mob-dashboard.png`,
    title: "Mobile Patient Dashboard",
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

        <div className="mt-12 max-w-4xl">
          <p className="text-sm font-medium text-lime-400">Featured Thesis Project</p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            RGR+: Clinic Management Platform
          </h1>

          <p className="mt-6 leading-7 text-gray-400">
            RGR+ is an integrated web and mobile platform developed to support
            the management and clinical operations of RGR Diagnostic Center.
            The system centralizes patient information, appointments, queue
            monitoring, transactions, notifications, and other clinic
            activities in one platform.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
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

          <div className="mt-8 rounded-2xl border border-lime-400/20 bg-lime-400/10 p-5">
            <p className="text-sm leading-6 text-gray-300">
              Some information shown in the screenshots has been modified or
              replaced with generic demo data to protect the confidentiality of
              patients, doctors, medical secretaries, and clinic records.
            </p>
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

export default RgrCaseStudy