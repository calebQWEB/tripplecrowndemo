"use client";

import { useState } from "react";

const fieldClass =
  "mt-1 w-full rounded-lg border border-[#bdb9ab] bg-white px-3 py-2.5 text-ink outline-none focus:border-navy";

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "Hello Triple Crown College, I would like to enquire about admissions.",
      `Parent/guardian: ${formData.get("parent")}`,
      `Phone/WhatsApp: ${formData.get("phone")}`,
      `Child: ${formData.get("child")}`,
      `Class: ${formData.get("class")}`,
      `Message: ${formData.get("message") || "No additional message"}`,
    ].join("\n");

    window.open(
      `https://wa.me/2348064222827?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <label className="mb-3 block text-sm font-bold" htmlFor="parent">
          Parent or guardian name
          <input className={fieldClass} id="parent" name="parent" required />
        </label>
        <label className="mb-3 block text-sm font-bold" htmlFor="phone">
          Phone / WhatsApp
          <input
            className={fieldClass}
            id="phone"
            name="phone"
            required
            type="tel"
          />
        </label>
        <label className="mb-3 block text-sm font-bold" htmlFor="child">
          Child&apos;s name
          <input className={fieldClass} id="child" name="child" required />
        </label>
        <label className="mb-3 block text-sm font-bold" htmlFor="class">
          Class applying for
          <select className={fieldClass} defaultValue="Primary" id="class" name="class">
            <option>Primary</option>
            <option>Junior Secondary</option>
            <option>Senior Secondary</option>
          </select>
        </label>
      </div>
      <label className="mb-4 block text-sm font-bold" htmlFor="message">
        Message <span className="font-normal text-muted">(optional)</span>
        <textarea className={fieldClass} id="message" name="message" rows="4" />
      </label>
      <button className="button button-red" type="submit">
        Continue on WhatsApp <span aria-hidden="true">→</span>
      </button>
      {submitted && (
        <p className="mt-4 rounded-lg bg-[#e6f4ea] p-3 text-sm font-semibold text-[#14532d]" role="status">
          Your enquiry is ready in WhatsApp. Send the message there to contact admissions.
        </p>
      )}
      <p className="mb-0 mt-3 text-xs text-muted">
        This form opens WhatsApp with your enquiry. It does not store or send your
        details to this website.
      </p>
    </form>
  );
}
