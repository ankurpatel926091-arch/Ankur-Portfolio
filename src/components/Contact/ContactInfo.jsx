import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaCalendarCheck,
} from "react-icons/fa";

const ContactInfo = () => {
  const whatsappUrl = `https://wa.me/919198370285?text=${encodeURIComponent(
    "Hi Ankur, I visited your portfolio and would like to connect with you!"
  )}`;

  const containerVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="space-y-6"
    >
      <motion.h3 variants={itemVariants} className="text-3xl font-bold text-[#111111]">
        Let&apos;s Work Together
      </motion.h3>

      <motion.p variants={itemVariants} className="text-[#52525B] leading-relaxed">
        Feel free to contact me for freelance work, internships, full-time opportunities, or exciting collaborations.
        I&apos;m always open to discussing innovative ideas, building impactful web applications, and creating modern digital experiences.
      </motion.p>

      {/* Quick Action Badges */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-2">
        <motion.a
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 text-sm font-semibold transition-colors shadow-2xs"
        >
          <FaWhatsapp className="text-lg" />
          <span>Instant WhatsApp Chat</span>
        </motion.a>

        <motion.a
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          href="mailto:ankurpatel926091@gmail.com?subject=Project%20Query%20/%20Opportunity"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] hover:bg-[#27272A] text-white text-sm font-semibold transition-colors shadow-2xs"
        >
          <FaCalendarCheck className="text-base" style={{ color: "var(--accent)" }} />
          <span>Schedule 15-min Call</span>
        </motion.a>
      </motion.div>

      <div className="space-y-5 pt-4 border-t border-black/8">
        {[
          {
            icon: <FaEnvelope className="text-lg" />,
            label: "Email Address",
            content: (
              <a href="mailto:ankurpatel926091@gmail.com" className="text-[#111111] hover:underline transition font-medium">
                ankurpatel926091@gmail.com
              </a>
            ),
          },
          {
            icon: <FaPhoneAlt className="text-lg" />,
            label: "Phone Number",
            content: (
              <a href="tel:+919198370285" className="text-[#111111] hover:underline transition font-medium">
                +91 91983 70285
              </a>
            ),
          },
          {
            icon: <FaMapMarkerAlt className="text-lg" />,
            label: "Location",
            content: <span className="text-[#111111] font-medium">Lucknow, Uttar Pradesh, India</span>,
          },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ x: 4 }}
            className="flex items-center gap-4 transition-all duration-200"
          >
            <div
              className="p-2.5 rounded-xl bg-[#F8F8F8] border border-black/8"
              style={{ color: "var(--accent-strong)" }}
            >
              {item.icon}
            </div>
            <div>
              <span className="text-xs text-[#6B7280] block">{item.label}</span>
              {item.content}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemVariants} className="flex items-center gap-4 pt-4">
        <span className="text-xs text-[#6B7280] font-semibold uppercase tracking-wider">Social Links:</span>
        <div className="flex gap-3">
          <motion.a
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.92 }}
            href="https://github.com/ankurpatel926091-arch"
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-[#F4F4F5] hover:bg-[#111111] text-[#111111] hover:text-white border border-black/8 transition-colors"
            title="GitHub"
          >
            <FaGithub className="text-xl" />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.92 }}
            href="https://www.linkedin.com/in/ankur285/"
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-[#F4F4F5] hover:bg-[#111111] text-[#111111] hover:text-white border border-black/8 transition-colors"
            title="LinkedIn"
          >
            <FaLinkedin className="text-xl" />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ContactInfo;
