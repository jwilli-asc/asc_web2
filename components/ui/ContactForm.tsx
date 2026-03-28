"use client";

import { useState } from "react";

const topicOptions = [
  "Programs (field trips, summer camps, professional development, or workforce)",
  "Partnerships",
  "Interested Parent",
  "Other (please leave more information below)",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Form submission logic will be added later
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-prog-teal/10 border border-prog-teal/30 text-center">
        <div className="text-4xl mb-4">&#10003;</div>
        <h3 className="text-xl font-heading text-brand-dark">
          Thank You!
        </h3>
        <p className="mt-2 font-body text-brand-dark/70">
          We&apos;ve received your message and will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-ui font-medium text-brand-dark mb-2"
          >
            First Name *
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
          />
        </div>
        <div>
          <label
            htmlFor="lastName"
            className="block text-sm font-ui font-medium text-brand-dark mb-2"
          >
            Last Name *
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-ui font-medium text-brand-dark mb-2"
        >
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
        />
      </div>
      <div>
        <label
          htmlFor="topic"
          className="block text-sm font-ui font-medium text-brand-dark mb-2"
        >
          Request Topic *
        </label>
        <select
          id="topic"
          name="topic"
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent bg-white"
        >
          <option value="">Select a topic...</option>
          {topicOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor="hearAbout"
          className="block text-sm font-ui font-medium text-brand-dark mb-2"
        >
          How Did You Hear About Us? *
        </label>
        <input
          id="hearAbout"
          name="hearAbout"
          type="text"
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-ui font-medium text-brand-dark mb-2"
        >
          Comment or Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent resize-y"
        />
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] text-white font-ui font-semibold rounded-lg hover:shadow-lg transition-shadow"
      >
        Submit
      </button>
    </form>
  );
}
