import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const values = [
  ["🎯", "Determined", "in our approach to learning"],
  ["💡", "Creative", "in our thinking"],
  ["🚀", "Bold", "in our ambitions"],
];

export const metadata = {
  title: "About Us",
  description:
    "Discover Triple Crown College's vision, mission, values and student-centred approach to learning in Ketu, Lagos.",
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

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[linear-gradient(125deg,#1b1f6b_0%,#2b2f93_57%,#7a1b3a_100%)] py-12 text-white sm:py-16">
          <div className="page-width">
            <p className="mb-3 text-sm text-white/75">
              <Link className="hover:text-gold" href="/">Home</Link>
              <span aria-hidden="true"> / </span>
              About us
            </p>
            <h1 className="mb-3 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              About Triple Crown College
            </h1>
            <p className="mb-0 max-w-3xl text-lg text-white/85">
              An academically rigorous education for students who will walk out
              of school ready for lives of leadership and service to their
              community.
            </p>
          </div>
        </section>

        <section className="section-space">
          <div className="page-width">
            <SectionHeading eyebrow="Welcome" title="Who we are" />
            <div className="max-w-4xl space-y-4 text-muted">
              <p>
                From literacy to music and art, each day at Triple Crown College
                is filled with activities that are both enriching and fun. We
                are committed to the students we are privileged to serve, and
                take pride in our alumni association and our dedicated, talented
                faculty and staff.
              </p>
              <p>
                We also value our active and helpful community of partners,
                visionary parents, well-wishers, alumni and friends.
              </p>
            </div>
          </div>
        </section>

        <section className="soft-section section-space">
          <div className="page-width grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <div className="relative aspect-[4/5] max-h-[460px] overflow-hidden rounded-2xl border border-line bg-soft">
              <Image
                alt="Portrait of Mrs. Olubunmi Titi Awolaja"
                className="object-cover object-top"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                src="/images/Olubunmi.webp"
              />
            </div>
            <div>
              <p className="eyebrow mb-3">From our C.E.O</p>
              <blockquote className="mb-5 border-l-[5px] border-gold pl-5 font-serif text-2xl italic leading-relaxed text-navy">
                “Every day at Triple Crown College is like a blessing with the
                active students and talented staff members around.”
              </blockquote>
              <p className="mb-0 font-bold">Mrs. Olubunmi Titi Awolaja</p>
              <p className="mb-0 text-muted">C.E.O, Triple Crown College</p>
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="page-width">
            <SectionHeading eyebrow="Our direction" title="Vision and mission" />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="card border-t-[5px] border-t-red p-6">
                <h3>Our Vision</h3>
                <p>
                  To build up students who can stand abreast of their
                  counterparts in academic excellence, well-grounded in the
                  principles of truth, honesty and moral instruction, disciplined
                  and able to meet life&apos;s challenges.
                </p>
              </article>
              <article className="card border-t-[5px] border-t-gold p-6">
                <h3>Our Mission</h3>
                <p>
                  To develop reliability, self-belief and confidence in boys and
                  girls, empowering them to succeed and serve the society in
                  which they live.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="soft-section section-space">
          <div className="page-width">
            <SectionHeading
              description="We have a culture that is modern, relevant, and inspires students to have a brighter future."
              eyebrow="What we stand for"
              title="Our core values"
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {values.map(([icon, title, description]) => (
                <article className="rounded-xl border border-line bg-white p-5 text-center" key={title}>
                  <span aria-hidden="true" className="text-3xl">{icon}</span>
                  <h3 className="mb-1 mt-2 font-serif text-lg font-extrabold text-navy">
                    {title}
                  </h3>
                  <p className="mb-0 text-sm text-muted">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="page-width grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <SectionHeading eyebrow="How we teach" title="Our philosophy" />
              <p className="text-muted">
                At Triple Crown College, we follow a child-centred educational
                approach, informed by how children grow from birth to adulthood.
              </p>
              <p className="mb-0 text-muted">
                We believe children are naturally curious and capable of
                initiating learning in a supportive, thoughtfully prepared
                environment.
              </p>
            </div>
            <div className="relative aspect-[4/3] min-h-64 overflow-hidden rounded-2xl bg-soft">
              <Image
                alt="Triple Crown College students gathered in a classroom"
                className="object-cover"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                src="/images/student-in-classroom.webp"
              />
            </div>
          </div>
        </section>

        <section className="soft-section section-space">
          <div className="page-width">
            <SectionHeading eyebrow="Our traditions" title="Anthem and pledge" />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="card p-6">
                <h3>College Anthem</h3>
                <p className="text-muted">
                  The College anthem is a prayer of gratitude and praise,
                  celebrating the school community and the values it teaches.
                </p>
                <p className="mb-0 text-sm text-muted">
                  Ask the school for the official anthem wording.
                </p>
              </article>
              <article className="card p-6">
                <h3>College Pledge</h3>
                <p className="text-muted">
                  Students commit to honesty, discipline and setting a good
                  example, while upholding the College&apos;s dignity and good
                  name.
                </p>
                <p className="mb-0 text-sm text-muted">
                  Ask the school for the official pledge wording.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section-space bg-navy text-center text-white">
          <div className="page-width">
            <h2 className="text-3xl sm:text-4xl">Come and see Triple Crown College</h2>
            <p className="text-white/80">
              1, Akintan Street, off Demurin Road, Ketu, Lagos State
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link className="button button-gold" href="/admissions#apply">Apply now</Link>
              <a className="button button-outline" href="tel:+2348064222827">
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
