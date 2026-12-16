"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaPaperPlane } from "react-icons/fa";
import { api } from "@/lib/api";
import { siteConfig } from "@/data/site";

interface Props {
  defaultProduct?: string;
}

export default function ContactForm({ defaultProduct = "" }: Props) {
  const [state, setState] = useState({
    name: "",
    email: "",
    phone: "",
    product: defaultProduct,
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handle(e: FormEvent) {
    e.preventDefault();
    setError("");

    const name = state.name.trim();
    const phone = state.phone.trim();
    const product = state.product.trim();
    const note = state.message.trim();

    // Match the server's rules so the visitor gets a clear message instead of a failed send.
    if (name.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 6) {
      setError("Please enter a valid phone number.");
      return;
    }

    // The message box is optional, but the server needs at least 5 characters:
    // keep whatever the visitor wrote and add context when it is very short or empty.
    const subject = `Enquiry about ${product || "your products"}.`;
    const message = note.length >= 5 ? note : note ? `${subject} ${note}` : subject;

    setSubmitting(true);
    try {
      await api.submitOrder({
        customerName: name,
        phone,
        email: state.email.trim() || undefined,
        productName: product || undefined,
        message,
        source: "contact_form",
      });
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error && err.message && !/failed to fetch|network/i.test(err.message)
          ? `We couldn't send your enquiry: ${err.message}. Please check and try again.`
          : "We couldn't send your enquiry right now. Please try again, or message us on WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <span className="lux-icon mx-auto"><FaCheckCircle /></span>
        <h3 className="mt-7 text-2xl">
          Thank you!
        </h3>
        <p className="mt-3 text-[15px]">
          We've received your enquiry. Our team will reach out within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setState({ name: "", email: "", phone: "", product: "", message: "" });
          }}
          className="lux-btn lux-btn--ghost mt-6"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handle} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="label">Full Name *</label>
          <input
            type="text"
            value={state.name}
            onChange={(e) => setState({ ...state, name: e.target.value })}
            placeholder="Your name"
            className="field"
            required
          />
        </div>
        <div>
          <label className="label">Phone Number *</label>
          <input
            type="tel"
            value={state.phone}
            onChange={(e) => setState({ ...state, phone: e.target.value })}
            placeholder="+91 ..."
            className="field"
            required
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="label">Email</label>
          <input
            type="email"
            value={state.email}
            onChange={(e) => setState({ ...state, email: e.target.value })}
            placeholder="you@example.com"
            className="field"
          />
        </div>
        <div>
          <label className="label">Product of Interest</label>
          <input
            type="text"
            value={state.product}
            onChange={(e) => setState({ ...state, product: e.target.value })}
            placeholder="e.g. Cotton Petticoats"
            className="field"
          />
        </div>
      </div>

      <div>
        <label className="label">Message</label>
        <textarea
          rows={5}
          value={state.message}
          onChange={(e) => setState({ ...state, message: e.target.value })}
          placeholder="Tell us about your requirement, quantity, sizes..."
          className="field resize-none"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-[2px] border-l-2 border-[#FBAA00] bg-[#FFFBF2] px-4 py-3 text-sm text-[#374151]">
          {error}{" "}
          <a href={siteConfig.socials.whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-[#B57A00] underline underline-offset-2">
            Chat on WhatsApp
          </a>
        </p>
      )}

      <button type="submit" disabled={submitting} className="lux-btn">
        <FaPaperPlane aria-hidden /> {submitting ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
