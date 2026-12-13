import Image from "next/image";
import Link from "next/link";
import NewsStories from "@/components/news-stories";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata = {
  title: "News & Events",
  description:
    "Read stories about student achievements, school events, alumni and notices from Triple Crown College in Ketu, Lagos.",
};

export default function NewsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[linear-gradient(125deg,#1b1f6b_0%,#2b2f93_57%,#7a1b3a_100%)] py-12 text-white sm:py-14">
          <div className="page-width">
            <p className="mb-3 text-sm text-white/75">
              <Link className="hover:text-gold" href="/">Home</Link>
              <span aria-hidden="true"> / </span>
              News &amp; Events
            </p>
            <h1 className="mb-3 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              Latest news and events
            </h1>
            <p className="mb-0 max-w-2xl text-lg text-white/85">
              Stories from around Triple Crown College: our students&apos; wins,
              school celebrations, alumni visits and notices for parents.
            </p>
          </div>
        </section>

        <section aria-labelledby="featured-story-heading" className="py-9 sm:py-12">
          <div className="page-width">
            <p className="eyebrow mb-3">Featured story</p>
            <article className="grid overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-2">
              <div className="relative min-h-52 bg-soft">
                <Image
                  alt="A student celebrating a spelling bee win with the event trophy"
                  className="object-cover"
                  fill
                  preload
                  sizes="(max-width: 768px) 100vw, 50vw"
                  src="/images/spelling-bee.webp"
                />
              </div>
              <div className="p-5 sm:p-7">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-muted">
                  <span className="inline-flex rounded-full bg-[#fff4cc] px-2.5 py-1 text-xs font-extrabold text-[#6b4e00]">
                    Achievements
                  </span>
                  <time dateTime="2026-09">Sep 2026</time>
                </div>
                <h2 className="mb-3 text-2xl" id="featured-story-heading">
                  TCC student clinches 1st place at the HEIRS Spelling Bee
                </h2>
                <p className="mb-0 text-muted">
                  One of our students registered for the HEIRS Spelling Bee
                  competition and took first position, winning two hundred
                  thousand naira. Congratulations to the entire school and our
                  English department. More laurels as we begin the session!
                </p>
              </div>
            </article>
          </div>
        </section>

        <NewsStories />

        <p className="page-width mb-10 text-xs text-muted">
          Stories are shortened previews from the school&apos;s current news
          page. Dates use the month and year shown in the source material.
          Additional approved photos, full story pages and galleries can be
          added when the school provides them.
        </p>

        <section className="section-space bg-navy text-center text-white">
          <div className="page-width">
            <h2 className="text-3xl sm:text-4xl">Never miss a school update</h2>
            <p className="text-white/80">Get notices and news straight to your phone.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                className="button button-gold"
                href="https://wa.me/2348064222827"
                rel="noreferrer"
                target="_blank"
              >
                Join on WhatsApp
              </a>
              <Link className="button button-outline" href="/parent-portal">
                Go to Parent Portal
              </Link>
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
