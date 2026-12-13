import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const subjects = [
  [
    "💻",
    "Computer Science",
    "Students gain hands-on experience with programming and technology, guided by trained IT professionals and prepared to apply their skills in the real world.",
    "/images/Computer.png",
    "Students learning in a computer laboratory",
  ],
  [
    "🎨",
    "Fine Arts",
    "Students explore art as a future career or a rewarding hobby, developing and polishing their creative skills with professional guidance.",
    "/images/Art.png",
    "Students developing artwork with a teacher",
  ],
  [
    "📜",
    "Humanities",
    "Ancient and modern languages, philosophy, history and more, taught by dedicated and trained staff.",
    null,
    null,
  ],
  [
    "🔬",
    "Science",
    "Scientific reasoning, discovery and invention come to life through experiments and practical work in supervised, well-equipped laboratories.",
    "/images/Science.png",
    "Students conducting a supervised science experiment",
  ],
  [
    "➗",
    "Mathematics",
    "Students develop number sense and logic to solve real-world problems, with teachers who make mathematics engaging and approachable.",
    null,
    null,
  ],
];

const examRoutes = [
  ["BECE", "Junior secondary"],
  ["WAEC", "Senior secondary"],
  ["NECO", "Senior secondary"],
  ["IGCSE", "International route"],
];

const support = [
  ["🤝", "Special needs department", "Support so every learner can flourish."],
  ["🧪", "Well-equipped laboratories", "Hands-on science under supervision."],
  ["👩‍🏫", "Trained, dedicated staff", "Guidance across every subject area."],
];

export const metadata = {
  title: "Academics",
  description:
    "Explore the broad curriculum, learning areas and exam routes at Triple Crown College in Ketu, Lagos.",
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 className="display-heading">{title}</h2>
      {description && <p className="mb-0 max-w-3xl text-muted">{description}</p>}
    </div>
  );
}

export default function AcademicsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[linear-gradient(125deg,#1b1f6b_0%,#2b2f93_57%,#7a1b3a_100%)] py-12 text-white sm:py-16">
          <div className="page-width">
            <p className="mb-3 text-sm text-white/75">
              <Link className="hover:text-gold" href="/">Home</Link>
              <span aria-hidden="true"> / </span>
              Academics
            </p>
            <h1 className="mb-3 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              A commitment to excellence
            </h1>
            <p className="mb-0 max-w-3xl text-lg text-white/85">
              Our curriculum overview: a broad and balanced education that
              prepares every student for a brighter future.
            </p>
          </div>
        </section>

        <section className="section-space">
          <div className="page-width grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
            <div>
              <SectionHeading eyebrow="Our curriculum" title="Broad, balanced and personal" />
              <p>
                Triple Crown College aims to offer all students a broad and
                balanced curriculum, with rewarding and stimulating activities
                that prepare them for a rich social and cultural life.
              </p>
              <p className="mb-0 text-muted">
                Through classroom learning and hands-on training, we aim to give
                each student personal attention to grow across every subject and
                work towards a brighter future.
              </p>
            </div>
            <blockquote className="m-0 rounded-xl border-l-[6px] border-gold bg-navy p-6 font-serif text-xl font-semibold leading-relaxed text-white">
              Personal attention in every subject, for better scores and a
              brighter future.
            </blockquote>
          </div>
        </section>

        <section className="soft-section section-space">
          <div className="page-width">
            <SectionHeading eyebrow="What students study" title="Five areas of learning" />
            <div className="grid gap-5 md:grid-cols-2">
              {subjects.map(([icon, title, description, imageSrc, imageAlt], index) => (
                <article
                  className={`overflow-hidden rounded-xl border border-line bg-white ${
                    index === 4 ? "md:col-span-2 md:flex" : ""
                  }`}
                  key={title}
                >
                  {imageSrc ? (
                    <div className={`relative aspect-[16/8] overflow-hidden bg-soft ${
                      index === 4 ? "md:aspect-auto md:w-[36%] md:shrink-0" : ""
                    }`}>
                      <Image
                        alt={imageAlt}
                        className="object-cover"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        src={imageSrc}
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className={`grid aspect-[16/8] place-items-center bg-[repeating-linear-gradient(45deg,#e9e6da_0_12px,#f1efe8_12px_24px)] text-5xl ${
                        index === 4 ? "md:aspect-auto md:w-[36%] md:shrink-0" : ""
                      }`}
                    >
                      {icon}
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="mb-3 flex flex-wrap items-center gap-2 text-xl">
                      {title}
                      <span aria-hidden="true" className="h-[3px] w-8 rounded bg-gold" />
                    </h3>
                    <p className="mb-0 text-[0.95rem] text-muted">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="page-width">
            <SectionHeading
              description="Students are prepared for national examinations, with an international route also available."
              eyebrow="Exam preparation"
              title="Routes to national and international exams"
            />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {examRoutes.map(([name, level]) => (
                <div
                  className="rounded-xl border border-line border-t-4 border-t-red bg-white p-4 text-center"
                  key={name}
                >
                  <strong className="block font-serif text-xl text-navy">{name}</strong>
                  <span className="text-sm text-muted">{level}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {support.map(([icon, title, description]) => (
                <article className="card" key={title}>
                  <span aria-hidden="true" className="text-2xl">{icon}</span>
                  <h3 className="mb-1 mt-2 text-lg">{title}</h3>
                  <p className="text-sm">{description}</p>
                </article>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              Exam routes, support services and subject details should be
              confirmed by the school before publication.
            </p>
          </div>
        </section>

        <section className="section-space bg-navy text-center text-white">
          <div className="page-width">
            <h2 className="text-3xl sm:text-4xl">
              See our classrooms and labs for yourself
            </h2>
            <p className="text-white/80">
              1, Akintan Street, off Demurin Road, Ketu, Lagos State
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link className="button button-gold" href="/admissions#apply">
                Apply now
              </Link>
              <a
                className="button button-outline"
                href="https://wa.me/2348064222827"
                rel="noreferrer"
                target="_blank"
              >
                Book a school tour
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
