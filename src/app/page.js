import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const highlights = [
  {
    icon: "▤",
    title: "Academic excellence",
    description:
      "Structured teaching and external exam preparation help students grow into confident learners.",
  },
  {
    icon: "◇",
    title: "Character first",
    description:
      "Truth, honesty and moral instruction are part of every school day, not an afterthought.",
  },
  {
    icon: "♡",
    title: "Every child included",
    description:
      "Our special needs department supports learners with care and helps each child thrive.",
  },
];

const programmes = [
  ["01", "Primary", "A strong foundation in literacy, numeracy and the values that last."],
  ["02", "Secondary", "Science, Arts and Commercial pathways with exam preparation."],
  ["03", "Sports", "Find your game, build teamwork and compete with pride."],
  ["04", "Performing arts", "Dance, drama, painting and music with room to shine."],
  ["05", "Digital skills", "Practical computer studies for a changing world."],
  ["06", "Competitions", "Spelling bees, quizzes and inter-school challenges."],
];

const admissionSteps = [
  ["Enquire", "Call, WhatsApp or send us a message."],
  ["Visit", "Tour the school and meet our team."],
  ["Assessment", "Your child takes a friendly entrance assessment."],
  ["Enrol", "Complete registration and get ready to join us."],
];

const news = [
  ["EVENT", "Annual concert", "A celebration of student creativity and talent."],
  ["ACHIEVEMENT", "Competition wins", "Recognising effort, teamwork and big ideas."],
  ["NOTICE", "A new term welcome", "Updates and useful information for families."],
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 className="display-heading">{title}</h2>
      {description && <p className="mb-0 text-muted">{description}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="overflow-hidden bg-[linear-gradient(125deg,#1b1f6b_0%,#2b2f93_57%,#7a1b3a_100%)] py-14 text-white sm:py-20">
          <div className="page-width grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-ink">
                Admissions open · Primary &amp; Secondary
              </span>
              <h1 className="mb-5 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[3.45rem]">
                Building students who stand abreast of their counterparts
              </h1>
              <p className="max-w-xl text-lg text-white/85">
                For 25 years, Triple Crown College in Ketu, Lagos has raised
                disciplined, well-grounded learners, with academic excellence
                at the centre.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link className="button button-gold" href="/admissions#apply">
                  Apply now <span aria-hidden="true">→</span>
                </Link>
                <a className="button button-outline" href="#contact">
                  Book a school tour
                </a>
              </div>
            </div>

            <div className="relative mx-auto aspect-[16/10] w-full max-w-[500px] overflow-hidden rounded-2xl border border-white/30 shadow-2xl">
              <Image
                alt="Triple Crown College students and staff gathered outside the school"
                className="object-cover"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 45vw"
                src="/images/hero-main.webp"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-white/90 px-4 py-2 text-sm font-bold text-navy shadow">
                A community where every learner can grow
              </div>
            </div>
          </div>
        </section>

        <section className="bg-navy text-white">
          <div className="page-width grid grid-cols-2 gap-x-3 gap-y-4 py-5 text-center sm:gap-5 sm:py-6 md:grid-cols-4">
            <div className="min-w-0">
              <strong className="block whitespace-nowrap font-serif text-[17px] leading-tight sm:text-2xl">25 yrs</strong>
              <span className="text-xs leading-snug text-white/80 sm:text-sm">Educating since 2000</span>
            </div>
            <div className="min-w-0">
              <strong className="block whitespace-nowrap font-serif text-[17px] leading-tight sm:text-2xl">WAEC · NECO</strong>
              <span className="text-xs leading-snug text-white/80 sm:text-sm">BECE and IGCSE routes</span>
            </div>
            <div className="min-w-0">
              <strong className="block whitespace-nowrap font-serif text-[17px] leading-tight sm:text-2xl">Every learner</strong>
              <span className="text-xs leading-snug text-white/80 sm:text-sm">Dedicated support</span>
            </div>
            <div className="min-w-0">
              <strong className="block whitespace-nowrap font-serif text-[17px] leading-tight sm:text-2xl">Arts &amp; sports</strong>
              <span className="text-xs leading-snug text-white/80 sm:text-sm">Room to discover talents</span>
            </div>
          </div>
        </section>

        <section className="section-space" id="about">
          <div className="page-width">
            <SectionHeading
              description="Our vision is to build students who excel academically, live by truth and honesty, and are ready for the challenges of life."
              eyebrow="Why Triple Crown"
              title="A school families trust"
            />
            <div className="grid gap-4 md:grid-cols-3">
              {highlights.map((item) => (
                <article className="card" key={item.title}>
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-soft text-2xl font-bold text-navy">
                    {item.icon}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="soft-section section-space" id="academics">
          <div className="page-width">
            <SectionHeading
              eyebrow="Academics & life"
              title="Learning beyond the classroom"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {programmes.map(([number, title, description]) => (
                <article className="card" key={title}>
                  <span className="mb-3 block text-sm font-extrabold tracking-widest text-red">
                    {number}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space" id="admissions">
          <div className="page-width">
            <SectionHeading
              description="Our admissions team will guide your family through each stage."
              eyebrow="Admissions"
              title="Joining us takes four simple steps"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {admissionSteps.map(([title, description], index) => (
                <article className="card border-t-4 border-t-gold" key={title}>
                  <span className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-navy font-bold text-white">
                    {index + 1}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="button button-red" href="/admissions">
                Explore admissions
              </Link>
              <Link className="button button-navy" href="/admissions#requirements">
                View requirements
              </Link>
            </div>
          </div>
        </section>

        <section className="soft-section section-space" id="parents">
          <div className="page-width">
            <SectionHeading
              eyebrow="For current families"
              title="Everything in one place"
            />
            <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <article className="card">
                <h3>Calendar &amp; notices</h3>
                <ul className="mt-4 divide-y divide-line">
                  {[
                    ["12", "JAN", "Resumption day"],
                    ["20", "FEB", "Mid-term break"],
                    ["28", "MAR", "Inter-house sports"],
                  ].map(([day, month, title]) => (
                    <li className="flex items-center gap-4 py-3" key={title}>
                      <span className="grid h-12 w-12 place-items-center rounded-lg bg-soft font-bold leading-tight text-red">
                        {day}
                        <small className="block text-[0.65rem]">{month}</small>
                      </span>
                      <div>
                        <strong>{title}</strong>
                        <p className="mb-0 text-sm text-muted">Term notice · Details to be confirmed</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="card">
                <h3>Parent portal</h3>
                <p className="mb-4">
                  A future home for results, fee information and school updates.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {["View results", "Fees", "Term dates", "Forms"].map((item) => (
                    <span
                      className="rounded-lg bg-soft px-3 py-3 text-sm font-bold text-navy"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs text-muted">
                  Portal features will be available once the school system is connected.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section-space" id="news">
          <div className="page-width">
            <SectionHeading
              eyebrow="Latest news & events"
              title="What is happening at TCC"
            />
            <div className="grid gap-4 md:grid-cols-3">
              {news.map(([tag, title, description]) => (
                <article className="card" key={title}>
                  <span className="text-xs font-extrabold tracking-wider text-red">{tag}</span>
                  <h3 className="mt-2">{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space bg-navy text-white" id="contact">
          <div className="page-width grid gap-8 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-2 text-gold">Come say hello</p>
              <h2 className="display-heading">Visit or contact us</h2>
              <p className="max-w-lg text-white/80">
                1, Akintan Street, off Demurin Road, Ketu, Lagos State
              </p>
              <div className="grid gap-3 text-sm sm:grid-cols-2">
                <a className="hover:text-gold" href="tel:+2348064222827">
                  +234 806 422 2827 <span className="block text-white/65">Admissions</span>
                </a>
                <a className="hover:text-gold" href="tel:+2349061138806">
                  +234 906 113 8806 <span className="block text-white/65">Bursary</span>
                </a>
                <a className="hover:text-gold" href="tel:+2348055333442">
                  +234 805 533 3442 <span className="block text-white/65">Front desk</span>
                </a>
                <a className="hover:text-gold" href="tel:+2348179100682">
                  +234 817 910 0682 <span className="block text-white/65">Principal&apos;s office</span>
                </a>
              </div>
              <p className="mt-4">
                <a className="underline underline-offset-4" href="mailto:triplecrowncollege20@gmail.com">
                  triplecrowncollege20@gmail.com
                </a>
              </p>
              <a
                className="button button-gold mt-2"
                href="https://wa.me/2348064222827"
                rel="noreferrer"
                target="_blank"
              >
                Chat on WhatsApp
              </a>
            </div>
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/20 bg-white/5 lg:aspect-[16/10]">
                <iframe
                  className="block h-full w-full border-0"
                  title="OpenStreetMap showing Triple Crown College in Ketu, Lagos"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=3.383347%2C6.589466%2C3.397347%2C6.603466&layer=mapnik&marker=6.596466%2C3.390347"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  allowFullScreen
                />
              </div>
              <a
                className="mt-2 inline-block text-sm text-white/80 underline underline-offset-4 hover:text-gold"
                href="https://maps.google.com/?q=1+Akintan+Street,+Ketu,+Lagos"
                rel="noreferrer"
                target="_blank"
              >
                Open directions in Google Maps ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <a
        aria-label="Chat with Triple Crown College on WhatsApp"
        className="whatsapp-float"
        href="https://wa.me/2348064222827"
        rel="noreferrer"
        target="_blank"
      >
        WhatsApp
      </a>
    </>
  );
}
