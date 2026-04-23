import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

// Mock sponsors for the 3x3 grid
const sponsors = Array.from({ length: 9 }).map((_, i) => ({
  id: i + 1,
  name: `Sponsor ${i + 1}`,
}))

export default function FundraisingPage() {
  const goal = 10000
  const raised = 0 // Mock current raised amount

  // Calculate the fraction for the circle
  const fraction = Math.min(raised / goal, 1)
  const radius = 120
  const strokeWidth = 24
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - fraction * circumference

  // Formatting helper
  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount)

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-32 md:py-40">
        <div className="mx-auto max-w-6xl space-y-32">

          {/* Top Section: Progress Wheel */}
          <section className="flex flex-col items-center px-6 text-center">
            <h1 className="mb-12 font-[var(--font-heading)] text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Club Fundraising Goal
            </h1>

            <div className="relative flex items-center justify-center">
              {/* SVG Wheel */}
              <svg
                className="h-80 w-80 -rotate-90 transform"
                viewBox="0 0 300 300"
              >
                {/* Background Track (Red) -> represents what's left to raise */}
                <circle
                  cx="150"
                  cy="150"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  className="text-red-500/90"
                />
                {/* Progress Track (Green) -> represents what's been raised */}
                <circle
                  cx="150"
                  cy="150"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="text-green-500 transition-all duration-1000 ease-out"
                />
              </svg>

              {/* Centered Text inside the Wheel */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold tracking-tight text-foreground">
                  {formatMoney(raised)}
                </span>
                <span className="mt-1 text-lg font-medium text-muted-foreground uppercase tracking-widest">
                  Raised
                </span>
                <span className="mt-4 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-muted-foreground shadow-sm">
                  {formatMoney(goal)} Goal
                </span>
              </div>
            </div>
            {raised >= goal && (
              <p className="mt-10 max-w-md text-green-500 font-semibold md:text-lg animate-pulse">
                Goal Exceeded! Thank you to everyone for making this possible!
              </p>
            )}
          </section>

          {/* Bottom Section: 3x3 Sponsor Grid */}
          <section className="px-[100px]">
            <h2 className="mb-12 text-center font-[var(--font-heading)] text-3xl font-bold text-foreground">
              Our Proud Sponsors
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {sponsors.map((sponsor) => (
                <div
                  key={sponsor.id}
                  className="flex h-[100px] items-center justify-center rounded-2xl border border-border bg-card shadow-sm transition-transform hover:scale-105"
                >
                  <span className="text-xl font-bold tracking-wide text-muted-foreground/40">
                    {sponsor.name}
                  </span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  )
}
