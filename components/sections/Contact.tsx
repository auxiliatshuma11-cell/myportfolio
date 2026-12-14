"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "motion/react";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { contactEmail } from "@/lib/data";
import Reveal from "@/components/Reveal";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const emptyForm: FormState = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const update =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/auxiliatshuma11@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: `Portfolio message from ${form.name}`,
            _captcha: "false",
            _template: "table",
          }),
        }
      );

      if (!response.ok) throw new Error("Submission failed");

      setStatus("Your message has been sent successfully.");
      setForm(emptyForm);
    } catch (error) {
      console.error("Form submission failed", error);
      setStatus(
        "Something went wrong. Please email me directly at auxiliatshuma11@gmail.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-[620px] overflow-hidden border-t border-line/60 py-16"
      style={{
        backgroundImage:
          "linear-gradient(rgba(139,108,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(139,108,255,0.07) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <Reveal className="mx-auto grid min-h-[520px] max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.2fr_0.8fr] md:gap-6">
        <div className="relative z-10">
          <h2 className="text-5xl font-bold leading-none text-iris sm:text-6xl md:text-7xl">
            Talk to me!
          </h2>

          <form
            onSubmit={handleSubmit}
            className="mt-8 max-w-lg space-y-4 rounded-2xl border border-line/80 bg-panel/70 p-5 backdrop-blur sm:p-6"
          >
            <div>
              <label htmlFor="contact-name" className="font-semibold">
                Full name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={update("name")}
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-line bg-night/60 px-4 py-3 placeholder:text-muted/70"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="font-semibold">
                Your email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-line bg-night/60 px-4 py-3 placeholder:text-muted/70"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="font-semibold">
                Leave a message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={form.message}
                onChange={update("message")}
                placeholder="Write your message here"
                className="mt-1 w-full rounded-lg border border-line bg-night/60 px-4 py-3 placeholder:text-muted/70"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-iris-gradient px-7 py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>

            <p role="status" className="min-h-6 font-semibold text-iris">
              {status}
            </p>
          </form>

          <div className="mt-6 space-y-4">
            <a
              href={`mailto:${contactEmail}`}
              className="group flex items-center gap-4 text-sm text-muted transition-colors hover:text-ink sm:text-base"
            >
              <FaEnvelope
                aria-hidden="true"
                className="text-xl text-iris transition-transform group-hover:-translate-y-1"
              />
              <span>{contactEmail}</span>
            </a>

            <a
              href="tel:+263782526975"
              className="group flex items-center gap-4 text-base text-muted transition-colors hover:text-ink sm:text-lg"
            >
              <FaPhone
                aria-hidden="true"
                className="text-xl text-iris transition-transform group-hover:-translate-y-1"
              />
              <span>+263 782526975</span>
            </a>

            <a
              href="https://wa.me/263782526975"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-w-52 items-center justify-center gap-3 border-2 border-iris px-7 py-4 font-bold uppercase text-iris transition hover:bg-iris-gradient hover:text-white"
            >
              <FaWhatsapp aria-hidden="true" className="text-2xl" />
              WhatsApp
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto h-[440px] w-[260px]"
          aria-label="Stylized smartphone with WhatsApp chat"
        >
          <div className="absolute bottom-4 left-1/2 h-[72px] w-[238px] -translate-x-1/2 -rotate-2 rounded-[50%] border border-line/80 bg-panel/90 shadow-[0_30px_35px_rgba(0,0,0,0.48),0_0_35px_rgba(139,108,255,0.15)]">
            <div className="absolute inset-x-5 top-3 h-3 rounded-[50%] border-t border-iris/30 bg-iris/10" />
            <div className="absolute inset-x-10 bottom-2 h-2 rounded-[50%] bg-night/70 blur-sm" />
          </div>

          <motion.div
            animate={{ y: [52, -8, 52, 42, 52] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-2 h-[310px] w-[160px] -translate-x-1/2"
          >
            <div className="h-full w-full rotate-[8deg] rounded-[34px] border-[8px] border-line bg-iris-gradient shadow-[18px_22px_45px_rgba(0,0,0,0.55),0_0_55px_rgba(139,108,255,0.28)]">
              <div className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-night" />
              <div
                className="absolute inset-[9px] overflow-hidden rounded-[21px]"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, #c4b8ff 0 4%, transparent 5%), radial-gradient(circle at 72% 35%, #c4b8ff 0 4%, transparent 5%), radial-gradient(circle at 35% 58%, #c4b8ff 0 5%, transparent 6%), radial-gradient(circle at 70% 72%, #c4b8ff 0 4%, transparent 5%), repeating-radial-gradient(ellipse at 20% 30%, rgba(7,10,28,0.28) 0 7px, transparent 8px 18px)",
                }}
              >
                <div className="absolute left-1/2 top-[58%] flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_8px_18px_rgba(0,0,0,0.25)]">
                  <FaWhatsapp className="text-4xl text-iris" aria-hidden="true" />
                </div>
              </div>
              <div className="absolute -right-[13px] top-24 h-16 w-[6px] rounded-r bg-[#343d73]" />
            </div>
          </motion.div>

          <motion.div
            animate={{
              scaleX: [0.95, 0.42, 0.95, 0.8, 0.95],
              opacity: [0.45, 0.12, 0.45, 0.3, 0.45],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[66px] left-1/2 h-5 w-36 -translate-x-1/2 rounded-[50%] bg-night blur-md"
          />
        </motion.div>
      </Reveal>
    </section>
  );
}