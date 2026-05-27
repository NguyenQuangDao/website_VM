"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine } from "react-icons/ri";

type FormState = {
  name: string;
  email: string;
  company: string;
  role: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  role: "Investor",
  message: ""
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const isValid = useMemo(() => {
    return (
      form.name.trim().length > 1 &&
      /\S+@\S+\.\S+/.test(form.email) &&
      form.company.trim().length > 0 &&
      form.message.trim().length > 0
    );
  }, [form]);

  const updateField = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setSubmitted(false);
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    setSubmitted(true);
    setForm(initialState);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto">
      <form 
        className="rounded-[28px] border border-white/10 bg-black p-6 shadow-card-lg sm:p-8 flex flex-col gap-5" 
        onSubmit={handleSubmit}
      >
        <div>
          <p className="text-micro font-light uppercase tracking-[0.16em] text-gold-light">Let's Connect</p>
          <h2 className="text-display-lg font-light text-white mt-1">Book a Meeting</h2>
          <p className="text-body-md font-light text-white/50 mt-2">
            Fill in your details and our team will get back to you shortly.
          </p>
        </div>

        <label className="field-label flex flex-col gap-2">
          Full Name
          <input
            className="field-input mt-0"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="John Smith"
            required
          />
        </label>

        <label className="field-label flex flex-col gap-2">
          Work Email
          <input
            className="field-input mt-0"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="john.smith@investor.com"
            required
          />
        </label>

        <label className="field-label flex flex-col gap-2">
          Company
          <input
            className="field-input mt-0"
            value={form.company}
            onChange={(event) => updateField("company", event.target.value)}
            placeholder="Global Capital Partners"
            required
          />
        </label>

        <label className="field-label flex flex-col gap-2">
          Your Role
          <select 
            className="field-input mt-0 bg-black pr-10 appearance-none cursor-pointer"
            value={form.role} 
            onChange={(event) => updateField("role", event.target.value)}
          >
            <option value="Investor">Investor</option>
            <option value="Partner">Partner</option>
            <option value="Institution">Institution</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="field-label flex flex-col gap-2">
          Message
          <textarea
            className="field-input mt-0 min-h-24 resize-y"
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="I'm interested in learning more about partnership opportunities."
            required
          />
        </label>

        <button
          className="btn-gold mt-2 inline-flex h-13 w-full items-center justify-center gap-2 px-7 text-button-md font-normal disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!isValid}
          type="submit"
        >
          Send Message
          <RiArrowRightLine aria-hidden size={18} />
        </button>

        {submitted ? (
          <div className="flex items-center gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-body-md font-light text-emerald-400">
            <RiCheckLine aria-hidden size={18} />
            Thank you! We'll be in touch soon.
          </div>
        ) : null}
      </form>

      <div className="flex flex-col items-center gap-3 mt-2">
        <p className="text-caption font-light text-white/40">Looking for opportunities?</p>
        <Link 
          className="btn-ghost flex h-12 w-full items-center justify-center gap-2 px-6 text-button-sm font-normal" 
          href="/career"
        >
          Join VINMOC
          <RiArrowRightLine aria-hidden size={16} />
        </Link>
      </div>
    </div>
  );
}
