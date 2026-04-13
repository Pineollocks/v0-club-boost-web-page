import Image from "next/image"
import { Trophy, TrendingUp, Users, Leaf } from "lucide-react"

const clubs = [
  {
    name: "WOSS Computer Science Club",
    school: "White Oaks Secondary School",
    image: "/images/club-robotics.jpg",
    icon: Trophy,
    tagline: "WOSS Triolympiad Hackathon",
    description:
      "From a small club with of a few members, the WOSS Computer Science club has grown to be able to host their first Triolympiad Hackathon with over 80 attendees, this was possible with the generous backing of our sponsors, whose commitment to developing the community helped turn a small gathering of enthusiasts into a thriving pillar of the WOSS STEM community.",
    achievements: [
      "80+ attendees",
      "3 Events: WOSS Hackathon, WOSS Physics Contest, WOSS Math Contest",
    ],
  },
]

export function FeaturedClubs() {
  return (
    <section id="clubs" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Featured Clubs
          </p>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            Clubs Making an Impact
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            These are some of the incredible student organizations we{"'"}ve had
            the privilege to support. Their stories speak for themselves.
          </p>
        </div>

        {/* Club cards */}
        <div className="mt-16 flex flex-col gap-12">
          {clubs.map((club, index) => {
            const Icon = club.icon
            const isReversed = index % 2 !== 0
            return (
              <article
                key={club.name}
                className="group overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div
                  className={`flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"}`}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] md:aspect-auto md:w-1/2">
                    <Image
                      src={club.image}
                      alt={`${club.name} team photo`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-center p-8 md:p-10 lg:p-12">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-secondary">
                        <Icon className="size-5 text-foreground" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {club.school}
                      </p>
                    </div>

                    <h3 className="mt-4 font-[var(--font-heading)] text-2xl font-bold tracking-tight text-card-foreground md:text-3xl text-balance">
                      {club.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">
                      {club.tagline}
                    </p>

                    <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
                      {club.description}
                    </p>

                    {/* Achievements */}
                    <ul className="mt-6 flex flex-col gap-2.5" role="list">
                      {club.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex items-start gap-2.5 text-sm text-card-foreground"
                        >
                          <span
                            className="mt-1.5 block size-1.5 shrink-0 rounded-full bg-foreground"
                            aria-hidden="true"
                          />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl border border-border bg-secondary/50 p-8 text-center md:p-12">
          <h3 className="font-[var(--font-heading)] text-2xl font-bold text-foreground md:text-3xl text-balance">
            Want Your Club Featured Here?
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground text-pretty">
            We{"'"}re always looking for passionate student clubs to support. If
            your club could use a marketing boost, we{"'"}d love to hear from
            you.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground px-8 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Apply Now
          </a>
        </div>
      </div>
    </section>
  )
}
