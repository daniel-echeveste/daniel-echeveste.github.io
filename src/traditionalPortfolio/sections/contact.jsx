import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import translations from "../components/translations";
import { useLanguage } from "../../hooks/languageContext";

// EmailJS public keys (safe to ship; restrict allowed origins in the EmailJS dashboard).
const EMAILJS_SERVICE_ID = "service_n1wulhs";
const EMAILJS_TEMPLATE_ID = "template_41o2h9g";
const EMAILJS_PUBLIC_KEY = "mkszaPcFWHZObJ6sR";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ darkMode }) {
  const form = useRef(null);
  const [status, setStatus] = useState({ message: "", type: "" });
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const { t } = useLanguage();
  const labels = translations.Contact;

  const validateForm = () => {
    const v = labels.validation;
    if (!formData.name.trim()) return t(v.name);
    if (!formData.email.trim()) return t(v.email);
    if (!EMAIL_REGEX.test(formData.email)) return t(v.emailInvalid);
    if (!formData.message.trim()) return t(v.message);
    return "";
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    const errorMsg = validateForm();
    if (errorMsg) {
      setStatus({ message: errorMsg, type: "error" });
      return;
    }

    setSending(true);
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form.current, EMAILJS_PUBLIC_KEY);
      setStatus({ message: t(labels.success), type: "success" });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      const detail = error?.text ? ` (${error.text})` : "";
      setStatus({ message: t(labels.error) + detail, type: "error" });
    } finally {
      setSending(false);
    }
  };

  const update = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });
  const inputClass = `w-full mt-1 p-2 rounded border ${
    darkMode ? "bg-white text-gray-950" : "bg-neutral-50 text-neutral-950"
  }`;

  return (
    <section id="contact" className={`py-20 ${darkMode ? "text-white" : "text-neutral-950"}`}>
      <div className="max-w-6xl mx-auto px-4 pt-20">
        <h2 className="text-4xl font-bold text-center mb-12">{t(labels)}</h2>
        <form
          ref={form}
          onSubmit={sendEmail}
          noValidate
          className={`max-w-6xl mx-auto p-6 rounded-xl shadow-lg ${
            darkMode ? "text-white bg-gray-800" : "text-neutral-50 bg-neutral-950"
          }`}
        >
          <label className="block mb-3">
            {t(labels.name)}
            <input type="text" name="name" value={formData.name} onChange={update("name")} className={inputClass} required />
          </label>

          <label className="block mb-3">
            {t(labels.email)}
            <input type="email" name="email" value={formData.email} onChange={update("email")} className={inputClass} required />
          </label>

          <label className="block mb-3">
            {t(labels.message)}
            <textarea name="message" rows="4" value={formData.message} onChange={update("message")} className={inputClass} required />
          </label>

          <button
            type="submit"
            disabled={sending}
            className={`text-white px-4 py-2 rounded transition disabled:opacity-60 ${
              darkMode ? "bg-gray-600 hover:bg-gray-500" : "bg-neutral-700 hover:bg-neutral-600"
            }`}
          >
            {sending ? t(labels.sending) : t(labels.send)}
          </button>

          <AnimatePresence>
            {status.message && (
              <motion.p
                key="status"
                role="status"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mt-4 text-sm ${status.type === "success" ? "text-green-500" : "text-red-500"}`}
              >
                {status.message}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}
