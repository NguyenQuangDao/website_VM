"use client";

import { FormEvent, useMemo, useState } from "react";
import { RiArrowRightLine, RiCheckLine } from "react-icons/ri";

type FormState = {
  name: string;
  email: string;
  phone: string;
  region: string;
  need: string;
  message: string;
  consent: boolean;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  region: "",
  need: "Tư vấn đầu tư",
  message: "",
  consent: false
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const isValid = useMemo(() => {
    return form.name.trim().length > 1 && /\S+@\S+\.\S+/.test(form.email) && form.phone.trim().length >= 8 && form.consent;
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
    <form className="rounded-[28px] border border-black/[0.06] bg-white p-5 shadow-card-lg sm:p-7" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field-label">
          Họ và tên
          <input
            className="field-input"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Nguyễn Văn A"
            required
          />
        </label>
        <label className="field-label">
          Email
          <input
            className="field-input"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="email@example.com"
            required
          />
        </label>
        <label className="field-label">
          Số điện thoại
          <input
            className="field-input"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="+84..."
            required
          />
        </label>
        <label className="field-label">
          Quốc gia/khu vực
          <input
            className="field-input"
            value={form.region}
            onChange={(event) => updateField("region", event.target.value)}
            placeholder="Việt Nam"
          />
        </label>
      </div>

      <label className="field-label mt-4">
        Nhu cầu
        <select className="field-input" value={form.need} onChange={(event) => updateField("need", event.target.value)}>
          <option>Tư vấn đầu tư</option>
          <option>Huấn luyện đầu tư</option>
          <option>Công nghệ tài chính</option>
          <option>Hợp tác / affiliate</option>
          <option>Ứng tuyển</option>
        </select>
      </label>

      <label className="field-label mt-4">
        Nội dung
        <textarea
          className="field-input min-h-32 resize-y"
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Chia sẻ nhu cầu của bạn..."
        />
      </label>

      <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-ink-body">
        <input
          className="mt-1 h-4 w-4 accent-gold"
          checked={form.consent}
          onChange={(event) => updateField("consent", event.target.checked)}
          type="checkbox"
          required
        />
        Consent: Tôi đồng ý để VINMOC liên hệ lại theo thông tin đã cung cấp.
      </label>

      <button
        className="btn-gold mt-6 inline-flex h-13 w-full items-center justify-center gap-2 px-7 text-sm font-black disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        disabled={!isValid}
        type="submit"
      >
        Contact Us
        <RiArrowRightLine aria-hidden size={18} />
      </button>

      {submitted ? (
        <div className="mt-5 flex items-center gap-3 rounded-[18px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
          <RiCheckLine aria-hidden size={18} />
          Thông tin đã được ghi nhận ở giao diện demo.
        </div>
      ) : null}
    </form>
  );
}
