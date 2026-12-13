import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#0f1130] px-5 py-7 text-center text-sm text-[#c9cdea]">
      <p className="mb-2">© 2026 Triple Crown College</p>
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
        <Link className="hover:text-white" href="/">
          Home
        </Link>
        <Link className="hover:text-white" href="/admissions">
          Admissions
        </Link>
        <a className="hover:text-white" href="mailto:triplecrowncollege20@gmail.com">
          Contact us
        </a>
      </div>
    </footer>
  );
}
