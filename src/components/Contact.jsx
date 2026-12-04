import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { reveal } from "../utils/Animations";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const emptyForm = { name: "", email: "", message: "" };
const inputClass =
  "w-full rounded-2xl border border-white/15 bg-night/40 px-4 py-3 text-ink placeholder-sky/40 transition-colors focus:border-aqua focus:outline-none";

function Contact() {
  const form = useRef(null);
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("error");
      setErrorMessage(
        "The contact form isn't set up yet. Reach me on LinkedIn or GitHub in the meantime.",
      );
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus("sent");
      setFormData(emptyForm);
    } catch (error) {
      if (import.meta.env.DEV) console.error("EmailJS error:", error);
      setStatus("error");
      setErrorMessage(
        navigator.onLine
          ? "Your message wasn't sent. Try again in a moment, or reach me on LinkedIn."
          : "You're offline. Check your connection and send it again.",
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          id="contact"
          title="Contact"
          intro="Have a question, an idea or an opportunity? Send me a message and I'll reply by email."
        />

        <motion.div {...reveal} className="glass-panel rounded-4xl p-6 sm:p-10">
          {status === "sent" ? (
            <div role="status" className="py-8 text-center">
              <FaCheckCircle
                aria-hidden="true"
                className="mx-auto mb-4 text-5xl text-aqua"
              />
              <h3 className="text-xl font-semibold text-ink">Message sent</h3>
              <p className="mt-2 text-sky/75">
                Thanks! I'll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-full border border-white/15 px-5 py-2 text-sm text-ink hover:bg-white/10"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form ref={form} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-sky"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-sky"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-sky"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                  placeholder="What would you like to talk about?"
                />
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-2xl border border-red-300/30 bg-red-400/10 p-3 text-sm text-red-200"
                >
                  <FaExclamationCircle
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />{" "}
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-b from-white to-sky py-3 font-semibold text-night shadow-[inset_0_1px_0_white,0_8px_24px_rgba(125,211,252,0.25)] transition hover:brightness-105 disabled:cursor-wait disabled:opacity-60"
              >
                <FaPaperPlane aria-hidden="true" />
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
