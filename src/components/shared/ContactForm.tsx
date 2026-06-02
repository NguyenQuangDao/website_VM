"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine } from "react-icons/ri";
import { useTranslation } from "react-i18next";
import { CountryCode, getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js";

// Full country list with phone codes and ISO abbreviations
const countries = [
  { code: "+93", name: "AF" },
  { code: "+355", name: "AL" },
  { code: "+213", name: "DZ" },
  { code: "+376", name: "AD" },
  { code: "+244", name: "AO" },
  { code: "+1-268", name: "AG" },
  { code: "+54", name: "AR" },
  { code: "+374", name: "AM" },
  { code: "+61", name: "AU" },
  { code: "+43", name: "AT" },
  { code: "+994", name: "AZ" },
  { code: "+1-242", name: "BS" },
  { code: "+973", name: "BH" },
  { code: "+880", name: "BD" },
  { code: "+1-246", name: "BB" },
  { code: "+375", name: "BY" },
  { code: "+32", name: "BE" },
  { code: "+501", name: "BZ" },
  { code: "+229", name: "BJ" },
  { code: "+975", name: "BT" },
  { code: "+591", name: "BO" },
  { code: "+387", name: "BA" },
  { code: "+267", name: "BW" },
  { code: "+55", name: "BR" },
  { code: "+673", name: "BN" },
  { code: "+359", name: "BG" },
  { code: "+226", name: "BF" },
  { code: "+257", name: "BI" },
  { code: "+855", name: "KH" },
  { code: "+237", name: "CM" },
  { code: "+1", name: "CA" },
  { code: "+238", name: "CV" },
  { code: "+236", name: "CF" },
  { code: "+235", name: "TD" },
  { code: "+56", name: "CL" },
  { code: "+86", name: "CN" },
  { code: "+57", name: "CO" },
  { code: "+269", name: "KM" },
  { code: "+242", name: "CG" },
  { code: "+243", name: "CD" },
  { code: "+506", name: "CR" },
  { code: "+385", name: "HR" },
  { code: "+53", name: "CU" },
  { code: "+357", name: "CY" },
  { code: "+420", name: "CZ" },
  { code: "+45", name: "DK" },
  { code: "+253", name: "DJ" },
  { code: "+1-767", name: "DM" },
  { code: "+1-809", name: "DO" },
  { code: "+593", name: "EC" },
  { code: "+20", name: "EG" },
  { code: "+503", name: "SV" },
  { code: "+240", name: "GQ" },
  { code: "+291", name: "ER" },
  { code: "+372", name: "EE" },
  { code: "+251", name: "ET" },
  { code: "+679", name: "FJ" },
  { code: "+358", name: "FI" },
  { code: "+33", name: "FR" },
  { code: "+241", name: "GA" },
  { code: "+220", name: "GM" },
  { code: "+995", name: "GE" },
  { code: "+49", name: "DE" },
  { code: "+233", name: "GH" },
  { code: "+30", name: "GR" },
  { code: "+1-473", name: "GD" },
  { code: "+502", name: "GT" },
  { code: "+224", name: "GN" },
  { code: "+245", name: "GW" },
  { code: "+592", name: "GY" },
  { code: "+509", name: "HT" },
  { code: "+504", name: "HN" },
  { code: "+36", name: "HU" },
  { code: "+354", name: "IS" },
  { code: "+91", name: "IN" },
  { code: "+62", name: "ID" },
  { code: "+98", name: "IR" },
  { code: "+964", name: "IQ" },
  { code: "+353", name: "IE" },
  { code: "+972", name: "IL" },
  { code: "+39", name: "IT" },
  { code: "+225", name: "CI" },
  { code: "+1-876", name: "JM" },
  { code: "+962", name: "JO" },
  { code: "+7", name: "KZ" },
  { code: "+254", name: "KE" },
  { code: "+686", name: "KI" },
  { code: "+383", name: "XK" },
  { code: "+965", name: "KW" },
  { code: "+996", name: "KG" },
  { code: "+856", name: "LA" },
  { code: "+371", name: "LV" },
  { code: "+961", name: "LB" },
  { code: "+266", name: "LS" },
  { code: "+231", name: "LR" },
  { code: "+218", name: "LY" },
  { code: "+423", name: "LI" },
  { code: "+370", name: "LT" },
  { code: "+352", name: "LU" },
  { code: "+261", name: "MG" },
  { code: "+265", name: "MW" },
  { code: "+60", name: "MY" },
  { code: "+960", name: "MV" },
  { code: "+223", name: "ML" },
  { code: "+356", name: "MT" },
  { code: "+692", name: "MH" },
  { code: "+222", name: "MR" },
  { code: "+230", name: "MU" },
  { code: "+52", name: "MX" },
  { code: "+691", name: "FM" },
  { code: "+373", name: "MD" },
  { code: "+377", name: "MC" },
  { code: "+976", name: "MN" },
  { code: "+382", name: "ME" },
  { code: "+212", name: "MA" },
  { code: "+258", name: "MZ" },
  { code: "+95", name: "MM" },
  { code: "+264", name: "NA" },
  { code: "+674", name: "NR" },
  { code: "+977", name: "NP" },
  { code: "+31", name: "NL" },
  { code: "+64", name: "NZ" },
  { code: "+505", name: "NI" },
  { code: "+227", name: "NE" },
  { code: "+234", name: "NG" },
  { code: "+850", name: "KP" },
  { code: "+389", name: "MK" },
  { code: "+47", name: "NO" },
  { code: "+968", name: "OM" },
  { code: "+92", name: "PK" },
  { code: "+680", name: "PW" },
  { code: "+507", name: "PA" },
  { code: "+675", name: "PG" },
  { code: "+595", name: "PY" },
  { code: "+51", name: "PE" },
  { code: "+63", name: "PH" },
  { code: "+48", name: "PL" },
  { code: "+351", name: "PT" },
  { code: "+974", name: "QA" },
  { code: "+40", name: "RO" },
  { code: "+7", name: "RU" },
  { code: "+250", name: "RW" },
  { code: "+1-869", name: "KN" },
  { code: "+1-758", name: "LC" },
  { code: "+1-784", name: "VC" },
  { code: "+685", name: "WS" },
  { code: "+378", name: "SM" },
  { code: "+239", name: "ST" },
  { code: "+966", name: "SA" },
  { code: "+221", name: "SN" },
  { code: "+381", name: "RS" },
  { code: "+248", name: "SC" },
  { code: "+232", name: "SL" },
  { code: "+65", name: "SG" },
  { code: "+421", name: "SK" },
  { code: "+386", name: "SI" },
  { code: "+677", name: "SB" },
  { code: "+252", name: "SO" },
  { code: "+27", name: "ZA" },
  { code: "+82", name: "KR" },
  { code: "+211", name: "SS" },
  { code: "+34", name: "ES" },
  { code: "+94", name: "LK" },
  { code: "+249", name: "SD" },
  { code: "+597", name: "SR" },
  { code: "+46", name: "SE" },
  { code: "+41", name: "CH" },
  { code: "+963", name: "SY" },
  { code: "+886", name: "TW" },
  { code: "+992", name: "TJ" },
  { code: "+255", name: "TZ" },
  { code: "+66", name: "TH" },
  { code: "+670", name: "TL" },
  { code: "+228", name: "TG" },
  { code: "+676", name: "TO" },
  { code: "+1-868", name: "TT" },
  { code: "+216", name: "TN" },
  { code: "+90", name: "TR" },
  { code: "+993", name: "TM" },
  { code: "+688", name: "TV" },
  { code: "+256", name: "UG" },
  { code: "+380", name: "UA" },
  { code: "+971", name: "AE" },
  { code: "+44", name: "UK" },
  { code: "+1", name: "US" },
  { code: "+598", name: "UY" },
  { code: "+998", name: "UZ" },
  { code: "+678", name: "VU" },
  { code: "+379", name: "VA" },
  { code: "+58", name: "VE" },
  { code: "+84", name: "VN" },
  { code: "+967", name: "YE" },
  { code: "+260", name: "ZM" },
  { code: "+263", name: "ZW" },
];

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: ""
};

type FormErrors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
};

const generateRequestId = (): string => {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export default function ContactForm() {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState<FormState>(initialState);
  const [countryCode, setCountryCode] = useState<CountryCode>("VN");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | ""; message: string }>({ type: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});

  // Auto detect country from IP
  useEffect(() => {
    fetch("https://cloudflare.com/cdn-cgi/trace")
      .then((res) => res.text())
      .then((data) => {
        const lines = data.split("\n");
        const locLine = lines.find((line) => line.startsWith("loc="));
        if (locLine) {
          const loc = locLine.split("=")[1].trim();
          if (loc) setCountryCode(loc as CountryCode);
        }
      })
      .catch((err) => console.error("Failed to detect country from IP:", err));
  }, []);

  const validatePhone = (phoneNumber: string, country: CountryCode) => {
    if (!phoneNumber) {
      return { isValid: false, message: t("contact.errors.phone_required", "Phone number is required") };
    }
    const cleanNumber = phoneNumber.replace(/\D/g, "");
    if (cleanNumber.length === 0) {
      return { isValid: false, message: t("contact.errors.phone_required", "Phone number is required") };
    }
    if (cleanNumber.length > 15) {
      return { isValid: false, message: t("contact.errors.phone_max", "Phone number can be up to 15 digits") };
    }
    const parsed = parsePhoneNumberFromString(cleanNumber, country);
    if (!parsed || !parsed.isValid()) {
      return { isValid: false, message: t("contact.errors.phone_invalid", `Invalid phone number for ${country}`) };
    }
    return { isValid: true, message: "" };
  };

  const updateField = (key: keyof FormState, value: string) => {
    setStatus({ type: "", message: "" });
    setErrors((prev) => ({ ...prev, [key]: "" }));
    setForm((current) => ({ ...current, [key]: value }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!form.firstName.trim()) {
      newErrors.firstName = t("contact.errors.first_name_required", "First name is required");
      isValid = false;
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = t("contact.errors.last_name_required", "Last name is required");
      isValid = false;
    }

    if (!form.email.includes("@")) {
      newErrors.email = t("contact.errors.email_invalid", "Invalid email address");
      isValid = false;
    }

    const phoneVal = validatePhone(form.phone, countryCode);
    if (!phoneVal.isValid) {
      newErrors.phone = phoneVal.message;
      isValid = false;
    }

    if (!form.message.trim()) {
      newErrors.message = t("contact.errors.message_required", "Message is required");
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      // Format phone number to E.164 using libphonenumber-js
      const cleanPhone = form.phone.replace(/\D/g, "");
      const parsed = parsePhoneNumberFromString(cleanPhone, countryCode);
      const formattedPhone = parsed ? parsed.number : `+${getCountryCallingCode(countryCode)}${cleanPhone}`;

      const langCode = i18n.language || "en";
      const requestId = generateRequestId();

      const payload = {
        data: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: formattedPhone,
          message: form.message
        },
        langCode,
        deviceToken: null,
        requestId
      };

      const response = await fetch("https://test.ebila.ai/api/v1/notification/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": "ba6723wqbafg09a87fgmnv9d08rupyou"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: "success",
          message: t("contact.success_msg", "Thank you! We'll be in touch soon.")
        });
        setForm(initialState);
      } else {
        throw new Error(result.message || "Failed to send message");
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: t("contact.error_msg", "There was an error sending your message. Please try again later.")
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto">
      <form
        className="rounded-[28px] border border-gold/30 bg-black p-6 shadow-card-lg sm:p-8 flex flex-col gap-5"
        onSubmit={handleSubmit}
        noValidate
      >
        <div>
          <p className="text-micro font-light uppercase tracking-[0.16em] text-gold-light">{t("contact.form_label")}</p>
          <h2 className="text-display-lg font-light text-white mt-1">
            {t("contact.form_title")}
            <span className="gradient-text">{t("contact.form_title_span")}</span>
          </h2>
          <p className="text-body-md font-light text-white/50 mt-2">
            {t("contact.form_desc")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="field-label flex flex-col gap-2">
            {t("contact.first_name", "First Name")}
            <input
              className={`field-input mt-0 ${errors.firstName ? "border-red-500" : ""}`}
              value={form.firstName}
              onChange={(event) => updateField("firstName", event.target.value)}
              placeholder={t("contact.first_name_placeholder", "First name")}
              required
            />
            {errors.firstName && <span className="text-red-500 text-caption font-light">{errors.firstName}</span>}
          </label>

          <label className="field-label flex flex-col gap-2">
            {t("contact.last_name", "Last Name")}
            <input
              className={`field-input mt-0 ${errors.lastName ? "border-red-500" : ""}`}
              value={form.lastName}
              onChange={(event) => updateField("lastName", event.target.value)}
              placeholder={t("contact.last_name_placeholder", "Last name")}
              required
            />
            {errors.lastName && <span className="text-red-500 text-caption font-light">{errors.lastName}</span>}
          </label>
        </div>

        <label className="field-label flex flex-col gap-2">
          {t("contact.email")}
          <input
            className={`field-input mt-0 ${errors.email ? "border-red-500" : ""}`}
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="john.smith@domain.com"
            required
          />
          {errors.email && <span className="text-red-500 text-caption font-light">{errors.email}</span>}
        </label>

        <label className="field-label flex flex-col gap-2">
          {t("contact.phone")}
          <div className="flex gap-2">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value as CountryCode)}
              className="field-input mt-0 bg-black pr-8 appearance-none cursor-pointer w-1/3 min-w-[120px] text-ellipsis overflow-hidden"
            >
              {countries.map((country, idx) => (
                <option key={`${country.code}-${country.name}-${idx}`} value={country.name}>
                  {country.name} ({country.code})
                </option>
              ))}
            </select>
            <input
              className={`field-input mt-0 flex-1 ${errors.phone ? "border-red-500" : ""}`}
              type="tel"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value.replace(/\D/g, "").slice(0, 15))}
              placeholder={t("contact.phone_placeholder", "Phone number")}
              required
            />
          </div>
          {errors.phone && <span className="text-red-500 text-caption font-light">{errors.phone}</span>}
        </label>

        <label className="field-label flex flex-col gap-2">
          {t("contact.message")}
          <textarea
            className={`field-input mt-0 min-h-24 resize-y ${errors.message ? "border-red-500" : ""}`}
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder={t("contact.message_placeholder", "Please send us your request!")}
            required
          />
          {errors.message && <span className="text-red-500 text-caption font-light">{errors.message}</span>}
        </label>

        <button
          className="btn-gold mt-2 inline-flex h-13 w-full items-center justify-center gap-2 px-7 text-button-md font-normal disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? t("contact.btn_sending", "Sending...") : t("contact.btn_submit")}
          <RiArrowRightLine aria-hidden size={18} />
        </button>

        {status.message ? (
          <div
            className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-body-md font-light ${
              status.type === "success"
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                : "border-red-500/20 bg-red-500/10 text-red-400"
            }`}
          >
            {status.type === "success" && <RiCheckLine aria-hidden size={18} />}
            {status.message}
          </div>
        ) : null}
      </form>

      <div className="flex flex-col items-center gap-3 mt-2">
        <p className="text-caption font-light text-white/40">{t("contact.career_question")}</p>
        <Link
          className="btn-ghost flex h-12 w-full items-center justify-center gap-2 px-6 text-button-sm font-normal"
          href="/career"
        >
          {t("global_cta.btn_join")}
          <RiArrowRightLine aria-hidden size={16} />
        </Link>
      </div>
    </div>
  );
}
