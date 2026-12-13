import Link from "next/link";
import EnquiryForm from "@/components/enquiry-form";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const steps = [
  ["Enquire", "Send the form below, call or WhatsApp our admissions team."],
  ["Visit", "Tour the school and meet the team."],
  ["Assessment", "Your child sits a friendly entrance assessment."],
  ["Enrol", "Submit documents and receive your welcome information."],
];

const requirements = {
  Primary: [
    "Completed application form",
    "Copy of birth certificate",
    "Immunisation record",
    "Two passport photographs",
    "Last school report (if transferring)",
  ],
  Secondary: [
    "Completed application form",
    "Copy of birth certificate",
    "Primary school leaving certificate or last report",
    "Two passport photographs",
    "Transfer letter (if transferring)",
  ],
};

const dates = [
  ["To be confirmed", "Admission forms open"],
  ["To be confirmed", "Entrance assessment"],
  ["To be confirmed", "Results and offers sent"],
  ["To be confirmed", "New term begins"],
];

const fees = [
  ["Primary", "To be confirmed", "Uniform, books, bus"],
  ["Junior Secondary", "To be confirmed", "Uniform, books, bus"],
  ["Senior Secondary", "To be confirmed", "Exam fees, uniform, books"],
];

const questions = [
  [
    "Can I visit before applying?",
    "Yes. Contact the school to arrange a tour and meet the team.",
  ],
  [
    "Do you admit children with special needs?",
    "The school has a special needs department. Please contact us to discuss your child's individual needs and available support.",
  ],
  [
    "Which exams do students take?",
    "Students are prepared for BECE, WAEC and NECO, with IGCSE routes available.",
  ],
  [
    "Can my child join mid-year?",
    "Mid-year admission depends on available space and assessment. Contact admissions to discuss your situation.",
  ],
];

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-7">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 className="display-heading">{title}</h2>
      {description && <p className="mb-0 text-muted">{description}</p>}
    </div>
  );
}

export const metadata = {
  title: "Admissions",
  description:
    "Learn about the admissions process, requirements and how to enquire at Triple Crown College in Ketu, Lagos.",
};

export default function AdmissionsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[linear-gradient(125deg,#1b1f6b_0%,#2b2f93_57%,#7a1b3a_100%)] py-12 text-white sm:py-16">
          <div className="page-width">
            <p className="mb-3 text-sm text-white/75">
              <Link className="hover:text-gold" href="/">Home</Link>
              <span aria-hidden="true"> / </span>
              Admissions
            </p>
            <span className="mb-3 inline-flex rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-ink">
              Now admitting · Primary &amp; Secondary
            </span>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              Join the Triple Crown family
            </h1>
            <p className="max-w-2xl text-lg text-white/85">
              Applying is simple. Tell us about your child, visit the school, and
              we will guide you through every step.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="button button-gold" href="#apply">Start your enquiry</Link>
              <Link className="button button-outline" href="#steps">See how it works</Link>
            </div>
          </div>
        </section>

        <section className="section-space" id="steps">
          <div className="page-width">
            <SectionTitle eyebrow="How it works" title="Four steps to enrol" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([title, description], index) => (
                <article className="card border-t-4 border-t-gold" key={title}>
                  <span className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-navy font-bold text-white">
                    {index + 1}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              Admission steps are subject to confirmation by the school.
            </p>
          </div>
        </section>

        <section className="soft-section section-space" id="requirements">
          <div className="page-width">
            <SectionTitle eyebrow="What you need" title="Requirements by level" />
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(requirements).map(([level, items]) => (
                <article className="card" key={level}>
                  <h3>{level}</h3>
                  <ul className="m-0 list-none p-0">
                    {items.map((item) => (
                      <li className="relative py-1.5 pl-7 text-[0.95rem] before:absolute before:left-0 before:font-bold before:text-red before:content-['✓']" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              The document list is a guide and must be confirmed by the school.
            </p>
          </div>
        </section>

        <section className="section-space">
          <div className="page-width">
            <SectionTitle eyebrow="Plan ahead" title="Key dates" />
            <ul className="m-0 grid list-none gap-2 p-0">
              {dates.map(([date, event]) => (
                <li className="flex flex-col gap-1 rounded-xl border border-line bg-white px-4 py-3 sm:flex-row sm:items-center sm:gap-5" key={event}>
                  <strong className="min-w-40 text-red">{date}</strong>
                  <span>{event}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">Dates will be updated when confirmed.</p>
          </div>
        </section>

        <section className="soft-section section-space">
          <div className="page-width">
            <SectionTitle
              description="We aim to share clear fee information with every family."
              eyebrow="Fees"
              title="Clear, upfront fees"
            />
            <div className="overflow-x-auto rounded-xl border border-line bg-white">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead className="bg-navy text-white">
                  <tr>
                    <th className="px-4 py-3">Level</th>
                    <th className="px-4 py-3">Tuition per term</th>
                    <th className="px-4 py-3">Other charges</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map(([level, tuition, extras]) => (
                    <tr className="border-t border-line" key={level}>
                      <td className="px-4 py-3 font-semibold">{level}</td>
                      <td className="px-4 py-3">{tuition}</td>
                      <td className="px-4 py-3">{extras}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-muted">
              Fee figures and charges are pending confirmation by the school.
            </p>
          </div>
        </section>

        <section className="section-space" id="apply">
          <div className="page-width">
            <SectionTitle
              description="Share a few details and continue the conversation with our admissions team on WhatsApp."
              eyebrow="Get started"
              title="Send an enquiry"
            />
            <div className="max-w-3xl">
              <EnquiryForm />
            </div>
          </div>
        </section>

        <section className="soft-section section-space">
          <div className="page-width max-w-4xl">
            <SectionTitle eyebrow="Questions" title="Parents often ask" />
            <div className="grid gap-2">
              {questions.map(([question, answer]) => (
                <details className="rounded-xl border border-line bg-white px-5 py-4" key={question}>
                  <summary className="cursor-pointer font-bold">{question}</summary>
                  <p className="mb-0 mt-3 text-muted">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space bg-navy text-center text-white">
          <div className="page-width">
            <h2 className="text-3xl sm:text-4xl">Ready to take the next step?</h2>
            <p className="mx-auto max-w-2xl text-white/80">
              1, Akintan Street, off Demurin Road, Ketu, Lagos State
              <br />
              <a className="underline underline-offset-4" href="tel:+2348064222827">+234 806 422 2827</a>
              {" · "}
              <a className="underline underline-offset-4" href="mailto:triplecrowncollege20@gmail.com">
                triplecrowncollege20@gmail.com
              </a>
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                className="button button-gold"
                href="https://wa.me/2348064222827"
                rel="noreferrer"
                target="_blank"
              >
                Chat on WhatsApp
              </a>
              <Link className="button button-outline" href="#apply">Send an enquiry</Link>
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
