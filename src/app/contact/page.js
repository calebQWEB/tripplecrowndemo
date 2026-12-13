import Link from "next/link";
import ContactForm from "@/components/contact-form";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const phones = [
  ["+234 806 422 2827", "+2348064222827", "Admissions · label to confirm"],
  ["+234 906 113 8806", "+2349061138806", "Bursary · label to confirm"],
  ["+234 805 533 3442", "+2348055333442", "Front desk · label to confirm"],
  ["+234 817 910 0682", "+2348179100682", "Principal's office · label to confirm"],
];

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Triple Crown College in Ketu, Lagos by phone, email or WhatsApp, or prepare a message for the school office.",
};

function ContactRow({ icon, title, children }) {
  return (
    <div className="flex gap-3 border-b border-line py-4 last:border-b-0">
      <span
        aria-hidden="true"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-soft text-xl"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="mb-1 font-sans text-xs font-extrabold uppercase tracking-wider text-muted">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[linear-gradient(125deg,#1b1f6b_0%,#2b2f93_57%,#7a1b3a_100%)] py-12 text-white sm:py-14">
          <div className="page-width">
            <p className="mb-3 text-sm text-white/75">
              <Link className="hover:text-gold" href="/">Home</Link>
              <span aria-hidden="true"> / </span>
              Contact
            </p>
            <h1 className="mb-3 text-4xl font-bold leading-tight sm:text-5xl">
              Contact us
            </h1>
            <p className="mb-0 max-w-2xl text-lg text-white/85">
              Wish to enquire about admissions, syllabus, or anything else? You
              can walk in during office hours or give us a call.
            </p>
          </div>
        </section>

        <div className="page-width">
          <div className="relative -mt-7 grid gap-3 sm:grid-cols-3">
            <a
              className="rounded-xl border border-line bg-white p-4 text-center no-underline shadow-lg transition hover:-translate-y-1"
              href="tel:+2348064222827"
            >
              <span aria-hidden="true" className="block text-2xl">📞</span>
              <strong className="block text-navy">Call us</strong>
              <span className="text-sm text-muted">Tap to call the school</span>
            </a>
            <a
              className="rounded-xl border border-line bg-white p-4 text-center no-underline shadow-lg transition hover:-translate-y-1"
              href="https://wa.me/2348064222827"
              rel="noreferrer"
              target="_blank"
            >
              <span aria-hidden="true" className="block text-2xl">💬</span>
              <strong className="block text-navy">WhatsApp</strong>
              <span className="text-sm text-muted">Chat with the office</span>
            </a>
            <a
              className="rounded-xl border border-line bg-white p-4 text-center no-underline shadow-lg transition hover:-translate-y-1"
              href="mailto:triplecrowncollege20@gmail.com"
            >
              <span aria-hidden="true" className="block text-2xl">✉️</span>
              <strong className="block text-navy">Email</strong>
              <span className="text-sm text-muted">Send us a message</span>
            </a>
          </div>
        </div>

        <section className="section-space">
          <div className="page-width grid items-start gap-5 lg:grid-cols-[1fr_1.1fr] lg:gap-6">
            <article className="card p-5 sm:p-6">
              <p className="eyebrow mb-2">Get in touch</p>
              <h2 className="mb-2 text-2xl">School details</h2>
              <ContactRow icon="📍" title="Address">
                <p className="mb-0">
                  1, Akintan Street, off Demurin Road, Ketu, Lagos State
                </p>
              </ContactRow>
              <ContactRow icon="📞" title="Phone">
                <div className="grid gap-1">
                  {phones.map(([display, number, label]) => (
                    <a
                      className="font-semibold text-ink no-underline hover:text-red"
                      href={`tel:${number}`}
                      key={number}
                    >
                      {display} <span className="text-sm font-normal text-muted">· {label}</span>
                    </a>
                  ))}
                </div>
              </ContactRow>
              <ContactRow icon="✉️" title="Email">
                <a className="break-all font-semibold text-ink hover:text-red" href="mailto:triplecrowncollege20@gmail.com">
                  triplecrowncollege20@gmail.com
                </a>
              </ContactRow>
              <ContactRow icon="🕗" title="Office hours">
                <p className="mb-0">
                  Monday to Friday, 8:00 am to 4:00 pm
                  <span className="block text-sm text-muted">Placeholder · school to confirm</span>
                </p>
              </ContactRow>
            </article>

            <ContactForm />
          </div>
        </section>

        <section className="soft-section section-space">
          <div className="page-width">
            <p className="eyebrow mb-2">Find us</p>
            <h2 className="display-heading mb-5">Visit the school</h2>
            <a
              aria-label="Open the school location in Google Maps"
              className="grid min-h-64 place-items-center rounded-2xl border-2 border-dashed border-[#bdb9ab] bg-[repeating-linear-gradient(45deg,#e9e6da_0_12px,#f1efe8_12px_24px)] p-6 text-center text-muted no-underline transition hover:border-navy"
              href="https://maps.google.com/?q=1+Akintan+Street,+Ketu,+Lagos"
              rel="noreferrer"
              target="_blank"
            >
              <span>
                <span aria-hidden="true" className="mb-2 block text-4xl">📍</span>
                Map placeholder
                <span className="mt-1 block text-sm">
                  Open 1, Akintan Street, Ketu in Maps ↗
                </span>
              </span>
            </a>
            <p className="mb-0 mt-4 text-xs text-muted">
              Office hours and phone labels need confirmation. The source
              material lists both “Demurin Str.” and “Demurin Road”; please
              confirm the correct address wording before publication.
            </p>
          </div>
        </section>

        <section className="section-space bg-navy text-center text-white">
          <div className="page-width">
            <h2 className="text-3xl sm:text-4xl">Prefer to talk to someone?</h2>
            <p className="text-white/80">
              Walk in during office hours, call, or message us on WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                className="button bg-[#25d366] text-[#0b2b17] hover:bg-[#3be078]"
                href="https://wa.me/2348064222827"
                rel="noreferrer"
                target="_blank"
              >
                Chat on WhatsApp
              </a>
              <a className="button button-outline" href="tel:+2348064222827">
                Call the school
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <a
        aria-label="Contact Triple Crown College on WhatsApp"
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
