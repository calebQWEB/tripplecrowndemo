"use client";

import { useState } from "react";

const fieldClass =
  "mt-1 w-full rounded-lg border border-[#bdb9ab] bg-white px-3 py-2.5 text-ink outline-none focus:border-navy";

export default function ContactForm() {
  const [emailDraft, setEmailDraft] = useState("");

  function prepareEmail(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = String(formData.get("subject"));
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      String(formData.get("message")),
    ].join("\n");
    const query = new URLSearchParams({ subject, body });

    setEmailDraft(
      `mailto:triplecrowncollege20@gmail.com?${query.toString()}`,
    );
  }

  return (
    <form className="card p-5 sm:p-6" onSubmit={prepareEmail}>
      <p className="eyebrow mb-2">Send a message</p>
      <h2 className="mb-5 text-2xl">We&apos;ll get back to you</h2>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <label className="mb-3 block text-sm font-bold" htmlFor="contact-name">
          Name <span aria-hidden="true">*</span>
          <input
            className={fieldClass}
            id="contact-name"
            name="name"
            required
            type="text"
          />
        </label>
        <label className="mb-3 block text-sm font-bold" htmlFor="contact-email">
          Email <span aria-hidden="true">*</span>
          <input
            className={fieldClass}
            id="contact-email"
            name="email"
            required
            type="email"
          />
        </label>
      </div>
      <label className="mb-3 block text-sm font-bold" htmlFor="contact-subject">
        Subject <span aria-hidden="true">*</span>
        <input
          className={fieldClass}
          id="contact-subject"
          name="subject"
          placeholder="e.g. Admissions enquiry"
          required
          type="text"
        />
      </label>
      <label className="mb-4 block text-sm font-bold" htmlFor="contact-message">
        Message <span aria-hidden="true">*</span>
        <textarea
          className={fieldClass}
          id="contact-message"
          name="message"
          required
          rows="5"
        />
      </label>
      <button className="button button-red" type="submit">
        Prepare email draft
      </button>
      {emailDraft && (
        <p className="mt-4 rounded-lg bg-[#e6f4ea] p-3 text-sm text-[#14532d]" role="status">
          Your email draft is ready. Open it in your email app to review and send.
          <a className="ml-1 font-bold underline" href={emailDraft}>
            Open email draft
          </a>
        </p>
      )}
      <p className="mb-0 mt-3 text-xs text-muted">
        This preview does not send or store messages. Your email app will open
        with a draft addressed to the school.
      </p>
    </form>
  );
}
