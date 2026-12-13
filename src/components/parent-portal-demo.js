"use client";

import Image from "next/image";
import { useState } from "react";

const tabs = [
  ["overview", "Overview"],
  ["results", "Results"],
  ["fees", "Fees"],
  ["calendar", "Calendar"],
  ["notices", "Notices"],
  ["forms", "Forms"],
];

const results = [
  ["Mathematics", "26", "58", "84", "A"],
  ["English Language", "22", "52", "74", "B"],
  ["Basic Science", "24", "55", "79", "A"],
  ["Computer Studies", "27", "56", "83", "A"],
];

const fees = [
  ["Tuition, Term 1", "₦ —", "Paid"],
  ["Books & materials", "₦ —", "Due"],
  ["School bus", "₦ —", "Due"],
];

const calendar = [
  ["12", "JAN", "Resumption day"],
  ["20", "FEB", "Mid-term break"],
  ["28", "MAR", "Inter-house sports"],
  ["10", "APR", "End of term"],
];

const notices = [
  ["05", "JAN", "Welcome back to a new term", "Sample notice from the school office"],
  ["02", "JAN", "Uniform reminder", "Sample notice"],
];

const forms = [
  "Admission and re-registration form",
  "School handbook and rules",
  "Medical information form",
];

function DateBadge({ day, month }) {
  return (
    <span className="grid h-12 w-14 shrink-0 place-items-center rounded-lg bg-soft font-extrabold leading-tight text-red">
      {day}
      <small className="block text-[0.65rem] text-muted">{month}</small>
    </span>
  );
}

function DataTable({ headings, rows }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <thead className="bg-navy text-white">
          <tr>
            {headings.map((heading) => (
              <th className="px-3 py-3" key={heading}>{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-line" key={row[0]}>
              {row.map((cell, index) => (
                <td className="px-3 py-3" key={`${row[0]}-${index}`}>
                  {index === row.length - 1 && (cell === "Paid" || cell === "Due") ? (
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-extrabold ${
                        cell === "Paid"
                          ? "bg-[#e6f4ea] text-[#14532d]"
                          : "bg-[#fdecea] text-[#8a1c1c]"
                      }`}
                    >
                      {cell}
                    </span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DashboardOverview() {
  return (
    <>
      <div className="grid gap-3 md:grid-cols-3">
        {[
          ["Latest average", "78%", "Sample result"],
          ["Fee balance", "₦ —", "Sample: due 28 Feb"],
          ["Attendance", "96%", "Sample record"],
        ].map(([label, amount, note]) => (
          <article className="card" key={label}>
            <h3 className="mb-2 font-sans text-xs uppercase tracking-wider text-muted">
              {label}
            </h3>
            <p className="mb-1 font-serif text-3xl font-extrabold text-navy">{amount}</p>
            <span className="text-xs font-bold text-muted">{note}</span>
          </article>
        ))}
      </div>
      <section className="card mt-4">
        <h2 className="mb-2 text-xl">Next up</h2>
        <ul className="m-0 list-none divide-y divide-line p-0">
          {[
            ["20", "FEB", "Mid-term break begins"],
            ["28", "MAR", "Inter-house sports"],
          ].map(([day, month, event]) => (
            <li className="flex items-center gap-3 py-3" key={event}>
              <DateBadge day={day} month={month} />
              <div>
                <strong>{event}</strong>
                <p className="mb-0 text-sm text-muted">Sample event</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function DashboardPanel({ activeTab }) {
  if (activeTab === "overview") return <DashboardOverview />;

  if (activeTab === "results") {
    return (
      <>
        <DataTable
          headings={["Subject", "Test", "Exam", "Total", "Grade"]}
          rows={results}
        />
        <p className="mt-3 text-xs text-muted">
          Sample results only. Real report cards would be posted by teachers each
          term.
        </p>
        <button className="button button-navy mt-3" disabled type="button">
          Report card download unavailable in preview
        </button>
      </>
    );
  }

  if (activeTab === "fees") {
    return (
      <>
        <DataTable headings={["Item", "Amount", "Status"]} rows={fees} />
        <p className="mt-3 text-xs text-muted">
          Amounts are sample placeholders. Online payment requires a payment
          provider approved by the school.
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="button button-red" disabled type="button">Payment unavailable</button>
          <button className="button button-navy" disabled type="button">Receipt unavailable</button>
        </div>
      </>
    );
  }

  if (activeTab === "calendar") {
    return (
      <>
        <ul className="card m-0 list-none divide-y divide-line p-4">
          {calendar.map(([day, month, event]) => (
            <li className="flex items-center gap-3 py-3" key={event}>
              <DateBadge day={day} month={month} />
              <strong>{event}</strong>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">Sample dates only.</p>
      </>
    );
  }

  if (activeTab === "notices") {
    return (
      <ul className="card m-0 list-none divide-y divide-line p-4">
        {notices.map(([day, month, title, description]) => (
          <li className="flex items-center gap-3 py-3" key={title}>
            <DateBadge day={day} month={month} />
            <div>
              <strong>{title}</strong>
              <p className="mb-0 text-sm text-muted">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <ul className="card m-0 list-none divide-y divide-line p-4">
        {forms.map((form) => (
          <li className="flex items-center justify-between gap-3 py-3" key={form}>
            <strong><span aria-hidden="true">📥 </span>{form}</strong>
            <span className="shrink-0 text-xs text-muted">Sample only</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">
        Sample document list; downloads are not connected in this preview.
      </p>
    </>
  );
}

export default function ParentPortalDemo() {
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const activeTabName = tabs.find(([id]) => id === activeTab)?.[1];

  function signOut() {
    setDashboardOpen(false);
    setActiveTab("overview");
  }

  return (
    <>
      <div className="bg-gold px-4 py-2 text-center text-sm font-bold text-ink">
        Concept preview only. Names, grades, balances and dates are sample data,
        not school records.
      </div>

      {!dashboardOpen ? (
        <main className="grid min-h-[70vh] place-items-center bg-[linear-gradient(135deg,#1b1f6b,#2b2f93_60%,#7a1b3a)] px-4 py-10">
          <section className="w-full max-w-[410px] rounded-2xl bg-white p-7 shadow-2xl sm:p-8">
            <Image
              alt="Triple Crown College"
              className="mx-auto mb-4 h-[68px] w-auto object-contain"
              height={113}
              priority
              src="/images/logo-1.png"
              width={165}
            />
            <h1 className="mb-2 text-center text-2xl">Parent Portal</h1>
            <p className="mb-5 text-center text-sm text-muted">
              Preview your child&apos;s results, fees and school news.
            </p>
            <label className="mb-3 block text-sm font-bold" htmlFor="portal-email">
              Email or phone number
              <input
                autoComplete="off"
                className="mt-1 w-full rounded-lg border border-[#bdb9ab] px-3 py-2.5 font-normal"
                id="portal-email"
                placeholder="e.g. parent@email.com"
                type="text"
              />
            </label>
            <label className="mb-4 block text-sm font-bold" htmlFor="portal-password">
              Password
              <input
                autoComplete="off"
                className="mt-1 w-full rounded-lg border border-[#bdb9ab] px-3 py-2.5 font-normal"
                id="portal-password"
                placeholder="Password is not checked in this preview"
                type="password"
              />
            </label>
            <button
              className="button button-red w-full"
              onClick={() => setDashboardOpen(true)}
              type="button"
            >
              View sample dashboard
            </button>
            <p className="mb-0 mt-4 text-center text-xs text-muted">
              Demo only: do not enter a real password. Credentials are not sent
              or stored. Contact the school office for account support.
            </p>
          </section>
        </main>
      ) : (
        <main className="page-width min-h-[70vh] py-7 sm:py-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="mb-1 text-2xl">Welcome, Mr. &amp; Mrs. Sample</h1>
              <p className="mb-0 text-sm text-muted">
                Child: <strong>Sample Student</strong> · Class: JSS 2 · Term 1
              </p>
            </div>
            <button className="button button-navy" onClick={signOut} type="button">
              Sign out
            </button>
          </div>

          <div
            aria-label="Parent portal sections"
            className="mb-5 flex gap-1 overflow-x-auto border-b-2 border-line"
            role="tablist"
          >
            {tabs.map(([id, label]) => (
              <button
                aria-controls="portal-panel"
                aria-selected={activeTab === id}
                className={`mb-[-2px] shrink-0 border-b-[3px] px-4 py-3 text-sm font-bold ${
                  activeTab === id
                    ? "border-red text-red"
                    : "border-transparent text-muted hover:text-ink"
                }`}
                id={`portal-tab-${id}`}
                key={id}
                onClick={() => setActiveTab(id)}
                role="tab"
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <section
            aria-labelledby={`portal-tab-${activeTab}`}
            className="pb-8"
            id="portal-panel"
            role="tabpanel"
            tabIndex="0"
          >
            <h2 className="sr-only">{activeTabName}</h2>
            <DashboardPanel activeTab={activeTab} />
          </section>
        </main>
      )}
    </>
  );
}
