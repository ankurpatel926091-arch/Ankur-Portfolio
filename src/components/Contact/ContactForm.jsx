import { useState } from "react";
import { motion } from "framer-motion";
import { FaSpinner, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "c0ecd988-cfdf-4e23-9944-cfa4332eb163";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [responseMessage, setResponseMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 5) {
      newErrors.message = "Message must be at least 5 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus("loading");
    setResponseMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: formData.name,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setResponseMessage("Thank you! Your message has been sent successfully.");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
      } else {
        setStatus("error");
        setResponseMessage(data.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Web3Forms submission error:", err);
      setStatus("error");
      setResponseMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
    >
      {/* Honeypot field for anti-spam */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

      {/* Success Alert Banner */}
      {status === "success" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-center gap-3"
        >
          <FaCheckCircle className="text-lg flex-shrink-0" />
          <span>{responseMessage}</span>
        </motion.div>
      )}

      {/* Error Alert Banner */}
      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3"
        >
          <FaExclamationTriangle className="text-lg flex-shrink-0" />
          <span>{responseMessage}</span>
        </motion.div>
      )}

      {/* Name Input */}
      <div>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={status === "loading"}
          placeholder="Your Name"
          className={`w-full rounded-xl border ${
            errors.name ? "border-red-400" : "border-black/10 focus:border-[#111111]"
          } bg-[#F8F8F8] px-5 py-3.5 text-[#111111] placeholder-[#9CA3AF] outline-none transition disabled:opacity-50`}
        />
        {errors.name && <p className="mt-1 text-xs text-red-600 font-medium pl-1">{errors.name}</p>}
      </div>

      {/* Email Input */}
      <div>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          disabled={status === "loading"}
          placeholder="Your Email"
          className={`w-full rounded-xl border ${
            errors.email ? "border-red-400" : "border-black/10 focus:border-[#111111]"
          } bg-[#F8F8F8] px-5 py-3.5 text-[#111111] placeholder-[#9CA3AF] outline-none transition disabled:opacity-50`}
        />
        {errors.email && <p className="mt-1 text-xs text-red-600 font-medium pl-1">{errors.email}</p>}
      </div>

      {/* Subject Input */}
      <div>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          disabled={status === "loading"}
          placeholder="Subject"
          className={`w-full rounded-xl border ${
            errors.subject ? "border-red-400" : "border-black/10 focus:border-[#111111]"
          } bg-[#F8F8F8] px-5 py-3.5 text-[#111111] placeholder-[#9CA3AF] outline-none transition disabled:opacity-50`}
        />
        {errors.subject && <p className="mt-1 text-xs text-red-600 font-medium pl-1">{errors.subject}</p>}
      </div>

      {/* Message Textarea */}
      <div>
        <textarea
          rows="5"
          name="message"
          value={formData.message}
          onChange={handleChange}
          disabled={status === "loading"}
          placeholder="Your Message"
          className={`w-full rounded-xl border ${
            errors.message ? "border-red-400" : "border-black/10 focus:border-[#111111]"
          } bg-[#F8F8F8] px-5 py-3.5 text-[#111111] placeholder-[#9CA3AF] outline-none transition disabled:opacity-50`}
        ></textarea>
        {errors.message && <p className="mt-1 text-xs text-red-600 font-medium pl-1">{errors.message}</p>}
      </div>

      {/* Submit Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={status === "loading"}
        className="w-full sm:w-auto rounded-xl bg-[#111111] px-8 py-4 font-semibold text-white hover:bg-[#27272A] transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md text-sm"
      >
        {status === "loading" ? (
          <>
            <FaSpinner className="animate-spin text-lg" />
            <span>Sending...</span>
          </>
        ) : (
          <span>Send Message ↗</span>
        )}
      </motion.button>
    </motion.form>
  );
};

export default ContactForm;
